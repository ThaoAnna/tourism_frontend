import { useMemo, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Container from "../../components/layout/Container";
import type { Tour } from "../../types";
import Globe from "../globe/Globe";
import { supportsWebGL } from "../globe/webgl";
import ItineraryTimeline from "./ItineraryTimeline";
import { toStops } from "./stops";

const OVERVIEW = -1;

export default function Itinerary({ tour }: { tour: Tour }) {
  const [has3D, setHas3D] = useState(supportsWebGL);

  if (has3D) return <ItineraryFlight tour={tour} onUnavailable={() => setHas3D(false)} />;

  return (
    <Container wide as="section" className="pb-16 lg:pb-24">
      <h2 className="mb-6 text-xl font-bold tracking-tight text-navy md:text-2xl">
        Tour Itinerary
      </h2>
      <ItineraryTimeline tour={tour} />
    </Container>
  );
}

interface ItineraryFlightProps {
  tour: Tour;
  onUnavailable: () => void;
}

/** The globe stays in place while the steps scroll over it and steer the camera. */
function ItineraryFlight({ tour, onUnavailable }: ItineraryFlightProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const [activeStep, setActiveStep] = useState(OVERVIEW);
  const animated = !useReducedMotion();
  const visible = useInView(sectionRef);
  // Three.js is not needed at the top of the page: load it shortly before it shows.
  const near = useInView(sectionRef, { once: true, margin: "600px 0px" });
  const { cities, cityIndexes } = useMemo(() => toStops(tour.routeDetails), [tour]);

  const scrollToCity = (name: string) => {
    const step = cityIndexes.findIndex(
      (index) => index !== undefined && cities[index].name === name
    );
    // The first list item is the overview.
    stepsRef.current?.children[step + 1]?.scrollIntoView({
      behavior: animated ? "smooth" : "instant",
      block: "center",
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="itinerary-title"
      className="relative isolate bg-[#0b1626] text-white"
    >
      <div className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden">
        {near && (
          <Globe
            cities={cities}
            activeStop={activeStep === OVERVIEW ? undefined : cityIndexes[activeStep]}
            followStops
            stageRef={stageRef}
            visible={visible}
            animated={animated}
            onCitySelect={scrollToCity}
            onUnavailable={onUnavailable}
          />
        )}
        <div
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-navy/90 via-navy/30 to-transparent lg:block"
          aria-hidden
        />
        {/* Where the camera centres the city: above the cards, or beside them on wide screens. */}
        <div
          ref={stageRef}
          className="pointer-events-none absolute inset-x-0 top-0 h-3/5 lg:inset-y-0 lg:left-[42%] lg:h-full"
        />
      </div>

      <Container wide className="pointer-events-none relative z-10 -mt-[calc(100svh-4rem)]">
        <ol ref={stepsRef} className="lg:max-w-md">
          <Step active={activeStep === OVERVIEW} onEnter={() => setActiveStep(OVERVIEW)}>
            <h2 id="itinerary-title" className="text-2xl font-bold tracking-tight md:text-3xl">
              Tour Itinerary
            </h2>
            <p className="mt-2 text-white/75">{tour.route.join(" → ")}</p>
            <p className="mt-3 text-sm text-white/60">Scroll to follow the route.</p>
          </Step>

          {tour.routeDetails.map(({ day, location, description }, i) => (
            <Step key={day} active={activeStep === i} onEnter={() => setActiveStep(i)}>
              <p className="text-xs font-bold uppercase tracking-wide text-gold">{day}</p>
              <h3 className="mt-1 text-2xl font-bold tracking-tight">{location}</h3>
              {description && <p className="mt-2 text-white/75">{description}</p>}
              <p className="mt-3 text-sm text-white/60">
                Stop {i + 1} of {tour.routeDetails.length}
              </p>
            </Step>
          ))}
        </ol>
      </Container>
    </section>
  );
}

interface StepProps {
  active: boolean;
  onEnter: () => void;
  children: ReactNode;
}

function Step({ active, onEnter, children }: StepProps) {
  return (
    <motion.li
      // A step is current while it crosses the middle of the screen.
      onViewportEnter={onEnter}
      viewport={{ margin: "-50% 0px -50% 0px" }}
      className="flex min-h-[70svh] items-center py-6"
    >
      <div
        className={`pointer-events-auto w-full rounded-2xl border bg-navy/80 p-5 backdrop-blur-md transition-[opacity,border-color] duration-500 sm:p-6 ${
          active ? "border-gold/50" : "border-white/10 opacity-60"
        }`}
      >
        {children}
      </div>
    </motion.li>
  );
}
