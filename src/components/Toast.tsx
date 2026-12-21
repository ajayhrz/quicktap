import { CheckCircle2, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] max-w-[92vw] rounded-full bg-surface-container border border-outline px-4 py-2.5 shadow-2xl flex items-center gap-2 animate-toast-in pointer-events-none"
    >
      {toast.tone === 'success' ? (
        <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
      ) : (
        <Sparkles className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
      )}
      <span className="font-label text-label-md text-on-surface whitespace-nowrap overflow-hidden text-ellipsis">
        {toast.text}
      </span>
    </div>
  );
}
