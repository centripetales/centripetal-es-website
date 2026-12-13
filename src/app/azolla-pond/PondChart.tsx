"use client";

import React, { useState } from "react";
import { azollaPondStartEstimate as est, visibleReadings as r, visibleEvents as events, type Reading } from "../../data/azollaPond";

const DAY = 24 * 60 * 60 * 1000;
const t = (iso: string) => new Date(iso).getTime();
const when = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Manila" });

export default function PondChart() {
  const [selected, setSelected] = useState<{ p: Reading; estimate: boolean } | null>(null);

  const W = 760, H = 340, L = 48, R = 16, T = 28, B = 44;
  const t0 = t(est.at) - DAY, t1 = t(r[r.length - 1].at) + DAY;
  const x = (iso: string) => L + ((t(iso) - t0) / (t1 - t0)) * (W - L - R);
  const y = (v: number) => T + (1 - v / 100) * (H - T - B);
  const ticks: number[] = [];
  for (let d = Math.ceil(t0 / (7 * DAY)) * 7 * DAY; d <= t1; d += 7 * DAY) ticks.push(d);
  const path = r.map((p, i) => `${i ? "L" : "M"}${x(p.at).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const gap = `M${x(est.at).toFixed(1)},${y(est.value).toFixed(1)} L${x(r[0].at).toFixed(1)},${y(r[0].value).toFixed(1)}`;

  const pick = (p: Reading, estimate: boolean) => setSelected({ p, estimate });
  const isSel = (p: Reading) => selected?.p.at === p.at;

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="group" aria-label="Azolla Pond coverage percent over time. Select a point to see its photos.">
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="rgba(255,255,255,0.07)" />
            <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#737373">{v}%</text>
          </g>
        ))}
        {ticks.map((d) => (
          <text key={d} x={L + ((d - t0) / (t1 - t0)) * (W - L - R)} y={H - B + 20} textAnchor="middle" fontSize="11" fill="#737373">
            {new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "Asia/Manila" })}
          </text>
        ))}
        {events.map((e, i) => (
          <g key={e.at}>
            <line x1={x(e.at)} x2={x(e.at)} y1={T} y2={H - B} stroke="#f59e0b" strokeDasharray="4 4" opacity="0.7" />
            <circle cx={x(e.at)} cy={T - 10} r="9" fill="#f59e0b" />
            <text x={x(e.at)} y={T - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0a0a0a">{i + 1}</text>
          </g>
        ))}
        <path d={gap} fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
        <path d={path} fill="none" stroke="#2dd4bf" strokeWidth="2" />

        {/* estimate point */}
        <g
          role="button" tabIndex={0}
          aria-label={`Estimated start, about ${est.value} percent, ${when(est.at)}`}
          onClick={() => pick(est, true)}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && pick(est, true)}
          className="cursor-pointer outline-none"
        >
          <circle cx={x(est.at)} cy={y(est.value)} r="14" fill="transparent" />
          <circle cx={x(est.at)} cy={y(est.value)} r={isSel(est) ? 7 : 5} fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 2" />
        </g>

        {r.map((p) => (
          <g
            key={p.at}
            role="button" tabIndex={0}
            aria-label={`${p.value} percent, ${when(p.at)}`}
            onClick={() => pick(p, false)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && pick(p, false)}
            className="cursor-pointer outline-none"
          >
            <circle cx={x(p.at)} cy={y(p.value)} r="14" fill="transparent" />
            <circle cx={x(p.at)} cy={y(p.value)} r={isSel(p) ? 7 : 4} fill={isSel(p) ? "#2dd4bf" : "#0a0a0a"} stroke="#2dd4bf" strokeWidth="2" />
          </g>
        ))}
      </svg>

      <div className="mt-4 min-h-[3rem]">
        {!selected && <p className="text-xs text-neutral-500">Select a point on the graph to see its photos, the AI-written claim and your own notes.</p>}
        {selected && (
          <div className="rounded-2xl border border-white/10 bg-neutral-950/60 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <div className="text-sm font-bold text-white">
                {selected.estimate ? "Estimated start" : "Logged reading"}: {selected.estimate ? "about " : ""}{selected.p.value}% <span className="text-neutral-500 font-normal">· {when(selected.p.at)}</span>
              </div>
              <button onClick={() => setSelected(null)} className="text-[11px] font-mono text-neutral-500 hover:text-teal-400">Close</button>
            </div>

            {selected.estimate && (
              <p className="text-xs text-amber-400 mb-3">
                This is not a logged reading. It is an estimate from the photo below, which is attached to the Oct 9 observation.
              </p>
            )}

            {selected.p.claim && (
              <div className="mb-4">
                <span className="text-[11px] font-mono text-teal-400 uppercase font-bold tracking-wider block mb-1">Claim (AI-written summary from the MCP server)</span>
                <p className="text-xs text-neutral-300 leading-relaxed">{selected.p.claim}</p>
              </div>
            )}

            {selected.p.photos && selected.p.photos.length > 0 && (
              <div>
                <span className="text-[11px] font-mono text-emerald-400 uppercase font-bold tracking-wider block mb-2">
                  Observation: photos and your notes
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selected.p.photos.map((ph) => (
                    <figure key={ph.url} className="rounded-xl overflow-hidden border border-white/10 bg-neutral-900">
                      <a href={ph.url} target="_blank" rel="noreferrer">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={ph.url} alt={ph.note || `Pond photo, ${when(selected.p.at)}`} loading="lazy" className="w-full max-h-[420px] object-cover" />
                      </a>
                      <figcaption className="text-[11px] text-neutral-400 px-3 py-2 border-t border-white/5">
                        {ph.note || <span className="text-neutral-600">No note on this photo.</span>}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
