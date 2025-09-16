/* ── src/components/PieChartCard.jsx ── */
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
} from 'recharts';

const COLORS = [
  'var(--color-brand-600)',   // primary
  '#fb923c',  // orange-500
  '#10b981',  // emerald-500
  '#ef4444',  // rose-500
  '#c084fc',  // violet-400
];

export default function PieChartCard({ title, data }) {
  return (
    <article className="card-base hover:shadow-lg motion-safe:transition-shadow">
      <h3 className="mb-4 text-lg font-semibold text-center">{title}</h3>
      <div className="w-full h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius="40%"
              outerRadius="70%"
              paddingAngle={1}
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`}
              stroke="none"
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip wrapperClassName="!text-sm" />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              wrapperStyle={{ fontSize: '0.75rem' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}