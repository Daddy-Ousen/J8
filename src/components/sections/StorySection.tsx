'use client';

import React, { useState } from 'react';
import { IconFlame, IconClock, IconEar, IconHeartHandshake } from '@tabler/icons-react';

const MOMENTS = [
  {
    id: '01',
    time: '07:45 AM',
    title: 'The Matchday Sunrise',
    quote:
      'Pulling the fabric over your head before the world wakes up. It’s cool against your skin for three seconds, then takes your body heat. You aren’t just getting dressed—you’re arming yourself.',
    tag: 'THE RITUAL',
    stat: '260g',
    statLabel: 'Armor Weight',
  },
  {
    id: '02',
    time: '02:30 PM',
    title: 'The Turnstile & Concourses',
    quote:
      'Walking up the damp concrete steps. The hum of 40,000 supporters bleeding through the corrugated steel. When you look around, nobody asks your name—the colors say everything.',
    tag: 'THE TRIBAL TIE',
    stat: '40,000',
    statLabel: 'Heartbeats',
  },
  {
    id: '03',
    time: '02:58 PM',
    title: 'The Tunnel Reverence',
    quote:
      'Lining up in the fluorescent tunnel. Your fingers brush the inner collar ribbon where "TILL THE FINAL WHISTLE" is stitched. The doubt vanishes. The belief takes over.',
    tag: 'THE PLEDGE',
    stat: '90+5',
    statLabel: 'Minutes of Devotion',
  },
];

export function StorySection() {
  const [activeMoment, setActiveMoment] = useState(0);

  return (
    <section
      id="story"
      className="relative py-28 sm:py-36 px-4 sm:px-6 max-w-6xl mx-auto z-10"
    >
      {/* Tactical Midfield Channel Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
          THE WEIGHT OF THE THREAD
        </h2>
        <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
          A jersey isn&apos;t merchandise. It&apos;s the skin you choose when you need to believe in something
          larger than yourself.
        </p>
      </div>

      {/* Double-Bezel Master Editorial Interactive Feature */}
      <div className="bezel-shell max-w-5xl mx-auto">
        <div className="bezel-core p-6 sm:p-10 md:p-12">
          {/* Top Progress Tab Track */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 border-b border-white/10 pb-6 mb-8">
            {MOMENTS.map((moment, idx) => (
              <button
                key={moment.id}
                onClick={() => setActiveMoment(idx)}
                className={`text-left p-3 sm:p-4 rounded-xl transition-all duration-300 ${
                  activeMoment === idx
                    ? 'bg-white/10 border border-white/20 shadow-inner'
                    : 'bg-transparent hover:bg-white/5 border border-transparent text-zinc-500'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase">
                    {moment.time}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">#{moment.id}</span>
                </div>
                <div
                  className={`mt-1 font-bold text-xs sm:text-sm truncate ${
                    activeMoment === idx ? 'text-white' : 'text-zinc-400'
                  }`}
                >
                  {moment.title}
                </div>
              </button>
            ))}
          </div>

          {/* Active Moment Narrative Display */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Narrative Quote Block */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-mono uppercase tracking-widest">
                <IconFlame size={14} />
                <span>{MOMENTS[activeMoment].tag}</span>
              </div>

              <blockquote className="text-xl sm:text-2xl md:text-3xl font-semibold text-white tracking-tight leading-snug">
                &ldquo;{MOMENTS[activeMoment].quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3 pt-2 text-xs font-mono text-zinc-400">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>ARCHIVED SUPPORTER MEMORY // SANCTUM ARCHIVE</span>
              </div>
            </div>

            {/* Right Metric Monolith Card */}
            <div className="lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-zinc-900/80 border border-white/10 flex flex-col justify-between h-full space-y-6 shadow-xl">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                  {MOMENTS[activeMoment].statLabel}
                </span>
                <div className="text-4xl sm:text-5xl font-extrabold text-amber-400 font-mono mt-1">
                  {MOMENTS[activeMoment].stat}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10 text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <IconClock size={14} className="text-emerald-400" />
                  <span>Time locked: {MOMENTS[activeMoment].time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconEar size={14} className="text-amber-400" />
                  <span>Sound profile: Reverberant Stadium</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconHeartHandshake size={14} className="text-emerald-400" />
                  <span>Emotion: Pure Collective Hope</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
