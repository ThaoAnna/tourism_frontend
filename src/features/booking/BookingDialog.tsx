import Dialog from "../../components/ui/Dialog";
import { getErrorMessage } from "../../lib/api";
import type { Tour } from "../../types";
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
    >
      {booking ? (
        <BookingSuccess tour={tour} booking={booking}>
          <button type="button" onClick={onClose} className="btn-primary w-full">
            Done
          </button>
        </BookingSuccess>
      ) : (
        <BookingForm
          compact
          tour={tour}
          onSubmit={(values) => mutate({ ...values, tourId: tour.id })}
          onCancel={onClose}
          isSubmitting={isPending}
          submitError={error && getErrorMessage(error, BOOKING_FAILED_MESSAGE)}
        />
      )}
    </Dialog>
  );
}
