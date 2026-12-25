import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import FormError from "../../components/ui/FormError";
import FormField from "../../components/ui/FormField";
import type { Tour } from "../../types";
import { getTodayDate } from "../../utils/helpers";
import PriceSummary from "./PriceSummary";
import { bookingSchema, MAX_TRAVELERS, type BookingValues } from "./schema";

const fieldStyles = {
  // 16px text on phones: iOS zooms the page into anything smaller.
  className:
    "w-full min-h-11 px-4 py-2.5 text-base sm:text-sm text-ink bg-white border border-navy/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold-dark transition-colors placeholder:text-muted/70",
  labelClassName: "mb-1.5 block text-sm font-medium text-ink",
  errorClassName: "border-terracotta focus:ring-terracotta/25 focus:border-terracotta",
};

const legendClass = "mb-3 font-display text-lg font-bold tracking-tight text-navy";

interface BookingFormProps {
  tour: Tour;
  onSubmit: (values: BookingValues) => void;
  onCancel: () => void;
  isSubmitting: boolean;
  submitError?: string | null;
  cancelLabel: string;
}

export default function BookingForm({
  tour,
  onSubmit,
  onCancel,
  isSubmitting,
  submitError,
  cancelLabel,
}: BookingFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      travelDate: "",
      numberOfPeople: 1,
    },
  });

  const people = useWatch({ control, name: "numberOfPeople" });
  // Price for one traveler while the field is empty or out of range.
  const travelers = bookingSchema.shape.numberOfPeople.safeParse(people).data ?? 1;

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <fieldset>
        <legend className={legendClass}>Your details</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <FormField
              {...fieldStyles}
              {...register("customerName")}
              label="Full Name *"
              error={errors.customerName?.message}
              autoComplete="name"
              placeholder="John Doe"
            />
          </div>
          <FormField
            {...fieldStyles}
            {...register("customerEmail")}
            type="email"
            label="Email *"
            error={errors.customerEmail?.message}
            autoComplete="email"
            placeholder="john@example.com"
          />
          <FormField
            {...fieldStyles}
            {...register("customerPhone")}
            type="tel"
            label="Phone *"
            error={errors.customerPhone?.message}
            autoComplete="tel"
            placeholder="+1 234 567 8900"
          />
        </div>
      </fieldset>

      <fieldset>
        <legend className={legendClass}>Trip details</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            {...fieldStyles}
            {...register("travelDate")}
            type="date"
            min={getTodayDate()}
            label="Travel Date *"
            error={errors.travelDate?.message}
          />
          <FormField
            {...fieldStyles}
            {...register("numberOfPeople", { valueAsNumber: true })}
            type="number"
            min={1}
            max={MAX_TRAVELERS}
            label="Number of People *"
            error={errors.numberOfPeople?.message}
          />
        </div>
      </fieldset>

      <PriceSummary tour={tour} travelers={travelers} />

      <FormError message={submitError ?? undefined} />

      <div className="flex flex-col-reverse gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="btn-outline !min-h-12 sm:flex-1"
        >
          {cancelLabel}
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary gap-2 !min-h-12 !text-base disabled:cursor-not-allowed disabled:opacity-70 sm:flex-[2]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden /> Processing...
            </>
          ) : (
            "Confirm Booking"
          )}
        </button>
      </div>
    </form>
  );
}
