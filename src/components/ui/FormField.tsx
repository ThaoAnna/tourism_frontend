import { useId, type ComponentProps, type ReactNode } from 'react';

interface FormFieldProps extends Omit<ComponentProps<'input'>, 'className'> {
  label: ReactNode;
  error?: string;
}

/** Input wired to its label and error message for assistive technology. */
export default function FormField({
  label,
  error,
  ...inputProps
}: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        // 16px text on phones: iOS zooms the page into anything smaller.
        className={`min-h-11 w-full rounded-xl border bg-white px-4 py-2.5 text-base text-ink transition-colors placeholder:text-muted/70 focus:outline-none focus:ring-2 sm:text-sm ${
          error
            ? 'border-terracotta focus:border-terracotta focus:ring-terracotta/25'
            : 'border-navy/20 focus:border-gold-dark focus:ring-gold/50'
        }`}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="text-terracotta text-xs mt-1.5">
          {error}
        </p>
      )}
    </div>
  );
}
