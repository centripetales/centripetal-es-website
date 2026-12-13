"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowLeft, 
  Camera, 
  Search, 
  History,
  Zap,
  Globe,
  User,
  Users,
  Gift
} from "lucide-react";
import { getAssetPath } from "../../utils/assetPath";

export default function WhyFieldPhotos() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-neutral-100 pb-24">
      {/* Background Animated Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
        <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-emerald-500/15 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000" />
        <div className="absolute bottom-[10%] left-[10%] w-[700px] h-[700px] bg-teal-950/35 rounded-full mix-blend-screen filter blur-[150px] animate-blob animation-delay-4000" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-white/10 flex items-center justify-center bg-neutral-900 group-hover:border-teal-500/30 transition-all duration-300">
                <ArrowLeft className="w-5 h-5 text-neutral-400 group-hover:text-teal-400 transition-colors" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white group-hover:text-teal-400 transition-colors">
                Back to Dashboard
              </span>
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-teal-400 font-bold bg-teal-400/10 px-3 py-1.5 rounded-lg border border-teal-400/20">
              Farmer-Led Records
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-36 pb-12 px-6 max-w-4xl mx-auto text-left relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <Camera className="w-6 h-6 text-teal-400" />
          </div>
          <span className="text-sm font-mono text-teal-400 font-bold tracking-widest uppercase">
            Key Moments
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6 leading-tight">
          Photos of Your <span className="text-gradient">Key Moments</span>
        </h1>

        <p className="text-lg md:text-xl text-neutral-400 leading-relaxed mb-8">
          We help organic farmers in Capiz use AI to capture their key moments, learn from their experiments, and collaborate with neighbors.
        </p>
        <p className="text-base md:text-lg text-neutral-400 leading-relaxed mb-8">
          You decide what matters on your farm. A photo is the quickest way to keep a record of it, and it works twice: it lets <strong>you</strong> follow your own experiments over time, and it makes collaborating with <strong>your neighbors</strong>, from sharing tools to settling who paid whom, easy.
        </p>

        <div className="border-t border-white/10 my-8" />
      </section>

      {/* Individual + Collaborative */}
      <section className="px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10 mb-8">
        <div className="glass-card rounded-[2rem] p-8 border border-white/5 bg-neutral-900/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 filter blur-[40px] pointer-events-none" />
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-neutral-800/60 flex items-center justify-center border border-white/5">
              <User className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-teal-400 uppercase font-bold tracking-wider block">For the individual</span>
              <h2 className="text-xl font-bold text-white">Capture What Matters to You</h2>
            </div>
          </div>
          <p className="text-neutral-400 text-sm leading-relaxed mb-4">
            You decide what is worth recording: a new cover crop, a compost recipe, a different planting spacing, a sick animal. Memory fades and seasons are long, so a few quick photos at the start, after each action, and at each check-in become a timeline of your own experiments that you can scroll back through.
          </p>
          <ul className="text-xs text-neutral-300 leading-relaxed space-y-2">
            <li><span className="text-teal-400 font-mono font-bold">1 ·</span> Snap a photo when you start: the <strong>before</strong>.</li>
            <li><span className="text-teal-400 font-mono font-bold">2 ·</span> Snap another when you act: what you applied, and how.</li>
            <li><span className="text-teal-400 font-mono font-bold">3 ·</span> Return to the same spot over weeks and months: the <strong>after</strong>.</li>
            <li><span className="text-teal-400 font-mono font-bold">4 ·</span> Collaborate with AI: it reads the sequence with you, so you can see what worked, what didn&apos;t, and what you want to try next.</li>
          </ul>
        </div>

        <div className="glass-card rounded-[2rem] p-8 border border-white/5 bg-neutral-900/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/5 filter blur-[40px] pointer-events-none" />
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-neutral-800/60 flex items-center justify-center border border-white/5">
              <Users className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-emerald-400 uppercase font-bold tracking-wider block">For the community</span>
              <h2 className="text-xl font-bold text-white">Work Together Without the Hassle</h2>
            </div>
          </div>
          <p className="text-neutral-400 text-sm leading-relaxed mb-4">
            The same quick photos that serve you also make cooperation easy. Neighbors can learn from your documented experiments, borrow and lend tools, and keep a clear record of money owed or paid, all from a photo and a few words.
          </p>
          <ul className="text-xs text-neutral-300 leading-relaxed space-y-2 mb-4">
            <li><span className="text-emerald-400 font-mono font-bold">Learning ·</span> a neighbor sees what you tried and what happened, and skips your mistakes.</li>
            <li><span className="text-emerald-400 font-mono font-bold">Tool sharing ·</span> a photo of the tool, who has it, and its condition when it changed hands.</li>
            <li><span className="text-emerald-400 font-mono font-bold">Financial transactions ·</span> a photo of the receipt or the goods settles who paid what, with no ledger to keep.</li>
          </ul>
          <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-5 border-l-2 border-l-emerald-500">
            <h4 className="text-xs font-mono text-emerald-400 mb-2 uppercase font-bold tracking-wider flex items-center gap-2">
              <Gift className="w-3.5 h-3.5" /> Rewarded for Value Created
            </h4>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Sharing is a by-product of keeping your own records. Because the evidence is already captured, the value you create for your neighbors, through a lesson, a lent tool, or a fair transaction, can be recognized and rewarded without additional paperwork.
            </p>
          </div>
        </div>
      </section>

      {/* Core Explanation Cards Grid */}
      <section className="px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        
        {/* Card 1: Reading the field (With Image) */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/5 bg-neutral-900/10 flex flex-col justify-between overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 filter blur-[40px] pointer-events-none" />
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-neutral-800/60 flex items-center justify-center border border-white/5">
                <Search className="w-5 h-5 text-teal-400" />
              </div>
              <h2 className="text-xl font-bold text-white">Reading the Field</h2>
            </div>
            
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              While lab analysis is ideal, it is not always practical. A soil analysis might require a 3-hour drive and a 6-month wait for results. Alternatively, observing the color and growth characteristics of specific plants provides immediate feedback on NPK (Nitrogen, Phosphorus, Potassium) levels.
            </p>

            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 mb-4 bg-neutral-950 group">
              <Image 
                src={getAssetPath("/images/field_photo_before.jpg")} 
                alt="Plant showing the state of the field" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />
            </div>
          </div>
          
          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 mt-2">
            <span className="text-[11px] font-mono text-teal-400 block mb-1">What the Photo Shows</span>
            <p className="text-xs text-neutral-400 font-sans">
              Experimenting if we can get mani mani (nitrogen fixing) to replace cogon and operate as a nursery for future conversion and microbiome. The 2nd image captures the exact location and what the coconut looked like at the time of the intervention.
            </p>
          </div>
        </div>

        {/* Card 2: Before, Action, After (With Image) */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/5 bg-neutral-900/10 flex flex-col justify-between overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 filter blur-[40px] pointer-events-none" />
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-neutral-800/60 flex items-center justify-center border border-white/5">
                <History className="w-5 h-5 text-emerald-400" />
              </div>
              <h2 className="text-xl font-bold text-white">Your Experiments, in Sequence</h2>
            </div>
            
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              The true value of field photos is unlocked through sequence: <strong>Before, Action Taken, and After</strong>. Pairing these sequences with a control group provides high-confidence data, so you can tell whether an approach really worked on your farm and your neighbors can trust it too.
            </p>

            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 mb-4 bg-neutral-950 group">
              <Image 
                src={getAssetPath("/images/field_photo_after.jpg")} 
                alt="Action taken and results on a plant" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />
            </div>
          </div>
          
          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 mt-2">
            <span className="text-[11px] font-mono text-emerald-400 block mb-1">Intervention Tracking</span>
            <p className="text-xs text-neutral-400">
              Capturing the intervention—such as applying compost or soil amendments—gives you clear context when you look back and learn from it.
            </p>
          </div>
        </div>

        {/* Card 3: Quick to capture */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/5 bg-neutral-900/10 flex flex-col justify-between overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 filter blur-[40px] pointer-events-none" />
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-neutral-800/60 flex items-center justify-center border border-white/5">
                <Zap className="w-5 h-5 text-teal-400" />
              </div>
              <h2 className="text-xl font-bold text-white">Quick to Capture</h2>
            </div>
            
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Text descriptions often miss crucial items that end up being critical later. Reminding oneself how a planting was done using a photo is not only more compelling, but much quicker.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
              <span className="text-[11px] font-mono text-white block mb-1 uppercase font-bold tracking-wider">Note-Worthy Events</span>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                Take a photo whenever you see something unusual or noteworthy in the field.
              </p>
            </div>
            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
              <span className="text-[11px] font-mono text-teal-400 block mb-1 uppercase font-bold tracking-wider">Planned Collections</span>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                Or photograph the same spots on a schedule you choose, to watch how things change.
              </p>
            </div>
          </div>
        </div>
        
        {/* Card 4: Learning from each other */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/5 bg-neutral-900/10 flex flex-col justify-between overflow-hidden relative">
          <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/5 filter blur-[40px] pointer-events-none" />
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-neutral-800/60 flex items-center justify-center border border-white/5">
                <Globe className="w-5 h-5 text-emerald-400" />
              </div>
              <h2 className="text-xl font-bold text-white">Learning From Each Other</h2>
            </div>
            
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              When your neighbors in Capiz see what you tried and what happened, they can skip your mistakes and build on your successes. A photograph with its context is a record anyone can follow.
            </p>
          </div>
          
          <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-5 border-l-2 border-l-emerald-500 mt-2">
            <h4 className="text-xs font-mono text-emerald-400 mb-2 uppercase font-bold tracking-wider">Collaborative Confidence</h4>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Continuous visual records build trust between farmers, and make it clear whose experiments helped others learn.
            </p>
          </div>
        </div>

      </section>
    </main>
  );
}
