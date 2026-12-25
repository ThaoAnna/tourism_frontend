import { MapPin } from "lucide-react";
import type { Tour } from "../../types";

/** Plain itinerary for browsers without 3D. */
export default function ItineraryTimeline({ tour }: { tour: Tour }) {
  return (
    <div className="bg-white rounded-2xl border border-navy/5 p-6 md:p-8 shadow-sm shadow-navy/5">
      <div className="flex items-start gap-3 mb-8 pb-6 border-b border-navy/5">
        <div className="w-10 h-10 rounded-xl bg-emerald/10 flex items-center justify-center shrink-0">
          <MapPin className="w-5 h-5 text-emerald" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted mb-1">
            Full route
          </p>
          <p className="text-base font-semibold text-ink leading-snug">
            {tour.route.join(" → ")}
          </p>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-[15px] top-2 bottom-2 w-px bg-emerald/20 hidden sm:block" />
        <div className="space-y-6">
          {tour.routeDetails.map((detail, index) => (
            <div key={index} className="flex gap-4 sm:gap-5">
              <div className="relative shrink-0">
                <div className="w-8 h-8 rounded-full bg-emerald text-white text-xs font-bold flex items-center justify-center relative z-10">
                  {index + 1}
                </div>
              </div>
              <div className="flex-1 pt-0.5">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-xs font-bold uppercase tracking-wide text-emerald">
                    {detail.day}
                  </span>
                  <span className="font-semibold text-ink">{detail.location}</span>
                </div>
                {detail.description && (
                  <p className="text-muted text-sm mt-1.5 leading-relaxed">
                    {detail.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
