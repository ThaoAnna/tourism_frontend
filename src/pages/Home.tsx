import { useRef, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import PageShell from "../components/layout/PageShell";
import Container from "../components/layout/Container";
import BookingDialog from "../features/booking/BookingDialog";
import { useTours } from "../features/tours/api";
import TourList from "../features/tours/components/TourList";
import TourSearchCard from "../features/tours/components/TourSearchCard";
import { filterTours } from "../features/tours/filters";
import { useTourFilters } from "../features/tours/useTourFilters";
import type { Tour } from "../types";
import { CATEGORIES, DURATION_OPTIONS } from "../utils/constants";

export default function Home() {
  const toursSectionRef = useRef<HTMLElement>(null);
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const { filters, setFilters } = useTourFilters();
  const { data: tours, isPending, isError, refetch } = useTours();

  const filteredTours = filterTours(tours ?? [], filters);

  const scrollToTours = () => {
    toursSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Other filters are cleared so the city always shows all of its tours.
  const showCity = (city: string) => {
    setFilters({ query: city, style: "all", duration: "all" });
    scrollToTours();
  };

  const sectionTitle =
    filters.style === "all"
      ? "All European Tours"
      : CATEGORIES.find((c) => c.value === filters.style)?.label;

  return (
    <PageShell>
      <Header />

      <Hero
        onExploreTours={scrollToTours}
        onPlanTrip={scrollToTours}
        onCitySelect={showCity}
      />

      <TourSearchCard
        searchQuery={filters.query}
        onSearchChange={(value) => setFilters({ query: value })}
        selectedCategory={filters.style}
        onCategoryChange={(value) => setFilters({ style: value })}
        selectedDuration={filters.duration}
        onDurationChange={(value) => setFilters({ duration: value })}
        categories={CATEGORIES}
        durations={DURATION_OPTIONS}
        onSearch={scrollToTours}
      />

      <main className="flex-1">
        <section
          id="tours"
          ref={toursSectionRef}
          className="scroll-mt-24 pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-24"
        >
          <Container wide>
            <div className="mb-10 lg:mb-12 max-w-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-navy tracking-tight">
                {sectionTitle}
              </h2>
              <p className="text-muted mt-3 text-base leading-relaxed">
                Choose from curated experiences designed for culture lovers,
                couples, families, and first-time travelers.
              </p>
              <p className="text-sm text-muted/80 mt-2" role="status">
                {tours &&
                  `${filteredTours.length} tour${filteredTours.length !== 1 ? "s" : ""} available`}
              </p>
            </div>

            <div id="experiences" className="scroll-mt-24">
              {isError ? (
                <div role="alert" className="text-center py-16 lg:py-20">
                  <p className="text-muted text-lg">We couldn&apos;t load the tours.</p>
                  <button
                    type="button"
                    onClick={() => refetch()}
                    className="btn-outline mt-6"
                  >
                    Try again
                  </button>
                </div>
              ) : (
                <TourList
                  tours={filteredTours}
                  onBookClick={setSelectedTour}
                  loading={isPending}
                />
              )}
            </div>
          </Container>
        </section>
      </main>

      <Footer />

      {selectedTour && (
        <BookingDialog tour={selectedTour} onClose={() => setSelectedTour(null)} />
      )}
    </PageShell>
  );
}
