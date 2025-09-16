// src/components/UpcomingFeatureModal.jsx
import { createPortal } from 'react-dom';
import { SparklesIcon } from '@heroicons/react/24/outline';
import { useEffect } from 'react';

export default function UpcomingFeatureModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="modal-wrapper" onClick={onClose}>
      <div
        className="w-full max-w-md rounded-xl bg-white shadow-xl ring-1 ring-slate-200 p-6 text-center"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="AI Suggest Fix"
      >
        <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-700">
          <SparklesIcon className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800">AI Suggest Fix</h3>
        <p className="mt-2 text-slate-600">Upcoming feature.</p>

        <div className="mt-6">
          <button onClick={onClose} className="btn-primary px-5">Close</button>
        </div>
      </div>
    </div>,
    document.body
  );
}