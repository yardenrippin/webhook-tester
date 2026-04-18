import type { Toast as ToastItem } from '../../hooks/useToast';

interface ToastProps {
  toast: ToastItem;
  onDismiss: (id: number) => void;
}

function Toast({ toast, onDismiss }: ToastProps) {
  const isSuccess = toast.type === 'success';

  return (
    <div
      role="alert"
      className={[
        'flex items-start gap-3 rounded-xl px-4 py-3.5 shadow-xl',
        'min-w-72 max-w-sm animate-[fadeInUp_0.25s_ease]',
        isSuccess
          ? 'bg-emerald-600 text-white shadow-emerald-900/30'
          : 'bg-rose-600 text-white shadow-rose-900/30',
      ].join(' ')}
    >
      <span
        className={[
          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold',
          isSuccess ? 'bg-emerald-500' : 'bg-rose-500',
        ].join(' ')}
      >
        {isSuccess ? '✓' : '✕'}
      </span>
      <div className="flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
          {isSuccess ? 'Success' : 'Error'}
        </p>
        <p className="text-sm leading-relaxed">{toast.message}</p>
      </div>
      <button
        onClick={() => onDismiss(toast.id)}
        className="shrink-0 rounded p-0.5 opacity-60 transition hover:opacity-100 hover:bg-white/20"
        aria-label="Dismiss"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      </button>
    </div>
  );
}

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
