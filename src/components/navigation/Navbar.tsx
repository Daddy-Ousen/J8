'use client';

import React, { useState } from 'react';
import { IconVolume, IconVolumeOff, IconShoppingBag, IconMenu2, IconX } from '@tabler/icons-react';
import { stadiumAudio } from '@/utils/audioSynth';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleToggleAudio = () => {
    const active = stadiumAudio.toggle();
    setIsAudioActive(active);
    if (active) {
      stadiumAudio.playWhistle();
    }
  };

  const navLinks = [
    { label: 'The Pitch', href: '#pitch' },
    { label: 'The Weight', href: '#story' },
    { label: 'Capsule 01', href: '#capsule' },
    { label: 'Anatomy', href: '#anatomy' },
    { label: 'The Stand', href: '#stand' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 py-3 sm:py-5 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Floating Glass Island */}
        <nav
          className="pointer-events-auto w-full flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-zinc-950/80 backdrop-blur-xl border border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-all duration-300"
          aria-label="Main Navigation"
        >
          {/* Brand Mark */}
          <a
            href="#pitch"
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
              <span className="font-extrabold text-xs tracking-tighter">10</span>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-sm tracking-wider text-white flex items-center gap-1.5">
                CURVA <span className="text-zinc-500 font-normal">/</span> 
                <span className="text-amber-400 font-mono text-xs">N°10</span>
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6 text-xs font-medium text-zinc-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Matchday Ambience Synth Audio Button */}
            <button
              onClick={handleToggleAudio}
              className={`p-2 rounded-full border transition-all duration-300 ${
                isAudioActive
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                  : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
              title={isAudioActive ? 'Mute Stadium Atmosphere' : 'Enable Matchday Atmosphere'}
              aria-label="Toggle matchday audio"
            >
              {isAudioActive ? <IconVolume size={16} /> : <IconVolumeOff size={16} />}
            </button>

            {/* Cart Pill Button */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-zinc-950 font-bold text-xs hover:bg-zinc-100 active:scale-95 transition-all shadow-sm"
              aria-label="View kit bag"
            >
              <IconShoppingBag size={15} />
              <span className="hidden sm:inline">Bag</span>
              <span className="w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] flex items-center justify-center font-mono">
                {cartCount}
              </span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 hover:text-white"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <IconX size={18} /> : <IconMenu2 size={18} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden mt-3 max-w-6xl mx-auto p-5 rounded-3xl bg-zinc-950/95 backdrop-blur-2xl border border-white/15 shadow-2xl animate-fade-in text-white space-y-4">
          <div className="flex flex-col space-y-3 font-semibold text-sm">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl hover:bg-white/5 transition-colors text-zinc-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 font-mono">
            <span>INAUGURAL DROP 001</span>
            <span className="text-emerald-400">● 500 UNITS ALLOCATED</span>
          </div>
        </div>
      )}
    </header>
  );
}
