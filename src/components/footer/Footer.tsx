import React from 'react';

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-zinc-950/90 text-zinc-400 py-16 px-4 sm:px-6 z-10 text-xs">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand & Manifesto Column */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-extrabold text-xs">
              10
            </div>
            <span className="font-extrabold text-base text-white tracking-widest">
              CURVA // SANCTUARY
            </span>
          </div>
          <p className="text-zinc-400 max-w-sm leading-relaxed">
            Crafting the emotional weight of football. Heavyweight 260 GSM Jacquard jerseys built
            for matchday reverence, engineered in Portugal &amp; Turkey.
          </p>
          <div className="font-mono text-[11px] text-zinc-400 pt-2">
            <div>PITCH DIMENSIONS: 105M × 68M (FIFA PRO)</div>
            <div>COORDINATES: 51.5560° N, 0.1084° W</div>
          </div>
        </div>

        {/* Links Column 1: Capsule */}
        <div className="md:col-span-2 space-y-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-white font-bold block">
            Capsule 001
          </span>
          <ul className="space-y-2 text-zinc-400">
            <li><a href="#capsule" className="hover:text-white transition-colors">N°10 Nocturne Home</a></li>
            <li><a href="#capsule" className="hover:text-white transition-colors">Curva Sanctuary Away</a></li>
            <li><a href="#capsule" className="hover:text-white transition-colors">Valiant Aura Third</a></li>
            <li><a href="#capsule" className="hover:text-white transition-colors">Ignition Curva Sud Warmup</a></li>
          </ul>
        </div>

        {/* Links Column 2: Craft & Care */}
        <div className="md:col-span-2 space-y-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-white font-bold block">
            Craft &amp; Care
          </span>
          <ul className="space-y-2 text-zinc-400">
            <li><a href="#anatomy" className="hover:text-white transition-colors">260 GSM Matrix</a></li>
            <li><a href="#anatomy" className="hover:text-white transition-colors">Silicone Crest Protocol</a></li>
            <li><a href="#anatomy" className="hover:text-white transition-colors">Washing &amp; Preservation</a></li>
            <li><a href="#anatomy" className="hover:text-white transition-colors">Sustainability Index</a></li>
          </ul>
        </div>

        {/* Links Column 3: The Club */}
        <div className="md:col-span-3 space-y-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-white font-bold block">
            Sacred Rituals
          </span>
          <p className="text-zinc-400 text-[11px] leading-relaxed">
            Every match is a memory recorded in thread. Prototype interaction architecture powered by
            CSS Scroll-Driven Animations.
          </p>
          <div className="pt-2 font-mono text-[10px] text-emerald-400">
            ● SYSTEM STATUS: 60FPS COMPOSITOR ACTIVE
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-400 text-[11px] font-mono">
        <div>&copy; {new Date().getFullYear()} CURVA // SANCTUARY ATHLETICS. ALL RIGHTS RESERVED.</div>
        <div className="flex gap-6">
          <span className="hover:text-zinc-300 cursor-pointer">PRIVACY REGISTER</span>
          <span className="hover:text-zinc-300 cursor-pointer">TERMS OF THE PITCH</span>
          <span className="hover:text-zinc-300 cursor-pointer">COOKIE SPECS</span>
        </div>
      </div>
    </footer>
  );
}
