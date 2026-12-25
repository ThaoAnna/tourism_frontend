import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface DialogProps {
  title: string;
  eyebrow?: string;
  onClose: () => void;
  /** Set to false while work is in flight that closing would hide. */
  dismissible?: boolean;
  children: ReactNode;
}

/** Native modal <dialog>: the browser handles focus trapping, Escape and focus return. */
export default function Dialog({
  title,
  eyebrow,
  onClose,
  dismissible = true,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Layout effect: close() must run before React removes the node to return focus.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (dismissible) onClose();
      }}
      // Browsers may force-close on a second Escape; keep React state in step.
      onClose={() => {
        if (ref.current && !ref.current.open) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md max-h-[90vh] open:flex flex-col bg-sand rounded-2xl shadow-2xl shadow-navy/20 overflow-hidden border border-navy/10 backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
    >
      <div className="shrink-0 bg-white flex justify-between items-center px-5 sm:px-6 py-4 sm:py-5 border-b border-navy/10">
        <div className="min-w-0 pr-3">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{eyebrow}</p>
          )}
          <h2
            id={titleId}
            className="text-base sm:text-lg font-bold text-navy mt-0.5 leading-snug truncate"
          >
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          disabled={!dismissible}
          className="w-9 h-9 rounded-full bg-sand flex items-center justify-center text-muted hover:text-ink hover:bg-sand-dark transition-colors shrink-0 disabled:opacity-50"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">{children}</div>
    </dialog>
  );
}
