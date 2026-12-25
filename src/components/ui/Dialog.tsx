import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface DialogProps {
  title: string;
  eyebrow?: string;
  onClose: () => void;
  /** Set to false while work is in flight that closing would hide. */
  dismissible?: boolean;
  /** Extra content under the title. */
  banner?: ReactNode;
  children: ReactNode;
}

/** Native modal <dialog>: the browser handles focus trapping, Escape and focus return. */
export default function Dialog({
  title,
  eyebrow,
  onClose,
  dismissible = true,
  banner,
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
      className="m-auto w-[calc(100%-2rem)] max-w-xl max-h-[92dvh] open:flex flex-col bg-white rounded-2xl shadow-2xl shadow-navy/30 overflow-hidden backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
    >
      <div className="shrink-0 bg-navy px-5 py-4 text-white sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {eyebrow && (
              <p className="text-sm font-semibold text-gold">{eyebrow}</p>
            )}
            <h2
              id={titleId}
              className="mt-0.5 text-xl font-bold leading-snug tracking-tight"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={!dismissible}
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:opacity-50"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {banner && <div className="mt-2">{banner}</div>}
      </div>
      <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">{children}</div>
    </dialog>
  );
}
