import { useEffect } from 'react';
import { Info, X } from 'lucide-react';

export interface PlaceholderModalState {
  isOpen: boolean;
  title: string;
  description: string;
  badge?: string;
}

interface PlaceholderModalProps {
  modal: PlaceholderModalState;
  onClose: () => void;
}

export function PlaceholderModal({ modal, onClose }: PlaceholderModalProps) {
  useEffect(() => {
    if (!modal.isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modal.isOpen, onClose]);

  if (!modal.isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041D40]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="placeholder-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#062653]/8 text-[#062653]">
              <Info className="h-5 w-5 text-[#DDA52F]" aria-hidden="true" />
            </div>
            <div>
              {modal.badge && (
                <span className="mb-1 inline-block rounded-full bg-[#DDA52F]/15 px-2.5 py-0.5 text-xs font-semibold text-[#062653]">
                  {modal.badge}
                </span>
              )}
              <h3
                id="placeholder-modal-title"
                className="text-lg font-bold text-[#062653]"
              >
                {modal.title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#062653]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
          {modal.description}
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#062653] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0a346e]"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
