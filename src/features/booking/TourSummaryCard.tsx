import type { Tour } from "../../types";
import PriceBreakdown from "../tours/components/PriceBreakdown";
import RouteMap from "../tours/components/RouteMap";
import RouteStops from "../tours/components/RouteStops";

export default function TourSummaryCard({ tour }: { tour: Tour }) {
  return (
    <div className="group overflow-hidden rounded-2xl bg-navy text-white shadow-lg shadow-navy/15">
      {/* Hidden on phones so the form is not pushed too far down. */}
      <div className="relative hidden sm:block">
        <img src={tour.imageUrl} alt="" className="h-52 w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent to-50%" />
      </div>
      <RouteMap route={tour.route} />
      <div className="p-5 pt-4 sm:p-6 sm:pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-xl font-bold leading-snug tracking-tight">{tour.name}</h2>
          <p className="shrink-0 text-sm font-semibold">{tour.duration} days</p>
        </div>
        <RouteStops route={tour.route} className="mt-2 text-sm text-white/75" />
        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="mb-3 text-sm font-semibold">Per person includes</p>
          <PriceBreakdown tour={tour} />
        </div>
      </div>
    </div>
  );
}
