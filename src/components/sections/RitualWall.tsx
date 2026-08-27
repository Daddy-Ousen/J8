import React from 'react';
import { IconQuote, IconTicket } from '@tabler/icons-react';

const TESTIMONIALS = [
  {
    quote:
      'The moment you pull on a 260 GSM knit, the weight changes how you stand. It’s not synthetic plastic. It feels like armor before going to war with 11 friends.',
    author: 'MARCUS V.',
    role: 'Sunday League Captain · North London',
    match: 'Matchday #14 · 03:00 PM',
    seat: 'BLOCK 104 · ROW 12',
  },
  {
    quote:
      'I have 80 jerseys in my archive dating back to 1982. The CURVA Nocturne is the first modern shirt that has that heavy 90s Italian cotton feel without suffocating you under lights.',
    author: 'ELENA R.',
    role: 'Kit Archivist & Curator · Milan',
    match: 'Curva Sud · Derbi Night',
    seat: 'SECTOR 2 · CURVA',
  },
  {
    quote:
      'Photographing players in the tunnel: you see them touch the inner collar inscription right before the whistle. That split-second ritual is what football is really about.',
    author: 'TARIQ H.',
    role: 'Pitchside Photographer · Istanbul',
    match: 'Derby of the Continents',
    seat: 'PRESS PITCHSIDE 08',
  },
];

export function RitualWall() {
  return (
    <section
      id="stand"
      className="relative py-28 sm:py-36 px-4 sm:px-6 max-w-7xl mx-auto z-10"
    >
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
          VOICES FROM THE STANDS
        </h2>
        <p className="mt-3 text-base text-zinc-400">
          Unfiltered dispatches from the terraces, the tunnels, and the Sunday mud.
        </p>
      </div>

      {/* 3 Ticket Stub Editorial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, idx) => (
          <div
            key={idx}
            className="rounded-3xl bg-zinc-950/85 border border-white/10 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden backdrop-blur-md shadow-2xl group hover:border-amber-400/40 transition-all duration-300"
          >
            {/* Background Ticket Watermark */}
            <div className="absolute top-4 right-4 text-white/5 group-hover:text-amber-400/10 transition-colors">
              <IconTicket size={64} />
            </div>

            {/* Top Quote Mark */}
            <div className="relative z-10">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4">
                <IconQuote size={16} />
              </div>
              <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-medium">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>

            {/* Bottom Ticket Stub Metadata */}
            <div className="relative z-10 pt-6 mt-6 border-t border-dashed border-white/15 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-white tracking-wide">{t.author}</span>
                <span className="text-[10px] font-mono text-emerald-400">{t.seat}</span>
              </div>
              <p className="text-xs text-zinc-400">{t.role}</p>
              <div className="text-[10px] font-mono text-zinc-400 pt-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>{t.match}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
