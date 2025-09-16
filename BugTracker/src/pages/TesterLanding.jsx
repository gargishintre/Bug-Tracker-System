// src/pages/TesterLanding.jsx
import { useEffect, useMemo, useState } from 'react';
import { useRole } from '../context/RoleContext.jsx';
import { PencilSquareIcon, PlusIcon } from '@heroicons/react/24/outline';
import DefectFormModal from '../components/DefectFormModal.jsx';

const LS_KEY = 'tester-rows';

// Sample rows used only when localStorage is empty
const SAMPLE_ROWS = [
  {
    id: 1,
    app: 'CRM',
    defectId: 'CRM-234',
    details: 'Null pointer on lead convert',
    criticality: 'High',
    assignee: 'Alice',
    status: 'Open',
  },
  {
    id: 2,
    app: 'Billing',
    defectId: 'BIL-99',
    details: 'GST rounding error causes mismatch',
    criticality: 'Medium',
    assignee: 'Bob',
    status: 'In-Progress',
  },
];

export default function TesterLanding() {
  // Load from localStorage once; fall back to samples
  const [rows, setRows] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : SAMPLE_ROWS;
    } catch {
      return SAMPLE_ROWS;
    }
  });

  // Persist whenever rows change
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(rows));
    } catch {
      /* ignore quota/parse issues for demo */
    }
  }, [rows]);

  const [query, setQuery] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  // Set global role (optional)
  const { setRole } = useRole();
  useEffect(() => { setRole?.('tester'); }, [setRole]);

  // Filter rows by query across a few fields
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    const fields = ['app', 'defectId', 'details', 'criticality', 'assignee', 'status'];
    return rows.filter(r => fields.some(f => String(r[f] ?? '').toLowerCase().includes(q)));
  }, [rows, query]);

  const handleSave = (data) => {
    if (data.id) {
      setRows((r) => r.map((d) => (d.id === data.id ? data : d)));
    } else {
      setRows((r) => [...r, { ...data, id: Date.now() }]);
    }
    setModalOpen(false);
  };

  const badgeCrit = (c) => {
    const map = {
      Critical: 'bg-rose-100 text-rose-700',
      High: 'bg-amber-100 text-amber-700',
      Medium: 'bg-sky-100 text-sky-700',
      Low: 'bg-emerald-100 text-emerald-700',
    };
    return map[c] || 'bg-slate-100 text-slate-700';
    // usage: <span className={`... ${badgeCrit(row.criticality)}`}>{row.criticality}</span>
  };

  const badgeStatus = (s) => {
    const map = {
      Open: 'bg-sky-100 text-sky-700',
      'In-Progress': 'bg-amber-100 text-amber-700',
      Closed: 'bg-emerald-100 text-emerald-700',
    };
    return map[s] || 'bg-slate-100 text-slate-700';
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 space-y-12">
      {/* Page heading + toolbar */}
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-500">Tester&nbsp;Workspace</h1>
          <p className="text-slate-300 text-sm">
            {rows.length} total defects{query ? ` • ${filtered.length} match${filtered.length !== 1 ? 'es' : ''}` : ''}
          </p>
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-3">
          <div className="relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by app, ID, details, assignee…"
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

          <button
            onClick={() => { setEditing(null); setModalOpen(true); }}
            className="btn-primary inline-flex items-center gap-2 px-4 py-2"
          >
            <PlusIcon className="h-5 w-5" />
            Add Defect
          </button>
        </div>
      </header>

      {/* Table */}
      <div className="rounded-lg shadow ring-1 ring-slate-200 overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-brand-100/60 text-brand-700">
            <tr>
              {['Application', 'Defect ID', 'Details', 'Criticality', 'Assigned To', 'Status', ''].map((h) => (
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
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${badgeCrit(row.criticality)}`}>
                    {row.criticality}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-800">{row.assignee}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${badgeStatus(row.status)}`}>
                    {row.status}
                  </span>
                </td>
                <td className="px-4 py-3">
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
                  {query ? 'No matches for your search.' : 'No defects yet — add one!'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal (reuses your existing component) */}
      <DefectFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initial={editing}
      />
    </main>
  );
}