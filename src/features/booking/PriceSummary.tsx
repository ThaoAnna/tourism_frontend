import type { Tour } from "../../types";
import { calculateTotalPriceRange, formatPrice } from "../../utils/helpers";

interface PriceSummaryProps {
  tour: Tour;
  travelers: number;
}

export default function PriceSummary({ tour, travelers }: PriceSummaryProps) {
  const { min, max } = tour.totalPrice;
  const total = calculateTotalPriceRange(min, max, travelers);

  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 rounded-xl bg-navy px-5 py-4 text-white">
      <div>
        <p className="text-sm font-semibold">Estimated total</p>
        <p className="mt-0.5 text-sm text-white/70">
          {formatPrice(min)} – {formatPrice(max)} × {travelers}{" "}
          {travelers === 1 ? "traveler" : "travelers"}
        </p>
      </div>
      <p className="font-display text-2xl font-bold text-gold" aria-live="polite">
        {formatPrice(total.min)} – {formatPrice(total.max)}
      </p>
    </div>
  );
}
