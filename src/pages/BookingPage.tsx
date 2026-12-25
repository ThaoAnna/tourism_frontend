import { ArrowLeft } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";
import StatusMessage from "../components/StatusMessage";
import Container from "../components/layout/Container";
import PageShell from "../components/layout/PageShell";
import { BOOKING_FAILED_MESSAGE, useCreateBooking } from "../features/booking/api";
import BookingForm from "../features/booking/BookingForm";
import BookingSuccess from "../features/booking/BookingSuccess";
import TourSummaryCard from "../features/booking/TourSummaryCard";
import { useTour } from "../features/tours/api";
import { getErrorMessage } from "../lib/api";

export default function BookingPage() {
  const { tourId = "" } = useParams();
  const navigate = useNavigate();
  const { data: tour, isPending: isLoading } = useTour(tourId);
  const { mutate, data: booking, error, isPending } = useCreateBooking();

  if (isLoading) return <StatusMessage title="Loading tour…" />;

  if (!tour) {
    return (
      <StatusMessage title="We couldn't find this tour.">
        <Link to="/" className="btn-outline">
          Back to Home
        </Link>
      </StatusMessage>
    );
  }

  const tourUrl = `/tour/${tour.id}`;

  return (
    <PageShell>
      <Header />
      <main className="flex-1 py-8 md:py-12">
        <Container>
          <Link
            to={tourUrl}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-navy transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden />
            Back to tour
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-2 space-y-5">
              <div>
                <p className="mb-1 text-sm font-semibold text-emerald">
                  Complete your booking
                </p>
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-navy md:text-4xl">
                  Reserve your adventure
                </h1>
                <p className="text-muted mt-2 text-sm leading-relaxed">
                  Fill in your details below. You won&apos;t be charged until your booking is
                  confirmed.
                </p>
              </div>
              <TourSummaryCard tour={tour} />
            </div>

            <div className="lg:col-span-3 bg-white rounded-2xl border border-navy/5 shadow-md shadow-navy/5 p-6 sm:p-8">
              {booking ? (
                <BookingSuccess tour={tour} booking={booking}>
                  <Link to="/" className="btn-primary w-full">
                    Back to Home Page
                  </Link>
                </BookingSuccess>
              ) : (
                <BookingForm
                  tour={tour}
                  onSubmit={(values) => mutate({ ...values, tourId: tour.id })}
                  onCancel={() => navigate(tourUrl)}
                  cancelLabel="Back"
                  isSubmitting={isPending}
                  submitError={error && getErrorMessage(error, BOOKING_FAILED_MESSAGE)}
                />
              )}
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </PageShell>
  );
}
