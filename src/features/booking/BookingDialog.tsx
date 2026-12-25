import Dialog from "../../components/ui/Dialog";
import { getErrorMessage } from "../../lib/api";
import type { Tour } from "../../types";
import RouteMap from "../tours/components/RouteMap";
import RouteStops from "../tours/components/RouteStops";
import { BOOKING_FAILED_MESSAGE, useCreateBooking } from "./api";
import BookingForm from "./BookingForm";
import BookingSuccess from "./BookingSuccess";

interface BookingDialogProps {
  tour: Tour;
  onClose: () => void;
}

export default function BookingDialog({ tour, onClose }: BookingDialogProps) {
  const { mutate, data: booking, error, isPending } = useCreateBooking();

  return (
    <Dialog
      title={tour.name}
      eyebrow={booking ? "Booking confirmed" : "Reserve your spot"}
      onClose={onClose}
      dismissible={!isPending}
      banner={
        <div className="group items-center gap-5 sm:flex">
          <div className="hidden w-64 shrink-0 sm:block">
            <RouteMap route={tour.route} />
          </div>
          <div className="text-sm">
            <p className="font-semibold">{tour.duration} days</p>
            <RouteStops route={tour.route} className="mt-1 text-white/75" />
          </div>
        </div>
      }
    >
      {booking ? (
        <BookingSuccess tour={tour} booking={booking}>
          <button type="button" onClick={onClose} className="btn-primary w-full">
            Done
          </button>
        </BookingSuccess>
      ) : (
        <BookingForm
          tour={tour}
          onSubmit={(values) => mutate({ ...values, tourId: tour.id })}
          onCancel={onClose}
          cancelLabel="Cancel"
          isSubmitting={isPending}
          submitError={error && getErrorMessage(error, BOOKING_FAILED_MESSAGE)}
        />
      )}
    </Dialog>
  );
}
