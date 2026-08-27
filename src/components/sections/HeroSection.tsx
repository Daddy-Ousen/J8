import React from 'react';
import { IconArrowUpRight, IconShieldCheck, IconSparkles } from '@tabler/icons-react';

export function HeroSection() {
  return (
    <section
      id="pitch"
      className="relative min-h-[100dvh] flex flex-col justify-center items-center px-4 sm:px-6 pt-28 pb-16 text-center max-w-5xl mx-auto z-10"
    >
      {/* Center Circle Coordinate Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono tracking-widest uppercase mb-6 backdrop-blur-md animate-fade-in">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
        <span>THE CENTER CIRCLE // DROP 001 LIVE</span>
      </div>

      {/* Main Headline (Max 2 lines, massive display scale) */}
      <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[1.05] text-white uppercase max-w-4xl">
        WE DON&apos;T WEAR COLORS.{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
          WE WEAR BELIEF.
        </span>
      </h1>

      {/* Subtext (Max 20 words, sharp emotional impact) */}
      <p className="mt-6 text-base sm:text-lg text-zinc-300 max-w-xl font-normal leading-relaxed">
        The heavy 260 GSM Jacquard thread against your collarbones before the whistle. Built for the
        faithful, not the casuals.
      </p>

      {/* Button-in-Button Primary and Ghost Secondary CTAs */}
      <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
        <a href="#capsule" className="btn-island-primary group">
          <span>Explore Capsule 01</span>
          <div className="btn-icon-bubble">
            <IconArrowUpRight size={16} />
          </div>
        </a>

        <a href="#story" className="btn-island-secondary">
          <IconSparkles size={16} className="text-amber-400" />
          <span>The Feeling of Putting One On</span>
        </a>
      </div>

      {/* Hero Trust Micro-Indicators (Below the fold/CTA) */}
      <div className="mt-16 sm:mt-24 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 text-left w-full max-w-3xl pt-8 border-t border-white/10 text-xs font-mono text-zinc-400">
        <div className="flex items-center gap-2.5">
          <IconShieldCheck size={18} className="text-emerald-400 shrink-0" />
          <div>
            <div className="text-white font-bold font-sans text-xs sm:text-sm">260 GSM MATRIX</div>
            <div className="text-[10px] text-zinc-400">Dense Jacquard Double-Knit</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="w-4 h-4 rounded-full bg-amber-400/20 border border-amber-400/60 flex items-center justify-center text-amber-400 text-[10px] font-bold shrink-0">
            N°
          </div>
          <div>
            <div className="text-white font-bold font-sans text-xs sm:text-sm">1 OF 500 UNITS</div>
            <div className="text-[10px] text-zinc-400">Laser-Numbered Hem Patch</div>
          </div>
        </div>

        <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5">
          <div className="w-4 h-4 rounded-full bg-emerald-400/20 border border-emerald-400/60 flex items-center justify-center text-emerald-400 text-[9px] font-bold shrink-0">
            90&apos;
          </div>
          <div>
            <div className="text-white font-bold font-sans text-xs sm:text-sm">PITCH TESTED</div>
            <div className="text-[10px] text-zinc-400">Anatomical Raglan Curvature</div>
          </div>
        </div>
      </div>
    </section>
  );
}
