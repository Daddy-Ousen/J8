'use client';

import React, { useState } from 'react';
import { IconArrowUpRight, IconCheck, IconMail, IconSparkles } from '@tabler/icons-react';

export function GoalLineCta() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section
      id="tunnel"
      className="relative py-28 sm:py-36 px-4 sm:px-6 max-w-5xl mx-auto text-center z-10"
    >
      {/* Goal Line Coordinate Indicator */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-mono tracking-widest uppercase mb-6 backdrop-blur-md">
        <IconSparkles size={14} />
        <span>THE GOAL LINE // FINAL WHISTLE ZONE</span>
      </div>

      {/* Main Headline */}
      <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter uppercase text-white max-w-3xl mx-auto leading-[1.08]">
        ENTER THE TUNNEL.{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-500">
          CLAIM YOUR NUMBER.
        </span>
      </h2>

      <p className="mt-6 text-base sm:text-lg text-zinc-300 max-w-xl mx-auto leading-relaxed">
        Capsule 001 is produced in a single batch of 500 units per colorway. Secure your allocation
        number before the kickoff closes.
      </p>

      {/* Interactive VIP Tunnel Form */}
      <div className="mt-10 max-w-md mx-auto">
        {submitted ? (
          <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-center animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
              <IconCheck size={24} />
            </div>
            <h3 className="text-base font-bold text-white">TUNNEL PASS CONFIRMED</h3>
            <p className="text-xs text-zinc-300 mt-1">
              Check your inbox for priority batch access and private squad customization link.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <IconMail size={18} />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-10 pr-4 py-3 rounded-full bg-zinc-900/90 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 font-sans"
              />
            </div>

            <button type="submit" className="btn-island-primary group justify-center">
              <span>Reserve Pass</span>
              <div className="btn-icon-bubble">
                <IconArrowUpRight size={16} />
              </div>
            </button>
          </form>
        )}
      </div>

      {/* Goal Line Pitch Net Visual Footer Accent */}
      <div className="mt-16 flex items-center justify-center gap-6 text-xs font-mono text-zinc-400">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          500 / 500 SERIALIZED
        </span>
        <span>·</span>
        <span>FREE GLOBAL RETURNS</span>
        <span>·</span>
        <span>LIFETIME WEAVE GUARANTEE</span>
      </div>
    </section>
  );
}
