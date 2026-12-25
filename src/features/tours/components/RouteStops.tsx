import { ArrowRight } from "lucide-react";

/** Every stop in order; each arrow stays with the stop before it when lines wrap. */
export default function RouteStops({
  route,
  className = "",
}: {
  route: string[];
  className?: string;
}) {
  return (
    <p className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 ${className}`}>
      {route.map((stop, i) => (
        <span key={i} className="inline-flex items-center gap-1.5">
          {stop}
          {i < route.length - 1 && <ArrowRight className="size-3 text-gold" aria-label="to" />}
        </span>
      ))}
    </p>
  );
}
