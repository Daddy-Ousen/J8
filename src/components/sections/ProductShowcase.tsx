'use client';

import React, { useState } from 'react';
import { JerseyProduct, ViewAngle } from '@/types';
import { JERSEYS } from '@/data/jerseys';
import { JerseyViewer } from '@/components/jersey/JerseyViewer';
import {
  IconEye,
  IconSparkles,
  IconCheck,
  IconShield,
  IconGridDots,
  IconScissors,
} from '@tabler/icons-react';

interface ProductShowcaseProps {
  onAddToCart: (jersey: JerseyProduct, size: string) => void;
  onOpenCustomizer: (jersey: JerseyProduct) => void;
}

const SIZES = ['S', 'M', 'L', 'XL', '2XL'];

export function ProductShowcase({ onAddToCart, onOpenCustomizer }: ProductShowcaseProps) {
  const [selectedJersey, setSelectedJersey] = useState<JerseyProduct>(JERSEYS[0]);
  const [activeAngle, setActiveAngle] = useState<ViewAngle>('front');
  const [selectedSize, setSelectedSize] = useState<string>('L');
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(selectedJersey, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1200);
  };

  const angleOptions: { id: ViewAngle; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
    { id: 'front', label: 'Match Front', icon: IconEye },
    { id: 'crest', label: 'Silicone Crest', icon: IconShield },
    { id: 'weave', label: 'Jacquard Weave', icon: IconGridDots },
    { id: 'back', label: 'Squad Back', icon: IconScissors },
  ];

  return (
    <section
      id="capsule"
      className="relative py-28 sm:py-36 px-4 sm:px-6 max-w-7xl mx-auto z-10"
    >
      {/* 18-Yard Penalty Box Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono tracking-widest uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>THE PENALTY BOX // 18-YARD ZONE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
            CAPSULE 001 EDITIONS
          </h2>
          <p className="mt-2 text-base text-zinc-400 max-w-lg">
            Strictly limited to 500 individually serialized units per edition. Never reprinted.
          </p>
        </div>

        {/* Capsule Switcher Pills */}
        <div className="flex flex-wrap gap-2">
          {JERSEYS.map((j) => (
            <button
              key={j.id}
              onClick={() => {
                setSelectedJersey(j);
                setActiveAngle('front');
              }}
              className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all duration-300 ${
                selectedJersey.id === j.id
                  ? 'bg-amber-400 text-zinc-950 shadow-lg shadow-amber-400/20'
                  : 'bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10'
              }`}
            >
              {j.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Stage: Double-Bezel Hardware Frame */}
      <div className="bezel-shell">
        <div className="bezel-core p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Jersey Interactive Stage & View Angle Toolbar */}
            <div className="lg:col-span-7 flex flex-col items-center">
              {/* Dynamic Jersey Canvas */}
              <div className="w-full flex items-center justify-center py-4 sm:py-8">
                <JerseyViewer
                  jersey={selectedJersey}
                  viewAngle={activeAngle}
                  customName="VALIANT"
                  customNumber="10"
                />
              </div>

              {/* View Angle Pill Selectors */}
              <div className="flex flex-wrap justify-center gap-2 mt-4 p-1.5 rounded-full bg-zinc-900/90 border border-white/10 backdrop-blur-md">
                {angleOptions.map((opt) => {
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => setActiveAngle(opt.id)}
                      className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                        activeAngle === opt.id
                          ? 'bg-white text-zinc-950 font-bold shadow-md'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Icon size={14} />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Product Specs, Size Controls & Reservation */}
            <div className="lg:col-span-5 space-y-6">
              {/* Edition Header */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-400 tracking-wider">
                    {selectedJersey.edition}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">
                    Serial: {selectedJersey.editionNumber}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
                  {selectedJersey.name}
                </h3>
                <p className="text-xs text-zinc-400 mt-1">{selectedJersey.subtitle}</p>
                <div className="text-3xl font-mono font-extrabold text-amber-400 mt-3">
                  ${selectedJersey.price}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-300 leading-relaxed border-t border-white/10 pt-4">
                {selectedJersey.description}
              </p>

              {/* Technical Spec Matrix */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono p-3 rounded-xl bg-black/40 border border-white/5 text-zinc-300">
                <div>
                  <span className="text-zinc-500 text-[10px] block">WEIGHT MATRIX</span>
                  <span className="font-semibold text-white">
                    {selectedJersey.fabricSpecs.weight}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-500 text-[10px] block">WEAVE STRUCTURE</span>
                  <span className="font-semibold text-white">
                    {selectedJersey.fabricSpecs.weave}
                  </span>
                </div>
                <div className="mt-2">
                  <span className="text-zinc-500 text-[10px] block">PROVENANCE</span>
                  <span className="font-semibold text-white">
                    {selectedJersey.fabricSpecs.origin}
                  </span>
                </div>
                <div className="mt-2">
                  <span className="text-zinc-500 text-[10px] block">COMPOSITION</span>
                  <span className="font-semibold text-white">
                    {selectedJersey.fabricSpecs.composition.split(',')[0]}
                  </span>
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <div className="flex justify-between items-center text-xs font-mono text-zinc-400 mb-2">
                  <span>SELECT ATHLETIC FIT</span>
                  <span className="text-emerald-400">Standard Matchday Cut</span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-2.5 rounded-xl text-xs font-mono font-bold transition-all border ${
                        selectedSize === size
                          ? 'bg-white text-zinc-950 border-white shadow-lg'
                          : 'bg-white/5 hover:bg-white/10 text-zinc-300 border-white/10'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  className="w-full btn-island-primary justify-center text-sm py-3.5"
                >
                  {isAdded ? (
                    <span className="flex items-center gap-2 text-emerald-950 font-bold">
                      <IconCheck size={18} /> Allocated to Kit Bag
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Claim {selectedJersey.name} — ${selectedJersey.price}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => onOpenCustomizer(selectedJersey)}
                  className="w-full btn-island-secondary justify-center text-xs py-3"
                >
                  <IconSparkles size={15} className="text-amber-400" />
                  <span>Personalize Name &amp; Squad Number</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
