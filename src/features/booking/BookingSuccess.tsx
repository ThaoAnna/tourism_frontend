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
      <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-emerald">
        <Check className="size-8 text-white" aria-hidden />
      </div>

      <h3 className="text-2xl font-bold text-center text-navy mb-2 tracking-tight">
        Booking Confirmed!
      </h3>
      <p className="text-center text-muted mb-6 leading-relaxed text-sm">
        Thank you, {booking.customerName}! A confirmation email will be sent to{" "}
        <span className="font-semibold text-ink">{booking.customerEmail}</span>
      </p>

      <dl className="mb-6 space-y-2.5 rounded-xl bg-sand p-5">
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
