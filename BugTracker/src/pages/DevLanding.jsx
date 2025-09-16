// src/pages/DevLanding.jsx
import { useEffect, useMemo, useState } from 'react';
import { useRole } from '../context/RoleContext.jsx';
import { PencilSquareIcon, SparklesIcon } from '@heroicons/react/24/outline';
import DevDefectFormModal from '../components/DevDefectFormModal.jsx';
import UpcomingFeatureModal from '../components/UpcomingFeatureModal.jsx';

/* ---------- localStorage key (per-user if available) ---------- */
function getUserId() {
  try {
    const u = JSON.parse(localStorage.getItem('bt_current_user') || 'null');
    return u?.id || 'anon';
  } catch {
    return 'anon';
  }
}
const LS_KEY = `dev-rows:${getUserId()}`;

/* ---------- fallback sample data (first run only) ---------- */
const SAMPLE_ROWS = [
  {
    id: 1,
    app: 'Analytics',
    defectId: 'ANL-551',
    details: 'Chart mis-renders on Safari',
    criticality: 'High',
    raisedBy: 'QA-Team',
    status: 'Open',
  },
  {
    id: 2,
    app: 'Mobile',
    defectId: 'MOB-12',
    details: 'Crash on login when offline',
    criticality: 'Critical',
    raisedBy: 'Beta User',
    status: 'In-Progress',
  },
];

export default function DevLanding() {
  /* ---------- rows: load from storage once, then persist on change ---------- */
  const [rows, setRows] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : SAMPLE_ROWS;
    } catch {
      return SAMPLE_ROWS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(rows));
    } catch {
      /* ignore quota/parse issues for demo */
    }
  }, [rows]);

  /* ---------- search & filtered list (for count line) ---------- */
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    const fields = ['app', 'defectId', 'details', 'criticality', 'raisedBy', 'status'];
    return rows.filter((r) => fields.some((f) => String(r[f] ?? '').toLowerCase().includes(q)));
  }, [rows, query]);

  /* ---------- modals ---------- */
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [sfOpen, setSfOpen] = useState(false); // Suggest Fix modal (UI-only)

  /* ---------- role context (optional) ---------- */
  const { setRole } = useRole();
  useEffect(() => { setRole?.('developer'); }, [setRole]);

  /* ---------- save edits (triggers localStorage via effect above) ---------- */
  const handleSave = (data) => {
    setRows((r) => r.map((d) => (d.id === data.id ? data : d)));
    setModalOpen(false);
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 space-y-12">
      {/* Header */}
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-500">Developer&nbsp;Workspace</h1>
          <p className="text-slate-300 text-sm">
            {rows.length} total defects
            {query ? ` • ${filtered.length} match${filtered.length !== 1 ? 'es' : ''}` : ''}
          </p>
        </div>

        {/* Search box (keeps count meaningful) */}
        <div className="relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search defects…"
            className="w-full sm:w-72 rounded-md border border-slate-300 bg-white px-3 py-2 pr-8 text-slate-900
                       focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <svg
            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z" />
          </svg>
        </div>
      </header>

      {/* Table */}
      <div className="rounded-lg shadow ring-1 ring-slate-200 overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-brand-100/60 text-brand-700">
            <tr>
              {['Application', 'Defect ID', 'Details', 'Criticality', 'Raised By', 'Status', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {filtered.map((row) => (
              <tr key={row.id} className="odd:bg-white even:bg-slate-50 hover:bg-brand-50 transition">
                <td className="px-4 py-3 whitespace-nowrap text-slate-800">{row.app}</td>
                <td className="px-4 py-3 whitespace-nowrap text-slate-800">{row.defectId}</td>
                <td className="px-4 py-3 text-slate-800">{row.details}</td>
                <td className="px-4 py-3 text-slate-800">{row.criticality}</td>
                <td className="px-4 py-3 text-slate-800">{row.raisedBy}</td>
                <td className="px-4 py-3 text-slate-800">{row.status}</td>
                <td className="px-4 py-3 flex items-center gap-2">
                  {/* Suggest Fix (UI-only) */}
                  <button
                    onClick={() => setSfOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 shadow-sm"
                    title="Suggest Fix (coming soon)"
                  >
                    <SparklesIcon className="h-4 w-4" />
                    Suggest Fix
                  </button>

                  {/* Edit */}
                  <button
                    onClick={() => { setEditing(row); setModalOpen(true); }}
                    className="text-brand-600 hover:text-brand-700"
                    title="Edit"
                  >
                    <PencilSquareIcon className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                  {query ? 'No matches for your search.' : 'No defects available.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit modal (create path disabled) */}
      <DevDefectFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initial={editing}
      />

      {/* Upcoming Feature modal */}
      <UpcomingFeatureModal open={sfOpen} onClose={() => setSfOpen(false)} />
    </main>
  );
}