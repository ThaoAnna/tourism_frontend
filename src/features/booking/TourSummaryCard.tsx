import { Clock, MapPin } from "lucide-react";
import type { Tour } from "../../types";
import { formatPrice } from "../../utils/helpers";

export default function TourSummaryCard({ tour }: { tour: Tour }) {
  return (
    <div className="bg-white rounded-2xl border border-navy/5 overflow-hidden shadow-md shadow-navy/5">
      <div className="relative h-44 sm:h-52 overflow-hidden">
        <img
          src={tour.imageUrl}
          alt={tour.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <span className="inline-block bg-gold text-navy text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
            {tour.style}
          </span>
          <h3 className="text-white font-bold text-lg leading-snug">{tour.name}</h3>
        </div>
      </div>
      <div className="p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted">
          <Clock className="w-4 h-4 text-emerald shrink-0" />
          <span>{tour.duration} days</span>
        </div>
        <div className="flex items-start gap-2 text-sm text-muted">
          <MapPin className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
          <span className="leading-snug">{tour.route.join(" → ")}</span>
        </div>
        <div className="pt-3 border-t border-navy/5">
          <p className="text-xs text-muted uppercase tracking-wide font-medium">From</p>
          <p className="text-2xl font-bold text-emerald mt-0.5">
            {formatPrice(tour.totalPrice.min)}
            <span className="text-sm font-normal text-muted"> / person</span>
          </p>
        </div>
      </div>
    </div>
  );
}
