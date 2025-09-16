// src/components/DefectFormModal.jsx
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function DefectFormModal({ open, onClose, onSave, initial }) {
  const [form, setForm] = useState({
    id: null,
    app: '',
    defectId: '',
    details: '',
    criticality: 'Medium',
    assignee: '',
    status: 'Open',
  });

  useEffect(() => {
    if (open) {
      setForm({
        id: initial?.id ?? null,
        app: initial?.app ?? '',
        defectId: initial?.defectId ?? '',
        details: initial?.details ?? '',
        criticality: initial?.criticality ?? 'Medium',
        assignee: initial?.assignee ?? '',
        status: initial?.status ?? 'Open',
      });
    }
  }, [open, initial]);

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
        className="w-full max-w-2xl rounded-xl bg-white text-slate-900 shadow-xl ring-1 ring-slate-200"
        onClick={(e) => e.stopPropagation()}
        role="dialog" aria-modal="true" aria-label="Edit defect"
      >
        {/* header */}
        <div className="px-6 py-4 border-b">
          <h3 className="text-lg font-semibold text-slate-900">
            {form.id ? 'Edit Defect' : 'Add Defect'}
          </h3>
        </div>

        {/* body (scrollable) */}
        <form
          onSubmit={(e) => { e.preventDefault(); onSave?.(form); }}
          className="max-h-[85vh] overflow-y-auto"
        >
          <div className="px-6 py-4 grid gap-4 sm:grid-cols-2">
            <Field label="Application">
              <input
                value={form.app}
                onChange={(e)=>setForm(f=>({...f, app:e.target.value}))}
                className="w-full rounded border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-400"
                placeholder="e.g., CRM, Billing"
                required
              />
            </Field>

            <Field label="Defect ID">
              <input
                value={form.defectId}
                onChange={(e)=>setForm(f=>({...f, defectId:e.target.value}))}
                className="w-full rounded border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-400"
                placeholder="e.g., CRM-234"
                required
              />
            </Field>

            <Field label="Criticality">
              <select
                value={form.criticality}
                onChange={(e)=>setForm(f=>({...f, criticality:e.target.value}))}
                className="w-full rounded border border-slate-300 px-3 py-2 text-slate-900"
              >
                {['Critical','High','Medium','Low'].map(o=> <option key={o} value={o}>{o}</option>)}
              </select>
            </Field>

            <Field label="Assigned To">
              <input
                value={form.assignee}
                onChange={(e)=>setForm(f=>({...f, assignee:e.target.value}))}
                className="w-full rounded border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-400"
                placeholder="e.g., Alice"
              />
            </Field>

            <Field label="Status">
              <select
                value={form.status}
                onChange={(e)=>setForm(f=>({...f, status:e.target.value}))}
                className="w-full rounded border border-slate-300 px-3 py-2 text-slate-900"
              >
                {['Open','In-Progress','Closed'].map(o=> <option key={o} value={o}>{o}</option>)}
              </select>
            </Field>

            <Field label="Details" className="sm:col-span-2">
              <textarea
                rows={6}
                value={form.details}
                onChange={(e)=>setForm(f=>({...f, details:e.target.value}))}
                className="w-full rounded border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-400"
                placeholder="Describe the defect, steps to reproduce, expected/actual behavior..."
              />
            </Field>
          </div>

          {/* sticky footer inside scroll area */}
          <div className="px-6 py-3 border-t bg-white sticky bottom-0 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}

function Field({ label, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="block mb-1 font-medium text-slate-900">{label}</span>
      {children}
    </label>
  );
}