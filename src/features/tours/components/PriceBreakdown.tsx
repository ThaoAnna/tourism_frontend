import type { Tour } from "../../../types";
import { formatPrice } from "../../../utils/helpers";

/** What one traveler pays for, on a navy background. */
export default function PriceBreakdown({ tour }: { tour: Tour }) {
  const { transport, hotel, foodAndActivities } = tour.priceBreakdown;

  return (
    <dl className="space-y-2.5 text-sm">
      {[
        ["Transport", transport],
        [`Hotel (${tour.duration - 1} nights)`, hotel],
        ["Food & Activities", foodAndActivities],
      ].map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4">
          <dt className="text-white/75">{label}</dt>
          <dd className="font-semibold">{formatPrice(Number(value))}</dd>
        </div>
      ))}
    </dl>
  );
}
