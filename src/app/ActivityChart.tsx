import React from "react";

export interface MonthActivity {
  month: string; // YYYY-MM
  actions: number;
  tied: number; // observations tied to an action
  field: number; // observations not tied to an action
  receipts: number; // receipts read from photos
  photos: number; // photos attached to those observations
}

const SERIES = [
  { key: "actions", label: "Actions", color: "#60a5fa" },
  { key: "tied", label: "Observations tied to an action", color: "#34d399" },
  { key: "field", label: "Observations on their own", color: "#a3e635" },
  { key: "receipts", label: "Receipts", color: "#f59e0b" },
  { key: "photos", label: "Photos", color: "#f472b6" },
] as const;

const monthName = (m: string, partial: boolean) => {
  const d = new Date(`${m}-15T12:00:00Z`);
  return d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }) + (partial ? "*" : "");
};

export default function ActivityChart({ data, lastUpdated }: { data: MonthActivity[]; lastUpdated: string }) {
  if (!data || data.length === 0) return null;
  const current = lastUpdated.slice(0, 7);
  const totals = data.map((d) => d.actions + d.tied + d.field + d.receipts + d.photos);
  const max = Math.max(...totals);
  const top = Math.ceil(max / 50) * 50;

  const W = 760, H = 300, L = 40, R = 12, T = 34, B = 32;
  const band = (W - L - R) / data.length;
  const bw = Math.min(40, band * 0.62);
  const y = (v: number) => T + (1 - v / top) * (H - T - B);

  return (
    <div className="glass-card rounded-2xl border border-white/5 bg-neutral-900/20 p-6 mt-6">
      <h3 className="text-lg font-bold text-white mb-1">Key information tracked each month</h3>
      <p className="text-xs text-neutral-400 leading-relaxed mb-4 max-w-3xl">
        Actions, observations, receipts and photos that people tracked each month. Each one is something a person chose to record because it is useful to them.
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Stacked bar chart of records logged each month in 2026">
        {[0, 0.5, 1].map((f) => (
          <g key={f}>
            <line x1={L} x2={W - R} y1={y(top * f)} y2={y(top * f)} stroke="rgba(255,255,255,0.07)" />
            <text x={L - 8} y={y(top * f) + 4} textAnchor="end" fontSize="11" fill="#737373">{Math.round(top * f)}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const cx = L + band * i + band / 2;
          let acc = 0;
          const partial = d.month === current;
          const total = totals[i];
          return (
            <g key={d.month}>
              {SERIES.map((s) => {
                const v = d[s.key];
                if (!v) return null;
                const y1 = y(acc + v), y0 = y(acc);
                acc += v;
                return (
                  <rect key={s.key} x={cx - bw / 2} y={y1} width={bw} height={Math.max(0, y0 - y1)} fill={s.color} opacity={partial ? 0.55 : 0.95}>
                    <title>{`${monthName(d.month, false)}: ${v} ${s.label.toLowerCase()}`}</title>
                  </rect>
                );
              })}
              <text x={cx} y={y(total) - 5} textAnchor="middle" fontSize="11" fill="#d4d4d4">{total}</text>
              <text x={cx} y={H - B + 18} textAnchor="middle" fontSize="11" fill="#737373">{monthName(d.month, partial)}</text>
            </g>
          );
        })}
      </svg>
      <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3">
        {SERIES.map((s) => (
          <div key={s.key} className="flex items-center gap-2 text-[11px] text-neutral-400">
            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: s.color }} />
            {s.label}
          </div>
        ))}
      </div>
      <p className="text-[10px] text-neutral-600 mt-2">* Month so far. Entries added more than two days after they happened, such as bulk imports, are not counted.</p>
    </div>
  );
}
