import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  User,
  Users,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import FormError from "../../components/ui/FormError";
import FormField from "../../components/ui/FormField";
import type { Tour } from "../../types";
import { getTodayDate } from "../../utils/helpers";
import PriceSummary from "./PriceSummary";
import { bookingSchema, MAX_TRAVELERS, type BookingValues } from "./schema";
import { compactSectionClass } from "./styles";

const fieldStyles = {
  className:
    "w-full min-h-11 px-4 py-2.5 text-sm text-ink bg-white border border-navy/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald/25 focus:border-emerald transition-colors placeholder:text-muted/50",
  labelClassName:
    "flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted mb-2",
  errorClassName: "border-terracotta focus:ring-terracotta/25 focus:border-terracotta",
};

const iconClass = "w-3.5 h-3.5 text-emerald";

interface BookingFormProps {
  tour: Tour;
  onSubmit: (values: BookingValues) => void;
  onCancel: () => void;
  isSubmitting: boolean;
  submitError?: string | null;
  /** Single-column layout for the dialog. */
  compact?: boolean;
}

export default function BookingForm({
  tour,
  onSubmit,
  onCancel,
  isSubmitting,
  submitError,
  compact = false,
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

  const sectionClass = compact ? compactSectionClass : "";
  const headingClass = compact
    ? "text-xs font-bold text-navy uppercase tracking-wide"
    : "text-sm font-bold text-navy uppercase tracking-wide mb-4 pb-2 border-b border-navy/5";
  const gridClass = `grid grid-cols-1 gap-4 ${compact ? "" : "sm:grid-cols-2"}`;
  const buttonClass = `w-full !min-h-12 ${compact ? "" : "sm:flex-1"}`;

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className={compact ? "space-y-4" : "space-y-8"}
    >
      {compact && (
        <div className={compactSectionClass}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <span className="inline-flex items-center gap-1.5 text-muted">
              <Clock className="w-4 h-4 text-emerald shrink-0" aria-hidden />
              {tour.duration} days
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted min-w-0">
              <MapPin className="w-4 h-4 text-terracotta shrink-0" aria-hidden />
              <span className="truncate">{tour.route.join(" · ")}</span>
            </span>
            <span className="text-xs font-semibold text-emerald bg-emerald/10 px-2.5 py-0.5 rounded-full">
              {tour.style}
            </span>
          </div>
        </div>
      )}

      <div className={sectionClass}>
        <h3 className={headingClass}>Your details</h3>
        <div className={gridClass}>
          <div className={compact ? "" : "sm:col-span-2"}>
            <FormField
              {...fieldStyles}
              {...register("customerName")}
              label={<><User className={iconClass} aria-hidden /> Full Name *</>}
              error={errors.customerName?.message}
              autoComplete="name"
              placeholder="John Doe"
            />
          </div>
          <FormField
            {...fieldStyles}
            {...register("customerEmail")}
            type="email"
            label={<><Mail className={iconClass} aria-hidden /> Email *</>}
            error={errors.customerEmail?.message}
            autoComplete="email"
            placeholder="john@example.com"
          />
          <FormField
            {...fieldStyles}
            {...register("customerPhone")}
            type="tel"
            label={<><Phone className={iconClass} aria-hidden /> Phone *</>}
            error={errors.customerPhone?.message}
            autoComplete="tel"
            placeholder="+1 234 567 8900"
          />
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className={headingClass}>Trip details</h3>
        <div className={gridClass}>
          <FormField
            {...fieldStyles}
            {...register("travelDate")}
            type="date"
            min={getTodayDate()}
            label={<><Calendar className={iconClass} aria-hidden /> Travel Date *</>}
            error={errors.travelDate?.message}
          />
          <FormField
            {...fieldStyles}
            {...register("numberOfPeople", { valueAsNumber: true })}
            type="number"
            min={1}
            max={MAX_TRAVELERS}
            label={<><Users className={iconClass} aria-hidden /> Number of People *</>}
            error={errors.numberOfPeople?.message}
          />
        </div>
      </div>

      <PriceSummary tour={tour} travelers={travelers} compact={compact} />

      <FormError message={submitError ?? undefined} />

      <div className={sectionClass}>
        <div className={`flex flex-col gap-3 ${compact ? "" : "sm:flex-row"}`}>
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className={`btn-outline gap-2 ${buttonClass}`}
          >
            {compact ? (
              "Cancel"
            ) : (
              <>
                <ArrowLeft className="w-4 h-4" aria-hidden /> Back
              </>
            )}
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`btn-emerald gap-2 !text-base disabled:opacity-70 disabled:cursor-not-allowed ${buttonClass}`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden /> Processing...
              </>
            ) : (
              "Confirm Booking"
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
