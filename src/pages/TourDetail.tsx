import { useState } from "react";
import { Link, useParams } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StatusMessage from "../components/StatusMessage";
import PageShell from "../components/layout/PageShell";
import Container from "../components/layout/Container";
import BookingDialog from "../features/booking/BookingDialog";
import Itinerary from "../features/itinerary/Itinerary";
import { useTour } from "../features/tours/api";
import { getErrorStatus } from "../lib/api";
import { ArrowLeft, Check, Star } from "lucide-react";
import PriceBreakdown from "../features/tours/components/PriceBreakdown";
import RouteMap from "../features/tours/components/RouteMap";
import RouteStops from "../features/tours/components/RouteStops";
import { formatPrice } from "../utils/helpers";

export default function TourDetail() {
  const { id = "" } = useParams();
  const { data: tour, error, isPending, refetch } = useTour(id);
  const [showBookingModal, setShowBookingModal] = useState(false);

  if (isPending) {
    return <StatusMessage title="Loading tour…" />;
  }

  if (!tour) {
    const notFound = getErrorStatus(error) === 404;
    return (
      <StatusMessage title={notFound ? "Tour not found" : "We couldn't load this tour."}>
        {!notFound && (
          <button type="button" onClick={() => refetch()} className="btn-emerald">
            Try again
          </button>
        )}
        <Link to="/" className="btn-outline">
          Back to Home
        </Link>
      </StatusMessage>
    );
  }

  return (
    <PageShell>
      <Header />

      <main className="flex-1">
        <section className="group relative overflow-hidden bg-navy text-white">
          {/* Above the text on small screens, the right half on large ones. */}
          <div className="lg:absolute lg:inset-y-0 lg:left-1/2 lg:right-0 lg:flex lg:flex-col">
            <div className="relative h-56 sm:h-72 lg:h-auto lg:flex-1">
              <img
                src={tour.imageUrl}
                alt={tour.name}
                className="absolute inset-0 size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent to-50%" />
            </div>
            <div className="lg:pb-4">
              <RouteMap route={tour.route} />
            </div>
            <div className="absolute inset-0 hidden bg-gradient-to-r from-navy to-transparent to-35% lg:block" />
          </div>

          <Container wide className="grid lg:min-h-[36rem] lg:relative lg:grid-cols-2 lg:gap-12">
            <div className="z-10 pb-10 pt-4 lg:flex lg:flex-col lg:pb-14 lg:pt-8">
              <Link
                to="/"
                className="absolute left-5 top-6 inline-flex items-center gap-2 self-start rounded-full border border-white/25 bg-navy/80 md:left-8 lg:static px-4 py-2 text-sm font-medium transition-colors hover:bg-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ArrowLeft className="size-4" aria-hidden />
                Back to Tours
              </Link>

              <div className="lg:my-auto lg:py-8">
                <p className="font-semibold text-gold">{tour.style}</p>
                <h1 className="mt-2 text-4xl font-bold leading-[1.08] tracking-tight text-balance md:text-5xl xl:text-6xl">
                  {tour.name}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
                  {tour.description}
                </p>
                <RouteStops route={tour.route} className="mt-5 text-white/90" />

                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-sm font-semibold">
                  <li>{tour.duration} days</li>
                  <li>{tour.route.length} stops</li>
                  <li>Free cancellation</li>
                  {tour.rating !== undefined && (
                    <li className="flex items-center gap-1.5">
                      <Star className="size-4 fill-gold text-gold" aria-hidden />
                      {tour.rating.toFixed(1)}
                      <span className="font-normal text-white/70">
                        ({tour.reviewCount ?? 0} reviews)
                      </span>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        <Container wide className="py-12 lg:py-20">
          <div className="grid items-start gap-12 lg:grid-cols-3">
            <div className="grid gap-10 md:grid-cols-2 lg:col-span-2">
              {[
                { title: "Highlights", items: tour.highlights },
                { title: "What's Included", items: tour.experience },
              ].map(({ title, items }) => (
                <section key={title}>
                  <h2 className="text-2xl font-bold tracking-tight text-navy">{title}</h2>
                  <ul className="mt-4 divide-y divide-navy/10 border-t border-navy/10">
                    {items.map((item) => (
                      <li key={item} className="flex gap-3 py-3.5 leading-relaxed text-ink">
                        <Check className="mt-1 size-4 shrink-0 text-emerald" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <aside className="rounded-2xl bg-navy p-6 text-white shadow-lg shadow-navy/15 lg:sticky lg:top-24">
              <p className="text-sm text-white/70">
                From{" "}
                <span className="font-display text-4xl font-bold text-white">
                  {formatPrice(tour.totalPrice.min)}
                </span>{" "}
                per person
              </p>

              <h2 className="mb-3 mt-6 border-t border-white/10 pt-5 text-lg font-bold">
                Price Breakdown
              </h2>
              <PriceBreakdown tour={tour} />
              <p className="mt-4 flex justify-between gap-4 border-t border-white/10 pt-4 text-sm font-semibold">
                <span>Total estimate</span>
                <span className="text-gold">
                  {formatPrice(tour.totalPrice.min)} – {formatPrice(tour.totalPrice.max)}
                </span>
              </p>

              <button
                type="button"
                onClick={() => setShowBookingModal(true)}
                className="btn-primary mt-6 w-full !min-h-12 !text-base focus:ring-offset-navy"
              >
                Book This Tour
              </button>
              <p className="mt-3 text-center text-sm text-white/70">
                No payment required now · Instant confirmation
              </p>
            </aside>
          </div>
        </Container>

        <Itinerary key={tour.id} tour={tour} />
      </main>

      <Footer />

      {/* Mobile sticky CTA */}
      <div className="fixed bottom-0 inset-x-0 z-40 flex items-center justify-between gap-4 border-t border-white/10 bg-navy px-5 py-3 text-white lg:hidden">
        <div>
          <p className="text-xs text-white/70">From</p>
          <p className="font-display text-xl font-bold leading-none">
            {formatPrice(tour.totalPrice.min)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowBookingModal(true)}
          className="btn-primary px-8 focus:ring-offset-navy"
        >
          Book Now
        </button>
      </div>

      {showBookingModal && (
        <BookingDialog tour={tour} onClose={() => setShowBookingModal(false)} />
      )}
    </PageShell>
  );
}
