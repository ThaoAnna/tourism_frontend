import { Fragment } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router';
import type { Tour } from '../../types';
import { formatPrice } from '../../utils/helpers';
import { toCities } from './cities';

interface RoutePanelProps {
  tour: Tour;
  position: number;
  total: number;
  /** Undefined when nothing moves on its own, so there is nothing to pause. */
  playing?: boolean;
  onTogglePlaying: () => void;
  onStep: (offset: number) => void;
  onCitySelect: (city: string) => void;
}

const controlClass =
  'flex size-9 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-colors';

export default function RoutePanel({
  tour,
  position,
  total,
  playing,
  onTogglePlaying,
  onStep,
  onCitySelect,
}: RoutePanelProps) {
  return (
    <section
      aria-label="Featured routes"
      className="rounded-2xl border border-white/15 bg-navy/75 p-4 text-white backdrop-blur-md sm:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-gold">
          Route {position} of {total}
        </p>
        <div className="-my-2 -mr-2 flex">
          <button type="button" onClick={() => onStep(-1)} className={controlClass} aria-label="Previous route">
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          {playing !== undefined && (
            <button
              type="button"
              onClick={onTogglePlaying}
              className={controlClass}
              aria-label={playing ? 'Pause routes' : 'Play routes'}
            >
              {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
            </button>
          )}
          <button type="button" onClick={() => onStep(1)} className={controlClass} aria-label="Next route">
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      <h2 className="mt-2 truncate text-lg font-bold">{tour.name}</h2>

      {/* Two lines are reserved so the panel keeps its height between routes. */}
      <div className="mt-2 flex min-h-13 flex-wrap content-start items-center gap-x-1.5 gap-y-1 text-sm">
        {toCities(tour.route).map(({ name }, i) => (
          <Fragment key={name}>
            {i > 0 && <ArrowRight className="size-3 text-white/40" aria-hidden />}
            <button
              type="button"
              onClick={() => onCitySelect(name)}
              title={`Show tours that visit ${name}`}
              className="rounded text-white/85 underline decoration-white/30 underline-offset-4 hover:text-gold hover:decoration-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {name}
            </button>
          </Fragment>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-3 text-sm">
        <span className="text-white/75">
          {tour.duration} days · from {formatPrice(tour.totalPrice.min)}
        </span>
        <Link
          to={`/tour/${tour.id}`}
          className="shrink-0 font-semibold text-gold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
        >
          View tour
        </Link>
      </div>
    </section>
  );
}
