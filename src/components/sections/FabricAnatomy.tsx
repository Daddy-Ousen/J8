'use client';

import React, { useState } from 'react';
import {
  IconMicroscope,
  IconShieldLock,
  IconFeather,
  IconBookmarkFilled,
  IconCheck,
} from '@tabler/icons-react';

const ANATOMY_SPECS = [
  {
    id: 'jacquard',
    title: '260 GSM Jacquard Matrix',
    subtitle: 'Zoned Capillary Ventilation',
    icon: IconMicroscope,
    highlight: '260 GSM High-Density',
    description:
      'Engineered in Bursa, Turkey on 32-gauge electronic jacquard looms. The weave alternates between dense compressive yarns and micro-perforated airflow channels that actively pull sweat away from the torso under match intensity.',
    points: [
      'Micro-honeycomb moisture displacement',
      'Anti-cling interior face yarn',
      'Zero synthetic odor retention coating',
    ],
  },
  {
    id: 'crest',
    title: 'Liquid Silicone Crest',
    subtitle: 'High-Frequency Hydraulic Seal',
    icon: IconShieldLock,
    highlight: '180°C Thermal Bond',
    description:
      'Traditional embroidered badges fray and scratch the chest. Our crest is precision-molded from liquid silicone polymer and bonded under 180°C hydraulic pressure. It bends with the body and endures 200+ match wash cycles without degradation.',
    points: [
      'Zero friction on the cardiac wall',
      '3D prismatic light refraction',
      'Indestructible flex endurance',
    ],
  },
  {
    id: 'raglan',
    title: 'Anatomical Raglan Curvature',
    subtitle: 'Full-Torso Kinetic Freedom',
    icon: IconFeather,
    highlight: '180° Torso Arc',
    description:
      'We discarded the standard T-shirt seam. The raglan sleeve curves from the collarbone around the shoulder blade, eliminating shoulder tension when raising arms to celebrate or brace during physical duels.',
    points: [
      'Seamless friction-free yoke',
      'Engineered dropped tail hem',
      'Dynamic stretch rib collar insert',
    ],
  },
  {
    id: 'ribbon',
    title: 'The Sacred Inner Ribbon',
    subtitle: 'Spine-Locked Devotion',
    icon: IconBookmarkFilled,
    highlight: 'Inscribed Jacquard Tape',
    description:
      'Sewn directly along the inside back neck tape. Inscribed with "TILL THE FINAL WHISTLE" in high-contrast woven damask. A private reminder against the neck before walking onto the pitch.',
    points: [
      'Soft brushed damask weave',
      'Reinforced neck shape stabilizer',
      'Individual batch edition code',
    ],
  },
];

export function FabricAnatomy() {
  const [activeSpec, setActiveSpec] = useState(0);

  return (
    <section
      id="anatomy"
      className="relative py-28 sm:py-36 px-4 sm:px-6 max-w-7xl mx-auto z-10"
    >
      {/* Penalty Spot Coordinate Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono tracking-widest uppercase mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>THE PENALTY SPOT // SACRED CRAFT</span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
          ENGINEERED FOR ADRENALINE
        </h2>
        <p className="mt-3 text-base text-zinc-400">
          Four distinct innovations separating a collector&apos;s jersey from fast-fashion merchandise.
        </p>
      </div>

      {/* Anatomy Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Spec Selector Buttons */}
        <div className="lg:col-span-5 space-y-3">
          {ANATOMY_SPECS.map((spec, idx) => {
            const Icon = spec.icon;
            const isSelected = activeSpec === idx;
            return (
              <button
                key={spec.id}
                onClick={() => setActiveSpec(idx)}
                className={`w-full text-left p-5 rounded-2xl transition-all duration-300 flex items-start gap-4 border ${
                  isSelected
                    ? 'bg-white/10 border-amber-400/50 shadow-xl shadow-amber-400/5'
                    : 'bg-zinc-900/50 hover:bg-zinc-900 border-white/5 text-zinc-400'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    isSelected
                      ? 'bg-amber-400 text-zinc-950 shadow-md shadow-amber-400/30'
                      : 'bg-white/5 text-zinc-400'
                  }`}
                >
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">
                      SPEC 0{idx + 1}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400">
                      {spec.highlight}
                    </span>
                  </div>
                  <h3
                    className={`text-base font-bold tracking-tight mt-0.5 ${
                      isSelected ? 'text-white' : 'text-zinc-300'
                    }`}
                  >
                    {spec.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 line-clamp-1">{spec.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Detailed Double-Bezel Spec Card */}
        <div className="lg:col-span-7 bezel-shell">
          <div className="bezel-core p-6 sm:p-10 md:p-12 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs font-mono text-amber-400 tracking-widest uppercase">
                {ANATOMY_SPECS[activeSpec].highlight}
              </span>
              <span className="text-xs font-mono text-zinc-400">
                PROTOTYPE SPECIFICATION // ISO-9001
              </span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {ANATOMY_SPECS[activeSpec].title}
              </h3>
              <p className="text-sm font-mono text-emerald-400 mt-1">
                {ANATOMY_SPECS[activeSpec].subtitle}
              </p>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {ANATOMY_SPECS[activeSpec].description}
            </p>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 block">
                LABORATORY BENCHMARKS:
              </span>
              {ANATOMY_SPECS[activeSpec].points.map((pt, i) => (
                <div key={i} className="flex items-center gap-3 text-xs sm:text-sm text-zinc-200">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <IconCheck size={12} />
                  </div>
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
