// src/pages/LandingPage.jsx
import { Link } from 'react-router-dom';
import PieChartCard from '../components/PieChartCard.jsx';

export default function LandingPage() {
  /* TODO: replace mock data with API data */
  const totalByApp = [
    { name: 'App1', value: 120 },
    { name: 'App2', value: 90 },
    { name: 'App3', value: 60 },
    { name: 'App4', value: 30 },
  ];
  const openByApp = [
    { name: 'App1', value: 34 },
    { name: 'App2', value: 27 },
    { name: 'App3', value: 12 },
    { name: 'App4', value: 9 },
  ];
  const openByCrit = [
    { name: 'Critical', value: 15 },
    { name: 'High', value: 22 },
    { name: 'Medium', value: 28 },
    { name: 'Low', value: 17 },
  ];

  return (
    <>
      {/* ───────── 1. HERO ───────── */}
      <section className="bg-brand-50/60 py-20">
        <div className="mx-auto max-w-7xl px-6 py-28 text-center text-slate-800 space-y-8">
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight">
            Track&nbsp;Bugs,&nbsp;
            <span className="text-brand-600">Deliver&nbsp;Quality</span>
          </h1>

          <p className="mx-auto max-w-2xl text-xl opacity-80">
            A lightning-fast defect tracking platform your whole team will love.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              to="/signup"
              className="btn-secondary text-lg"
            >
              Sign&nbsp;Up
            </Link>
            <Link to="/login" className="btn-secondary text-lg">
              Log&nbsp;In
            </Link>
          </div>
        </div>
        <hr className="h-px w-full bg-black my-16" />
      </section>

      {/* ───────── 2. SNAPSHOT CHARTS ───────── */}
<section className="bg-brand-50/60 py-24 flex flex-col items-center justify-center">
  <div className="w-full max-w-7xl px-6">
    <h2 className="text-center text-3xl font-bold mb-12 text-slate-700">
      Live Defect Snapshot
    </h2>

    <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
      <PieChartCard title="Total Defects per App" data={totalByApp} />
      <PieChartCard title="Open Defects per App" data={openByApp} />
      <PieChartCard title="Open Defects by Criticality" data={openByCrit} />
    </div>
  </div>
</section>
<hr className="section-divider" />


      {/* ───────── 3. FEATURE GRID ───────── */}
      {/* ───────── FEATURE GRID ───────── */}
<section className="bg-brand-50/60 py-24 flex flex-col items-center justify-center">
  <div className="w-full max-w-7xl px-6">
    <h2 className="text-center text-3xl font-bold mb-12 text-slate-700">
      Why&nbsp;Choose&nbsp;
      <span className="text-brand-600">BugTracker</span>
    </h2>

    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {[
        [
          'Kanban Boards',
          'badge-status-open',
          'Drag-and-drop issues through custom stages.',
        ],
        [
          'Smart Search & Filters',
          'badge-status-closed',
          'Find the right bug instantly with blazing-fast queries.',
        ],
        [
          'Instant Notifications',
          'badge-status-critical',
          'Real-time WebSocket alerts keep everyone in sync.',
        ],
      ].map(([title, badge, desc]) => (
        <article
          key={title}
          className="card-base border-l-4 border-brand-200 hover:shadow-lg motion-safe:transition-shadow bg-white"
        >
          <h3 className="font-semibold mb-3 flex items-center gap-2 text-slate-800">
            <span className={badge}></span>
            {title}
          </h3>
          <p className="text-slate-900">{desc}</p>
        </article>
      ))}
    </div>
  </div>
</section>
<hr className="section-divider" /> {/* divider lives outside */}


      {/* ───────── 4. ROLE PICKER ───────── */}
<section className="bg-brand-50/60 py-20">
  <div className="mx-auto max-w-4xl px-6 text-center space-y-8 flex flex-col items-center">
    <h2 className="text-3xl font-bold text-slate-800">
      Are you a <span className="text-brand-600">Developer</span> or a <span className="text-brand-600">Tester</span>?
    </h2>

    <p className="max-w-prose mx-auto text-lg opacity-80">
      Choose your workspace to get a tailored experience. You can switch later from your profile settings.
    </p>

    <div className="flex flex-wrap justify-center gap-6 pt-4">
      <Link
        to="/dev-landing"   /* placeholder route */
        className="btn-secondary px-8 py-3 text-lg"
      >
        I’m a Developer
      </Link>

      <Link
        to="/tester-landing" /* placeholder route */
        className="btn-secondary px-8 py-3 text-lg"
      >
        I’m a Tester
      </Link>
    </div>
  </div>
</section>


      {/* ───────── 5. FOOTER ───────── */}
      <footer className="bg-brand-50 text-slate-600 py-8 text-center text-sm">
        © {new Date().getFullYear()} BugTracker — All&nbsp;rights&nbsp;reserved.
      </footer>
    </>
  );
}