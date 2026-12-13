"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ScrollText, MapPin, Calculator, Wrench } from "lucide-react";

function NumberField({
  label,
  value,
  onChange,
  prefix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
}) {
  return (
    <label className="flex flex-col gap-1 text-[11px] font-mono text-neutral-400 uppercase tracking-wider">
      {label}
      <div className="flex items-center gap-2 bg-neutral-950 border border-white/10 rounded-lg px-3 py-2 focus-within:border-emerald-500/40">
        {prefix && <span className="text-neutral-500">{prefix}</span>}
        <input
          type="number"
          min={0}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(Math.max(0, parseFloat(e.target.value) || 0))}
          className="w-full bg-transparent text-white text-sm font-sans normal-case tracking-normal outline-none"
        />
      </div>
    </label>
  );
}

export default function WhatIsAPolicy() {
  // Illustrative numbers only, so a visitor can see how the formula behaves.
  const [replacement, setReplacement] = useState(5000);
  const [useDays, setUseDays] = useState(200);
  const [days, setDays] = useState(2);
  const [maintHours, setMaintHours] = useState(0.5);
  const [maintCost, setMaintCost] = useState(0);
  const [risk, setRisk] = useState(1.5);

  const wear = (replacement / Math.max(useDays, 1)) * days;
  const fee = 10 + maintHours * 100 + maintCost;
  const price = (wear + fee) * risk;
  const peso = (n: number) => `₱${n.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-neutral-100 pb-24">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
        <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-emerald-500/15 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000" />
      </div>

      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/10 flex items-center justify-center bg-neutral-900 group-hover:border-teal-500/30 transition-all duration-300">
              <ArrowLeft className="w-5 h-5 text-neutral-400 group-hover:text-teal-400 transition-colors" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white group-hover:text-teal-400 transition-colors">
              Back to Dashboard
            </span>
          </Link>
          <span className="hidden md:inline text-xs font-mono uppercase tracking-wider text-teal-400 font-bold bg-teal-400/10 px-3 py-1.5 rounded-lg border border-teal-400/20">
            Policies
          </span>
        </div>
      </nav>

      <section className="pt-36 pb-12 px-6 max-w-4xl mx-auto relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <ScrollText className="w-6 h-6 text-teal-400" />
          </div>
          <span className="text-sm font-mono text-teal-400 font-bold tracking-widest uppercase">Policies</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6 leading-tight">
          A suggested action for a particular <span className="text-gradient">state</span>
        </h1>
        <p className="text-lg md:text-xl text-neutral-400 leading-relaxed">
          A policy is a suggested action for a particular state. Their intent is to reduce friction in acting, since details are easily forgotten. Relevant policies are available to the person deciding on the action to take.
        </p>
      </section>

      <section className="px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {/* Policy 1: Renting out a tool */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/5 bg-neutral-900/10 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-neutral-800/60 flex items-center justify-center border border-white/5">
              <Calculator className="w-5 h-5 text-emerald-400" />
            </div>
            <h2 className="text-xl font-bold text-white">Renting out a tool</h2>
          </div>

          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
            <span className="text-[11px] font-mono text-teal-400 uppercase font-bold tracking-wider flex items-center gap-1.5 mb-1">
              <MapPin className="w-3 h-3" /> Situation
            </span>
            <p className="text-sm text-neutral-300">Someone asks to borrow a tool we rent out.</p>
          </div>

          <div>
            <span className="text-[11px] font-mono text-emerald-400 uppercase font-bold tracking-wider block mb-1">Recommended action</span>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Charge <strong>(replacement ÷ use-days × days + transaction fee) × 1.5</strong>, where the transaction fee is ₱10 plus any maintenance time at ₱100/hour plus maintenance costs. Both sides gain. When it comes back, record a photo and the amount so we can measure the impact. This is the suggested formula for anyone.
            </p>
          </div>

          <div>
            <span className="text-[11px] font-mono text-neutral-400 uppercase font-bold tracking-wider block mb-1">Why</span>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Charging only the wear would earn nothing on the tool and leave our time unpaid, which is negative-sum for us. The person lending the tool takes on risk, and the 1.5 corresponds to that risk. If a borrower returns tools in good condition, the risk drops and the 1.5 can come down.
            </p>
          </div>

          {/* Calculator */}
          <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-5 border-l-2 border-l-emerald-500">
            <h4 className="text-xs font-mono text-emerald-400 mb-1 uppercase font-bold tracking-wider">Try the formula</h4>
            <p className="text-[11px] text-neutral-500 mb-4">Example numbers are made up. Change them to see how the price moves.</p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <NumberField label="Replacement cost" value={replacement} onChange={setReplacement} prefix="₱" />
              <NumberField label="Expected use-days" value={useDays} onChange={setUseDays} />
              <NumberField label="Days borrowed" value={days} onChange={setDays} />
              <NumberField label="Maintenance hours" value={maintHours} onChange={setMaintHours} />
              <NumberField label="Maintenance costs" value={maintCost} onChange={setMaintCost} prefix="₱" />
              <NumberField label="Risk multiplier" value={risk} onChange={setRisk} />
            </div>
            <dl className="text-xs text-neutral-300 space-y-1.5 font-mono">
              <div className="flex justify-between"><dt className="text-neutral-500">Wear ({days} d)</dt><dd>{peso(wear)}</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-500">Transaction fee</dt><dd>{peso(fee)}</dd></div>
              <div className="flex justify-between border-t border-white/10 pt-1.5 text-sm text-white font-bold">
                <dt>Suggested price</dt><dd className="text-emerald-400">{peso(price)}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Policy 2: Jackhammer */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/5 bg-neutral-900/10 flex flex-col gap-5 self-start">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-neutral-800/60 flex items-center justify-center border border-white/5">
              <Wrench className="w-5 h-5 text-teal-400" />
            </div>
            <h2 className="text-xl font-bold text-white">Renting out the jackhammer</h2>
          </div>

          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
            <span className="text-[11px] font-mono text-teal-400 uppercase font-bold tracking-wider flex items-center gap-1.5 mb-1">
              <MapPin className="w-3 h-3" /> Situation
            </span>
            <p className="text-sm text-neutral-300">Someone borrows the jackhammer.</p>
          </div>

          <div>
            <span className="text-[11px] font-mono text-emerald-400 uppercase font-bold tracking-wider block mb-1">Recommended action</span>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Take an observation and attach a picture of the gear oil and cable before it goes out, and again when it comes back, so we can detect any changes.
            </p>
          </div>

          <figure className="rounded-xl overflow-hidden border border-white/10 bg-neutral-950">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://cwf-dev-assets.s3.us-west-2.amazonaws.com/organizations/00000000-0000-0000-0000-000000000001/images/uploads/9mcfx4t-7ba70591-aace-44f2-b8d9-a094012947be-1_all_72234.jpg"
              alt="Close-up of the jackhammer's gear oil window showing the oil level"
              loading="lazy"
              className="w-full max-h-[420px] object-cover"
            />
            <figcaption className="text-[11px] text-neutral-400 px-4 py-3 border-t border-white/5">
              Before jackhammering the oil level was verified.
            </figcaption>
          </figure>

          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
            <span className="text-[11px] font-mono text-neutral-400 uppercase font-bold tracking-wider block mb-1">Attached to a specific tool</span>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Some policies are general, like the rental formula, preventative maintenance, or safety. Others attach to one tool. This one comes from a note made while using the jackhammer: good for breaking up rock and concrete, but check the gear oil first.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
