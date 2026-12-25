import { Link } from "react-router";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import type { Tour } from "../../../types";
import { formatPrice } from "../../../utils/helpers";
import RouteMap from "./RouteMap";

interface TourCardProps {
  tour: Tour;
  onBookClick: (tour: Tour) => void;
  index?: number;
}

export default function TourCard({ tour, onBookClick, index = 0 }: TourCardProps) {
  const detailUrl = `/tour/${tour.id}`;

  return (
    <motion.article
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-navy text-white shadow-lg shadow-navy/15"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.08, 0.4),
        ease: [0.22, 1, 0.36, 1] as const,
      }}
    >
      <Link
        to={detailUrl}
        className="block"
        // The title below is the accessible link to the same page.
        tabIndex={-1}
        aria-hidden
      >
        <div className="relative overflow-hidden">
          <img
            src={tour.imageUrl}
            alt=""
            loading="lazy"
            className="h-52 w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
          />
          {/* The photo fades into the night map below it. */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy to-transparent to-50%" />
          <span className="absolute left-4 top-4 rounded-full bg-navy/80 px-3 py-1 text-xs font-semibold text-white">
            {tour.style}
          </span>
        </div>
        <RouteMap route={tour.route} />
      </Link>

      <div className="flex flex-1 flex-col p-5 pt-4 md:p-6 md:pt-4">
        <h3 className="text-xl font-bold leading-snug tracking-tight">
          <Link
            to={detailUrl}
            className="rounded transition-colors hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {tour.name}
          </Link>
        </h3>

        <p className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-white/75">
          {tour.route.map((stop, i) => (
            <span key={i} className="inline-flex items-center gap-1.5">
              {stop}
              {i < tour.route.length - 1 && (
                <ArrowRight className="size-3 text-gold" aria-label="to" />
              )}
            </span>
          ))}
        </p>

        {tour.rating !== undefined && (
          <p className="mt-3 flex items-center gap-1.5 text-sm">
            <Star className="size-4 fill-gold text-gold" aria-hidden />
            <span className="font-semibold">{tour.rating.toFixed(1)}</span>
            <span className="text-white/70">({tour.reviewCount ?? 0} reviews)</span>
          </p>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t border-white/10 pt-4">
            <p className="text-sm text-white/70">
              From{" "}
              <span className="font-display text-2xl font-bold text-white">
                {formatPrice(tour.totalPrice.min)}
              </span>{" "}
              per person
            </p>
            <p className="shrink-0 text-sm font-semibold text-white">{tour.duration} days</p>
          </div>

          <div className="mt-4 flex gap-2">
            <Link to={detailUrl} className="btn-secondary flex-1 !px-4 focus:ring-offset-navy">
              View Details
            </Link>
            <button
              type="button"
              onClick={() => onBookClick(tour)}
              className="btn-primary flex-1 !px-4 focus:ring-offset-navy"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
