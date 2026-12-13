import React from "react";
import Link from "next/link";
import { ArrowLeft, Eye } from "lucide-react";
import { publicObservations as observations, type PublicObservation as Observation } from "../../data/publicObservations";

const dayLabel = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Manila" });
const timeLabel = (iso: string) =>
  new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Manila" });

// Newest day first; the observations arrive newest first.
const days = observations.reduce<{ day: string; items: Observation[] }[]>((acc, o) => {
  const day = dayLabel(o.captured_at);
  const last = acc[acc.length - 1];
  if (last && last.day === day) last.items.push(o);
  else acc.push({ day, items: [o] });
  return acc;
}, []);

export default function Observations() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-neutral-100 pb-24">
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/10 flex items-center justify-center bg-neutral-900 group-hover:border-teal-500/30 transition-all duration-300">
              <ArrowLeft className="w-5 h-5 text-neutral-400 group-hover:text-teal-400 transition-colors" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white group-hover:text-teal-400 transition-colors">
              Back to Dashboard
            </span>
          </Link>
        </div>
      </nav>

      <section className="pt-36 pb-8 px-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <Eye className="w-6 h-6 text-teal-400" />
          </div>
          <span className="text-sm font-mono text-teal-400 font-bold tracking-widest uppercase">From the field</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6 leading-tight">
          Shared <span className="text-gradient">Observations</span>
        </h1>
        <p className="text-lg text-neutral-400 leading-relaxed">
          What we noticed on the farm, shared publicly.{" "}
          <Link href="/what-is-an-observation" className="text-teal-400 hover:underline">What is an observation?</Link>
        </p>
      </section>

      <section className="px-6 max-w-4xl mx-auto space-y-12">
        {days.length === 0 && <p className="text-neutral-500">Nothing shared yet.</p>}
        {days.map(({ day, items }) => (
          <div key={day}>
            <h2 className="text-sm font-mono uppercase tracking-wider text-teal-400 mb-4">{day}</h2>
            <div className="space-y-4">
              {items.map(o => (
                <article key={o.id} className="glass-card p-5 rounded-2xl border border-white/5 bg-neutral-900/20">
                  <div className="text-xs text-neutral-500 mb-2">{timeLabel(o.captured_at)}</div>
                  {o.text && <p className="text-neutral-200 leading-relaxed whitespace-pre-line">{o.text}</p>}
                  {o.photos.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {o.photos.map(p => (
                        <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.url} alt={p.description || "Observation photo"} loading="lazy"
                            className="w-full aspect-square object-cover rounded-lg border border-white/10" />
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
