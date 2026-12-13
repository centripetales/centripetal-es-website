import React from "react";
import Link from "next/link";
import { ArrowLeft, Database, Calculator, TrendingUp } from "lucide-react";
import { visibleReadings as r, visibleEvents as azollaPondEvents, azollaPondStartEstimate as est } from "../../data/azollaPond";
import PondChart from "./PondChart";

const DAY = 24 * 60 * 60 * 1000;
const t = (iso: string) => new Date(iso).getTime();

// Doubling time for exponential growth between two readings: Δt · ln 2 / ln(C2 / C1)
function doublingTime(from: { at: string; value: number }, to: { at: string; value: number }) {
  const days = (t(to.at) - t(from.at)) / DAY;
  return { days, doubling: (days * Math.LN2) / Math.log(to.value / from.value) };
}

const find = (iso: string) => r.find((x) => x.at.startsWith(iso))!;
const oct4 = find("2026-10-04");
const start = find("2026-10-09");
const preRestock = find("2026-10-13");
const peak = find("2026-10-18");

const nov5 = find("2026-11-05");
const windows = [
  { label: "Sep 26 to Nov 5", note: "Start is an estimate from a photo. Includes the Oct 17 azolla addition", from: est, to: nov5, estimated: true },
  { label: "Oct 4 to Oct 9", note: "Before the azolla addition", from: oct4, to: start, estimated: false },
  { label: "Oct 9 to Oct 18", note: "Includes the Oct 17 azolla addition", from: start, to: peak, estimated: false },
  { label: "Oct 9 to Oct 13", note: "Before the azolla addition", from: start, to: preRestock, estimated: false },
];
const altStart = doublingTime({ at: est.at, value: est.value * 2 }, nov5).doubling;

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "Asia/Manila" });

export default function AzollaPond() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-neutral-100 pb-24">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
        <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-emerald-500/15 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000" />
      </div>

      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/10 flex items-center justify-center bg-neutral-900 group-hover:border-teal-500/30 transition-all duration-300">
              <ArrowLeft className="w-5 h-5 text-neutral-400 group-hover:text-teal-400 transition-colors" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white group-hover:text-teal-400 transition-colors">Back to Dashboard</span>
          </Link>
          <span className="hidden md:inline text-xs font-mono uppercase tracking-wider text-teal-400 font-bold bg-teal-400/10 px-3 py-1.5 rounded-lg border border-teal-400/20">
            MCP Interactions
          </span>
        </div>
      </nav>

      <section className="pt-36 pb-10 px-6 max-w-4xl mx-auto relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-teal-400" />
          </div>
          <span className="text-sm font-mono text-teal-400 font-bold tracking-widest uppercase">Worked example</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6 leading-tight">
          Azolla growth, <span className="text-gradient">from photos</span>
        </h1>
        <p className="text-lg md:text-xl text-neutral-400 leading-relaxed">
          Coverage of the azolla pond was estimated from photos and recorded over time. An AI assistant retrieved those records through the farm&apos;s MCP server and calculated how quickly the azolla was doubling.
        </p>
      </section>

      <section className="px-6 max-w-4xl mx-auto relative z-10 space-y-8">
        {/* Step 1: data from MCP */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/5 bg-neutral-900/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-neutral-800/60 flex items-center justify-center border border-white/5">
              <Database className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-teal-400 uppercase font-bold tracking-wider block">Retrieved from the MCP server</span>
              <h2 className="text-xl font-bold text-white">Pond coverage readings</h2>
            </div>
          </div>
          <p className="text-sm text-neutral-400 leading-relaxed mb-6">
            The Coverage % readings for the Azolla Pond, exactly as returned. Each is an estimate of the share of the water surface covered, taken from a photo. The graph runs to Nov 5, when the pond was nearly fully covered. The Oct 9 reading has a photo attached from Sep 26, just after the pond was seeded. It shows only a few flecks of azolla, so the dashed point marks an estimated start of about 1%. That point is not a logged reading. The Oct 4 reading (15%) was added to the farm record afterwards, from the photo attached to that observation. The numbered marker shows what was done to the pond.
          </p>
          <PondChart />
          <ol className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-300">
            {azollaPondEvents.map((e, i) => (
              <li key={e.at} className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-500 text-black text-[11px] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <span>{fmtDate(e.at)}: {e.label}</span>
              </li>
            ))}
          </ol>
          <details className="mt-6 group">
            <summary className="text-xs font-mono text-neutral-400 cursor-pointer hover:text-teal-400">Show all {r.length} logged readings</summary>
            <table className="mt-3 w-full text-xs font-mono text-neutral-300">
              <thead><tr className="text-neutral-500 text-left"><th className="py-1">Date and time (PHT)</th><th>Coverage</th></tr></thead>
              <tbody>
                <tr className="border-t border-white/5 text-amber-400">
                  <td className="py-1">Sep 26, 6:22 AM (photo estimate)</td>
                  <td>about {est.value}%</td>
                </tr>
                {r.map((p) => (
                  <tr key={p.at} className="border-t border-white/5">
                    <td className="py-1">{new Date(p.at).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Manila" })}</td>
                    <td>{p.value}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </div>

        {/* Step 2: calculation */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/5 bg-neutral-900/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-neutral-800/60 flex items-center justify-center border border-white/5">
              <Calculator className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-emerald-400 uppercase font-bold tracking-wider block">Calculated by Claude</span>
              <h2 className="text-xl font-bold text-white">Doubling time</h2>
            </div>
          </div>
          <p className="text-sm text-neutral-400 leading-relaxed mb-4">
            Assuming exponential growth between two readings, the time to double is{" "}
            <span className="font-mono text-neutral-200">days × ln 2 ÷ ln(later coverage ÷ earlier coverage)</span>.
          </p>
          <div className="space-y-3">
            {windows.map((w) => {
              const d = doublingTime(w.from, w.to);
              return (
                <div key={w.label} className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-white">{w.label}</div>
                    <div className="text-[11px] text-neutral-500">
                      {w.from.value}% to {w.to.value}% over {d.days.toFixed(1)} days. {w.note}.
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-emerald-400">{d.doubling.toFixed(1)} days</div>
                    <div className="text-[11px] text-neutral-500">to double</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-6 bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-5 border-l-2 border-l-emerald-500">
            <h4 className="text-xs font-mono text-emerald-400 mb-2 uppercase font-bold tracking-wider">How far to trust this</h4>
            <ul className="text-xs text-neutral-300 leading-relaxed space-y-1.5 list-disc pl-4">
              <li>The windows range from about 6 to about 17 days. The 1% start is my estimate from a photo. If it were 2%, the first window would give {altStart.toFixed(1)} days instead.</li><li>The pond was seeded at the start, and more azolla was added on Oct 17, so growth in the longer windows is not purely the plants multiplying.</li>
              <li>Readings are estimates from photos, and some conflict. On Oct 17 the note says coverage was stuck at 20% while the logged value is 60%.</li>
              <li>Coverage cannot exceed 100%, so growth looks slower as the surface fills. The true doubling time of the plants is likely shorter than these figures.</li>
              <li>Coverage is a measure of surface area, not of the number of plants.</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
