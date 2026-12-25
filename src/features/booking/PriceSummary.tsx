import type { Tour } from "../../types";
import { calculateTotalPriceRange, formatPrice } from "../../utils/helpers";
import { compactSectionClass } from "./styles";

interface PriceSummaryProps {
  tour: Tour;
  travelers: number;
  compact?: boolean;
}

export default function PriceSummary({ tour, travelers, compact = false }: PriceSummaryProps) {
  const totalPrice = calculateTotalPriceRange(
    tour.totalPrice.min,
    tour.totalPrice.max,
    travelers
  );

  return (
    <div
      className={
        compact ? compactSectionClass : "bg-navy rounded-2xl p-5 text-white"
      }
    >
      <div className={compact ? "flex items-end justify-between gap-4" : ""}>
        <div className="w-full">
          {compact && (
            <p className="text-xs font-bold text-navy uppercase tracking-wide mb-3">
              Estimated total
            </p>
          )}
          {!compact && (
            <p className="text-xs uppercase tracking-wide text-white/60 font-medium mb-1">
              Estimated total
            </p>
          )}
          <p
            className={
              compact
                ? "text-xl font-bold text-emerald"
                : "text-2xl sm:text-3xl font-bold text-gold"
            }
          >
            {formatPrice(totalPrice.min)} – {formatPrice(totalPrice.max)}
          </p>
        </div>
        {!compact && (
          <div className="mt-4 pt-4 border-t border-white/10 space-y-1.5 text-sm text-white/70">
            <p>
              {formatPrice(tour.totalPrice.min)} – {formatPrice(tour.totalPrice.max)} per person
            </p>
            <p>
              {travelers}{" "}
              {travelers === 1 ? "traveler" : "travelers"}
            </p>
          </div>
        )}
      </div>

      {compact ? (
        <p className="text-xs text-muted mt-2">
          {formatPrice(tour.totalPrice.min)} – {formatPrice(tour.totalPrice.max)} per person ·{" "}
          {travelers}{" "}
          {travelers === 1 ? "traveler" : "travelers"}
        </p>
      ) : (
        tour.priceBreakdown && (
          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="text-xs font-semibold text-white/80 mb-2 uppercase tracking-wide">
              Per person includes
            </p>
            <div className="text-xs text-white/60 space-y-1">
              <p>Transport: {formatPrice(tour.priceBreakdown.transport)}</p>
              <p>Hotel: {formatPrice(tour.priceBreakdown.hotel)}</p>
              <p>Food & Activities: {formatPrice(tour.priceBreakdown.foodAndActivities)}</p>
            </div>
          </div>
        )
      )}
    </div>
  );
}
