'use client';

import React, { useState } from 'react';
import { JerseyProduct } from '@/types';
import { JerseyViewer } from '@/components/jersey/JerseyViewer';
import { IconX, IconCheck } from '@tabler/icons-react';

interface JerseyCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  jersey: JerseyProduct;
  onAddCustomJersey: (jersey: JerseyProduct, size: string, name: string, number: string) => void;
}

const SIZES = ['S', 'M', 'L', 'XL', '2XL'];

export function JerseyCustomizerModal({
  isOpen,
  onClose,
  jersey,
  onAddCustomJersey,
}: JerseyCustomizerModalProps) {
  const [customName, setCustomName] = useState('ZIDANE');
  const [customNumber, setCustomNumber] = useState('10');
  const [selectedSize, setSelectedSize] = useState('L');
  const [isAdded, setIsAdded] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    onAddCustomJersey(jersey, selectedSize, customName || 'PLAYER', customNumber || '10');
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-zinc-950 border border-white/15 rounded-3xl shadow-2xl z-10 text-white p-6 sm:p-8 animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <span className="text-[11px] font-mono tracking-widest text-emerald-400 uppercase">
              STUDIO CUSTOMIZER // MATCHDAY SQUAD NUMBER
            </span>
            <h2 className="text-xl font-extrabold tracking-tight mt-0.5">
              Personalize {jersey.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* Customizer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-6">
          {/* Left: Live Back View Render */}
          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 flex flex-col items-center justify-center">
            <JerseyViewer
              jersey={jersey}
              viewAngle="back"
              customName={customName || 'NAME'}
              customNumber={customNumber || '10'}
              className="max-h-[380px]"
            />
            <div className="mt-3 text-center">
              <span className="text-[10px] font-mono text-zinc-400">
                Locker room typeface · Heat-sealed athletic flocking
              </span>
            </div>
          </div>

          {/* Right: Inputs & Size Controls */}
          <div className="space-y-6">
            {/* Name Input */}
            <div>
              <label className="block text-xs font-mono text-zinc-300 uppercase tracking-wider mb-2">
                Squad Name (Max 12 chars)
              </label>
              <input
                type="text"
                maxLength={12}
                value={customName}
                onChange={(e) => setCustomName(e.target.value.toUpperCase())}
                placeholder="YOUR NAME"
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-4 py-3 text-base font-bold tracking-widest uppercase focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all font-mono"
              />
            </div>

            {/* Number Input */}
            <div>
              <label className="block text-xs font-mono text-zinc-300 uppercase tracking-wider mb-2">
                Squad Number (1 - 99)
              </label>
              <input
                type="number"
                min={1}
                max={99}
                value={customNumber}
                onChange={(e) => setCustomNumber(e.target.value.slice(0, 2))}
                placeholder="10"
                className="w-full bg-zinc-900 border border-white/15 rounded-xl px-4 py-3 text-base font-bold tracking-widest focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all font-mono"
              />
            </div>

            {/* Quick Number Presets */}
            <div className="flex gap-2">
              {['7', '9', '10', '11', '14', '21'].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setCustomNumber(num)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                    customNumber === num
                      ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20'
                      : 'bg-white/5 hover:bg-white/10 text-zinc-300'
                  }`}
                >
                  #{num}
                </button>
              ))}
            </div>

            {/* Size Selector */}
            <div>
              <label className="block text-xs font-mono text-zinc-300 uppercase tracking-wider mb-2">
                Select Size
              </label>
              <div className="grid grid-cols-5 gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 rounded-xl text-xs font-mono font-bold transition-all border ${
                      selectedSize === size
                        ? 'bg-white text-black border-white shadow-lg'
                        : 'bg-white/5 hover:bg-white/10 text-zinc-300 border-white/10'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Confirmation CTA */}
            <div className="pt-2">
              <button
                onClick={handleSave}
                className="w-full btn-island-primary justify-center text-sm py-3.5"
              >
                {isAdded ? (
                  <span className="flex items-center gap-2 text-emerald-950 font-bold">
                    <IconCheck size={18} /> Custom Jersey Added to Bag
                  </span>
                ) : (
                  <span>
                    Claim Custom Kit — ${jersey.price}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
