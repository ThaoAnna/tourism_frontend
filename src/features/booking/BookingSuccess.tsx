import { useEffect, useRef, type ReactNode } from "react";
import { Check } from "lucide-react";
import type { Booking, Tour } from "../../types";
import { calculateTotalPriceRange, formatPrice } from "../../utils/helpers";

interface BookingSuccessProps {
  tour: Tour;
  booking: Booking;
  children: ReactNode;
}

export default function BookingSuccess({ tour, booking, children }: BookingSuccessProps) {
  const ref = useRef<HTMLDivElement>(null);

  // The submit button is gone: move focus here so the result is announced.
  useEffect(() => ref.current?.focus(), []);

  const total = calculateTotalPriceRange(
    tour.totalPrice.min,
    tour.totalPrice.max,
    booking.numberOfPeople
  );

  return (
    <div ref={ref} tabIndex={-1} className="outline-none">
      <div className="w-16 h-16 mx-auto mb-5 bg-emerald/10 rounded-full flex items-center justify-center ring-4 ring-emerald/10">
        <Check className="w-9 h-9 text-emerald" aria-hidden />
      </div>

      <h3 className="text-2xl font-bold text-center text-navy mb-2 tracking-tight">
        Booking Confirmed!
      </h3>
      <p className="text-center text-muted mb-6 leading-relaxed text-sm">
        Thank you, {booking.customerName}! A confirmation email will be sent to{" "}
        <span className="font-semibold text-ink">{booking.customerEmail}</span>
      </p>

      <dl className="bg-white rounded-xl p-4 mb-6 space-y-2.5 border border-navy/5">
        {[
          ["Tour", tour.name],
          ["Date", booking.travelDate],
          ["People", booking.numberOfPeople],
          ["Estimated total", `${formatPrice(total.min)} – ${formatPrice(total.max)}`],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between text-sm gap-4">
            <dt className="text-muted shrink-0">{label}</dt>
            <dd className="font-semibold text-ink text-right">{value}</dd>
          </div>
        ))}
      </dl>

      {children}
    </div>
  );
}
