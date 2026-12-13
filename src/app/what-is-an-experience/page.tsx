import React from "react";
import Link from "next/link";
import { ArrowLeft, FlaskConical, Users, Sprout } from "lucide-react";
import { azollaGroup } from "../../data/azollaGroup";
import GroupChart from "./GroupChart";
import { getAssetPath } from "../../utils/assetPath";

const days = (s: (typeof azollaGroup)[number]) => new Set(s.readings.map((r) => r.at.slice(0, 5))).size;
const totalReadings = azollaGroup.reduce((n, s) => n + s.readings.length, 0);
const sustained = azollaGroup.filter((s) => days(s) >= 20).length;
const followed = azollaGroup.filter((s) => days(s) >= 4);
const last = (s: (typeof azollaGroup)[number]) => s.readings[s.readings.length - 1].value;
const reachedHigh = followed.filter((s) => last(s) >= 85).length;
const lows = followed.filter((s) => last(s) < 85).map(last);

function Step({ label, tone, children }: { label: string; tone: "teal" | "amber" | "emerald"; children: React.ReactNode }) {
  const c = { teal: "text-teal-400", amber: "text-amber-400", emerald: "text-emerald-400" }[tone];
  return (
    <div className="bg-neutral-950/60 border border-white/5 p-5 rounded-2xl">
      <span className={`text-[11px] font-mono uppercase font-bold tracking-wider block mb-2 ${c}`}>{label}</span>
      <div className="text-xs text-neutral-300 leading-relaxed space-y-2">{children}</div>
    </div>
  );
}

export default function WhatIsAnExperience() {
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
            Experiences
          </span>
        </div>
      </nav>

      <section className="pt-36 pb-10 px-6 max-w-4xl mx-auto relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <FlaskConical className="w-6 h-6 text-teal-400" />
          </div>
          <span className="text-sm font-mono text-teal-400 font-bold tracking-widest uppercase">Experiments and lessons learned</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6 leading-tight">
          What is an <span className="text-gradient">Experience</span>?
        </h1>
        <p className="text-lg md:text-xl text-neutral-400 leading-relaxed mb-4">
          An experience is a starting state, the action that was taken, and the next state. AI&apos;s job is to make forming these experiences easier by keeping track of the starting state, the action taken, and the resulting states, so people can learn from what they try. It is the engineering method as an alternative to the scientific method. Controls can be run inside it, but they are optional. Shown as a graph, it is easier to see what is working and what is not.</p>
        <p className="text-sm text-neutral-500 leading-relaxed">
          The examples below are real experiences from the Stargazer Farm record, shown as written.
        </p>
      </section>

      <section className="px-6 max-w-4xl mx-auto relative z-10 space-y-8">
        {/* Example 1: a group experiment */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/5 bg-neutral-900/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-neutral-800/60 flex items-center justify-center border border-white/5">
              <Users className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-teal-400 uppercase font-bold tracking-wider block">Together, from separate places</span>
              <h2 className="text-xl font-bold text-white">One experiment, {azollaGroup.length} people</h2>
            </div>
          </div>
          <p className="text-sm text-neutral-300 leading-relaxed mb-3">
            We ran a group azolla experiment with our OJTs (on-the-job trainees), neighbors and colleagues. Each person was given azolla and duckweed to start, in a Ziploc container with only about five azolla, and asked to find their own way to grow it. They kept it at their own place and logged it from their phone with a photo.
          </p>
          <p className="text-sm text-neutral-300 leading-relaxed mb-6">
            Each line below is one person&apos;s azolla container, from July 20 to the end of August.
          </p>

          <div className="bg-neutral-950/60 border border-white/5 rounded-2xl p-4 mb-5">
            <GroupChart assetBase={getAssetPath("")} />
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 text-center">
              <div className="text-2xl font-extrabold text-teal-400">{azollaGroup.length}</div>
              <div className="text-[11px] text-neutral-500">people</div>
            </div>
            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 text-center">
              <div className="text-2xl font-extrabold text-emerald-400">{totalReadings}</div>
              <div className="text-[11px] text-neutral-500">readings logged</div>
            </div>
            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 text-center">
              <div className="text-2xl font-extrabold text-amber-400">{sustained}</div>
              <div className="text-[11px] text-neutral-500">logged on 20+ days</div>
            </div>
          </div>

          <div className="bg-teal-500/5 border border-teal-500/20 rounded-xl p-4 mb-5">
            <p className="text-xs text-neutral-300 leading-relaxed">
              <strong className="text-teal-400">Observations and states.</strong> Each dot is an observation: a photo and a reading logged on one day. The line through the dots is that container&apos;s state over time. Because what people did is logged alongside, forming an experience takes little effort. Pick a starting state, the action taken, and the next state, as in the examples below.
            </p>
          </div>

          <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 mb-5">
            <p className="text-xs text-neutral-300 leading-relaxed">
              <strong className="text-amber-400">It did not all work.</strong> Of the {followed.length} people who logged on at least four days, {reachedHigh} had a container at 85% or more at their last reading. The other {followed.length - reachedHigh} last read between {Math.min(...lows)}% and {Math.max(...lows)}%. AI advice tends to make growing azolla sound easy and reliable, and a shared record shows how often it isn&apos;t.
            </p>
          </div>

          <p className="text-xs text-neutral-500 leading-relaxed">
            What this shows is participation. Three people logged on most days for a month, others logged for a few days, and two only once. Coverage is estimated from photos, so single readings are rough and the lines move around. Many entries have little or no written note. We chose to show every container, including the quiet ones, because that is how the group actually went.
          </p>
        </div>

        {/* Example 2: compost on the pond */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/5 bg-neutral-900/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-neutral-800/60 flex items-center justify-center border border-white/5">
              <Sprout className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-emerald-400 uppercase font-bold tracking-wider block">One farmer, one change</span>
              <h2 className="text-xl font-bold text-white">Aged compost on the azolla pond</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Step label="How things were" tone="amber">
              <p>The azolla in the pond looked brown and unhealthy.</p>
            </Step>
            <Step label="What was done" tone="teal">
              <p>About half a liter of old, aged compost was added to the pond.</p>
            </Step>
            <Step label="How it turned out" tone="emerald">
              <p>Four days later the azolla formed dense mats of bright fresh green, with plump, well-branched fronds and only small rusty-brown patches. New growth appeared.</p>
            </Step>
          </div>
          <p className="text-xs text-neutral-500 leading-relaxed mt-4">
            The record includes its own caution: the two photos were taken in different light, which exaggerates some of the color difference, and photos alone don&apos;t prove the cause. The azolla later browned again, which led to the next experience: placing compost at the bottom of the pond, as a visiting neighbor recommended.{" "}
            <Link href="/azolla-pond" className="text-teal-400 hover:underline">See the pond&apos;s full record.</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
