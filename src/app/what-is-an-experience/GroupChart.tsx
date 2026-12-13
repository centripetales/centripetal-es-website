"use client";

import React, { useState } from "react";
import { Zap } from "lucide-react";
import { azollaGroup, PHOTO_BASE, type GroupAction, type GroupReading } from "../../data/azollaGroup";

const DAY = 24 * 60 * 60 * 1000;
const ts = (s: string) => new Date(`2026-${s}:00+08:00`).getTime();
const when = (s: string) =>
  new Date(ts(s)).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Manila" });
const dayOf = (s: string) => s.slice(0, 5);

const COLORS = ["#f59e0b", "#2dd4bf", "#60a5fa", "#f472b6", "#a78bfa", "#34d399", "#fb7185", "#facc15", "#94a3b8", "#38bdf8"];

// One plotted point per day per container: the last reading logged that day.
const series = azollaGroup.map((s, i) => {
  const byDay = new Map<string, GroupReading>();
  for (const r of s.readings) byDay.set(dayOf(r.at), r);
  const sameDay = new Map<string, GroupReading[]>();
  for (const r of s.readings) sameDay.set(dayOf(r.at), [...(sameDay.get(dayOf(r.at)) ?? []), r]);
  // actions grouped by day
  const acts = new Map<string, GroupAction[]>();
  for (const a of s.actions) acts.set(dayOf(a.at), [...(acts.get(dayOf(a.at)) ?? []), a]);
  return {
    label: s.label,
    color: COLORS[i % COLORS.length],
    pts: [...byDay.values()].sort((a, b) => ts(a.at) - ts(b.at)).map((r) => ({ r, all: sameDay.get(dayOf(r.at))! })),
    acts: [...acts.entries()].map(([d, list]) => ({ day: d, at: list[0].at, list })),
  };
});

type Sel =
  | { kind: "reading"; label: string; color: string; all: GroupReading[] }
  | { kind: "actions"; label: string; color: string; day: string; list: GroupAction[] };

