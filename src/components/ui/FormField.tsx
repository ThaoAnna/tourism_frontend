import { useId, type ComponentProps, type ReactNode } from 'react';

interface FormFieldProps extends ComponentProps<'input'> {
  label: ReactNode;
  error?: string;
  labelClassName: string;
  errorClassName?: string;
}

/** Input wired to its label and error message for assistive technology. */
export default function FormField({
  label,
  error,
  className = '',
  labelClassName,
  errorClassName = '',
  ...inputProps
}: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className={labelClassName}>
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${className} ${error ? errorClassName : ''}`.trim()}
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
