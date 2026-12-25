import { useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ShieldCheck, MapPinned, Users, Zap } from "lucide-react";
import { toCities } from "../features/globe/cities";
import Globe from "../features/globe/Globe";
import RoutePanel from "../features/globe/RoutePanel";
import { useFeaturedTour } from "../features/globe/useFeaturedTour";
import { useTours } from "../features/tours/api";
import Container from "./layout/Container";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1920&q=80";

const TRUST_BADGES = [
  { icon: MapPinned, label: "10+ Curated Tours" },
  { icon: ShieldCheck, label: "Secure Booking" },
  { icon: Users, label: "Local Guides" },
  { icon: Zap, label: "Instant Confirmation" },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: 0.12 * i,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

function HeroPhoto() {
  return (
    <div
      className="h-full w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${HERO_IMAGE})` }}
    />
  );
}

interface HeroProps {
  onExploreTours: () => void;
  onPlanTrip: () => void;
  onCitySelect: (city: string) => void;
}

export default function Hero({ onExploreTours, onPlanTrip, onCitySelect }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const visible = useInView(sectionRef);
  const animated = !useReducedMotion();
  const [engaged, setEngaged] = useState(false);

  const { data: tours = [] } = useTours();
  const featured = useFeaturedTour(tours.length, visible && animated && !engaged);
  const tour = tours.at(featured.index);
  const cities = useMemo(() => toCities(tour?.route ?? []), [tour]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[78vh] items-end overflow-hidden bg-[radial-gradient(circle_at_70%_40%,#1d3a5c,#0b1626_70%)] pb-28 md:min-h-[82vh] md:pb-32 lg:pb-36"
    >
      <div className="absolute inset-0">
        <Globe
          cities={cities}
          stageRef={stageRef}
          visible={visible}
          animated={animated}
          onCitySelect={onCitySelect}
          fallback={<HeroPhoto />}
        />
      </div>
      {/* Keeps the text readable wherever the globe is behind it. */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy from-35% to-navy/10 to-65% lg:bg-gradient-to-r lg:from-navy/95 lg:from-0% lg:via-navy/50 lg:to-transparent lg:to-100%"
        aria-hidden
      />

      {/* Not positioned: the globe measures the stage against the section. */}
      <Container className="pointer-events-none z-10 grid w-full gap-6 pt-10 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-10">
        <div className="pointer-events-auto relative max-w-3xl">
          <motion.p
            className="text-gold text-xs md:text-sm font-semibold tracking-[0.2em] uppercase mb-4"
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Premium European Journeys
          </motion.p>

          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-white leading-tight tracking-tight"
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Experience Europe Through Stories, Culture, and Local Moments
          </motion.h1>

          <motion.p
            className="mt-5 text-base md:text-lg text-white/85 leading-relaxed max-w-2xl"
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Discover handpicked tours across Europe — from romantic canals in
            Venice to classic Paris landmarks and coastal Italian escapes.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col sm:flex-row gap-3"
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <button type="button" onClick={onExploreTours} className="btn-primary">
              Explore Tours
            </button>
            <button type="button" onClick={onPlanTrip} className="btn-secondary">
              Plan My Trip
            </button>
          </motion.div>

          <motion.ul
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3"
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-sm text-white/90"
              >
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/10">
                  <Icon className="w-3.5 h-3.5 text-gold" aria-hidden />
                </span>
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="flex min-w-0 flex-col lg:h-full">
          <div ref={stageRef} className="h-64 sm:h-80 lg:h-auto lg:min-h-72 lg:flex-1" />
          <div
            className="pointer-events-auto relative min-h-44"
            onMouseEnter={() => setEngaged(true)}
            onMouseLeave={() => setEngaged(false)}
            onFocus={() => setEngaged(true)}
            onBlur={() => setEngaged(false)}
          >
            {tour && (
              <RoutePanel
                tour={tour}
                position={featured.index + 1}
                total={tours.length}
                playing={animated ? featured.playing : undefined}
                onTogglePlaying={featured.togglePlaying}
                onStep={featured.step}
                onCitySelect={onCitySelect}
              />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