export default function GroupChart({ assetBase = "" }: { assetBase?: string }) {
  // Photos kept on this site (metadata removed) start with "/"; the rest come from the farm's storage.
  const photoUrl = (p: string) => (p.startsWith("/") ? assetBase + p : PHOTO_BASE + p);
  // Start with a photo-bearing point selected so the images are visible straight away.
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const toggle = (label: string) =>
    setHidden((h) => {
      const n = new Set(h);
      if (n.has(label)) n.delete(label);
      else n.add(label);
      return n;
    });
  const [sel, setSel] = useState<Sel | null>(() => {
    const s = series.find((x) => x.label === "Participant 1") ?? series[0];
    const p = [...s.pts].reverse().find((q) => q.all.some((r) => r.photos.length > 0)) ?? s.pts[s.pts.length - 1];
    return { kind: "reading", label: s.label, color: s.color, all: p.all };
  });

  const W = 760, H = 350, L = 44, R = 16, T = 34, B = 40;
  const all = series.flatMap((s) => s.pts.map((p) => ts(p.r.at)));
  const t0 = Math.min(...all) - DAY, t1 = Math.max(...all) + DAY;
  const x = (t: number) => L + ((t - t0) / (t1 - t0)) * (W - L - R);
  const y = (v: number) => T + (1 - v / 100) * (H - T - B);
  const ticks: number[] = [];
  for (let d = Math.ceil(t0 / (7 * DAY)) * 7 * DAY; d <= t1; d += 7 * DAY) ticks.push(d);
  const shown = series.filter((s) => !hidden.has(s.label));
  const act = (e: React.KeyboardEvent, f: () => void) => (e.key === "Enter" || e.key === " ") && f();

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="group" aria-label="Coverage percent over time for ten people's azolla containers. Select a point for its photos, or a lightning mark for what was done.">
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="rgba(255,255,255,0.07)" />
            <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#737373">{v}%</text>
          </g>
        ))}
        {ticks.map((d) => (
          <text key={d} x={x(d)} y={H - B + 20} textAnchor="middle" fontSize="11" fill="#737373">
            {new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "Asia/Manila" })}
          </text>
        ))}

        {shown.map((s) => {
          const d = s.pts.map((p, j) => `${j ? "L" : "M"}${x(ts(p.r.at)).toFixed(1)},${y(p.r.value).toFixed(1)}`).join(" ");
          return s.pts.length > 1 ? <path key={s.label} d={d} fill="none" stroke={s.color} strokeWidth="1.75" opacity="0.85" /> : null;
        })}

        {/* actions: lightning marks along the top, joined to the line by a dashed rule */}
        {shown.map((s) =>
          s.acts.map((a) => {
            const ax = x(ts(a.at));
            const near = s.pts.reduce((b, p) => (Math.abs(ts(p.r.at) - ts(a.at)) < Math.abs(ts(b.r.at) - ts(a.at)) ? p : b), s.pts[0]);
            const chosen = sel?.kind === "actions" && sel.label === s.label && sel.day === a.day;
            return (
              <g
                key={s.label + a.day}
                role="button" tabIndex={0}
                aria-label={`${s.label}: ${a.list.length} action${a.list.length > 1 ? "s" : ""}, ${when(a.at)}`}
                onClick={() => setSel({ kind: "actions", label: s.label, color: s.color, day: a.day, list: a.list })}
                onKeyDown={(e) => act(e, () => setSel({ kind: "actions", label: s.label, color: s.color, day: a.day, list: a.list }))}
                className="cursor-pointer outline-none"
              >
                <line x1={ax} x2={ax} y1={T - 8} y2={y(near.r.value)} stroke={s.color} strokeDasharray="2 3" opacity="0.45" />
                <circle cx={ax} cy={T - 14} r={chosen ? 9 : 7} fill="#0a0a0a" stroke={s.color} strokeWidth="1.5" />
                <path d={`M${ax + 1},${T - 19} L${ax - 3},${T - 13} L${ax},${T - 13} L${ax - 1},${T - 9} L${ax + 3},${T - 15} L${ax},${T - 15} Z`} fill={s.color} />
              </g>
            );
          })
        )}

        {shown.map((s) =>
          s.pts.map((p) => {
            const chosen = sel?.kind === "reading" && sel.all[0].at === p.all[0].at && sel.label === s.label;
            return (
              <g
                key={s.label + p.r.at}
                role="button" tabIndex={0}
                aria-label={`${s.label}: ${p.r.value} percent, ${when(p.r.at)}`}
                onClick={() => setSel({ kind: "reading", label: s.label, color: s.color, all: p.all })}
                onKeyDown={(e) => act(e, () => setSel({ kind: "reading", label: s.label, color: s.color, all: p.all }))}
                className="cursor-pointer outline-none"
              >
                <circle cx={x(ts(p.r.at))} cy={y(p.r.value)} r="9" fill="transparent" />
                <circle cx={x(ts(p.r.at))} cy={y(p.r.value)} r={chosen ? 6 : 3} fill={s.color} stroke={chosen ? "#fff" : "none"} strokeWidth="1.5" />
              </g>
            );
          })
        )}
      </svg>

      <div className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-x-2 gap-y-1">
        {series.map((s) => {
          const off = hidden.has(s.label);
          return (
            <button
              key={s.label}
              onClick={() => {
                toggle(s.label);
                if (!off && sel?.label === s.label) setSel(null);
              }}
              aria-pressed={!off}
              title={off ? "Show this person" : "Hide this person"}
              className={`flex items-center gap-2 text-[11px] rounded-md px-1.5 py-1 text-left transition-opacity hover:bg-white/5 ${off ? "opacity-40 line-through" : "text-neutral-400"}`}
            >
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.color }} />
              <span>{s.label}</span>
              <span className="text-neutral-600">({s.pts.length})</span>
            </button>
          );
        })}
      </div>
      <p className="text-[11px] text-neutral-600 mt-2 flex items-center gap-1.5 flex-wrap">
        <span>Select a name to hide or show that person. Numbers in brackets are the days with a reading. One point per day per container.</span>
        <Zap className="w-3 h-3 text-amber-400" />
        <span>marks what a person did that day.</span>
      </p>

      <div className="mt-4 min-h-[3rem]">
        {!sel && <p className="text-xs text-neutral-500">Select a point to see its photos, or a lightning mark to see what was done.</p>}
        {sel && (
          <div className="rounded-2xl border border-white/10 bg-neutral-950/60 p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: sel.color }} />
                {sel.label}
              </div>
              <button onClick={() => setSel(null)} className="text-[11px] font-mono text-neutral-500 hover:text-teal-400">Close</button>
            </div>

            {sel.kind === "actions" && (
              <div>
                <span className="text-[11px] font-mono text-amber-400 uppercase font-bold tracking-wider block mb-2">What was done</span>
                <ul className="space-y-1.5">
                  {sel.list.map((a) => (
                    <li key={a.at + a.title} className="text-xs text-neutral-300">
                      <span className="text-neutral-500">{when(a.at)} · </span>{a.title}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {sel.kind === "reading" && (
              <div className="space-y-4">
                {sel.all.map((r) => (
                  <div key={r.at}>
                    <div className="text-xs text-neutral-300 mb-2">
                      <span className="font-bold text-white">{r.value}%</span> <span className="text-neutral-500">· {when(r.at)}</span>
                    </div>
                    {r.photos.length === 0 ? (
                      <p className="text-[11px] text-neutral-600">No photo on this reading.</p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {r.photos.map((p, i) => (
                          <a key={p} href={photoUrl(p)} target="_blank" rel="noreferrer" className="block rounded-lg overflow-hidden border border-white/10 hover:border-teal-400/60" title={`Open photo ${i + 1} full size`}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={photoUrl(p)} alt={`${sel.label}, ${when(r.at)}, photo ${i + 1}`} loading="lazy" className="h-44 w-44 sm:h-52 sm:w-52 object-cover" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
