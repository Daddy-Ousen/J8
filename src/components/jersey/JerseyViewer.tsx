'use client';

import React from 'react';
import { JerseyProduct, ViewAngle } from '@/types';

interface JerseyViewerProps {
  jersey: JerseyProduct;
  viewAngle: ViewAngle;
  customName?: string;
  customNumber?: string;
  className?: string;
}

export function JerseyViewer({
  jersey,
  viewAngle,
  customName = 'NUMÉRO',
  customNumber = '10',
  className = '',
}: JerseyViewerProps) {
  const { colorway } = jersey;

  return (
    <div
      className={`relative w-full aspect-4/5 max-h-[540px] flex items-center justify-center select-none ${className}`}
    >
      {/* Dynamic Ambient Color Halo */}
      <div
        className="absolute inset-0 w-3/4 h-3/4 m-auto rounded-full blur-[70px] opacity-25 pointer-events-none transition-colors duration-700"
        style={{ background: colorway.accent }}
      />

      {/* 1. FRONT VIEW */}
      {viewAngle === 'front' && (
        <svg
          viewBox="0 0 500 600"
          className="w-full h-full filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] transition-all duration-500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Jersey Body Gradient (Fabric curvature and light falloff) */}
            <linearGradient id={`bodyGrad-${jersey.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={colorway.secondary} />
              <stop offset="50%" stopColor={colorway.primary} />
              <stop offset="100%" stopColor={colorway.secondary} />
            </linearGradient>

            {/* Sleeve Shadow */}
            <linearGradient id="sleeveShadow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </linearGradient>

            {/* Micro-Jacquard Weave Texture Pattern */}
            <pattern
              id={`jacquardPattern-${jersey.id}`}
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="12"
                y2="12"
                stroke={colorway.accent}
                strokeWidth="0.5"
                strokeOpacity="0.12"
              />
              <line
                x1="12"
                y1="0"
                x2="0"
                y2="12"
                stroke={colorway.accent}
                strokeWidth="0.5"
                strokeOpacity="0.12"
              />
            </pattern>
          </defs>

          {/* Left Sleeve */}
          <path
            d="M 130 110 L 40 220 L 95 255 L 170 170 Z"
            fill={`url(#bodyGrad-${jersey.id})`}
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="1"
          />
          {/* Left Sleeve Cuff Rib */}
          <path
            d="M 40 220 L 95 255 L 88 268 L 32 232 Z"
            fill={colorway.accent}
            opacity="0.85"
          />

          {/* Right Sleeve */}
          <path
            d="M 370 110 L 460 220 L 405 255 L 330 170 Z"
            fill={`url(#bodyGrad-${jersey.id})`}
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="1"
          />
          {/* Right Sleeve Cuff Rib */}
          <path
            d="M 460 220 L 405 255 L 412 268 L 468 232 Z"
            fill={colorway.accent}
            opacity="0.85"
          />

          {/* Main Torso & Dropped Tail Hem */}
          <path
            d="M 150 90 Q 250 120 350 90 L 370 180 L 375 490 Q 250 520 125 490 L 130 180 Z"
            fill={`url(#bodyGrad-${jersey.id})`}
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="1.5"
          />

          {/* Jacquard Overlay */}
          <path
            d="M 150 90 Q 250 120 350 90 L 370 180 L 375 490 Q 250 520 125 490 L 130 180 Z"
            fill={`url(#jacquardPattern-${jersey.id})`}
          />

          {/* Raglan Seam Curves (Anatomical lines) */}
          <path
            d="M 190 95 Q 160 140 145 190"
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <path
            d="M 310 95 Q 340 140 355 190"
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />

          {/* Vertical Matchday Center Field Stripes (Subtle Jacquard) */}
          <line
            x1="250"
            y1="130"
            x2="250"
            y2="505"
            stroke={colorway.accent}
            strokeWidth="2"
            strokeOpacity="0.25"
            strokeDasharray="8 6"
          />
          <line
            x1="210"
            y1="145"
            x2="210"
            y2="495"
            stroke={colorway.accent}
            strokeWidth="1"
            strokeOpacity="0.15"
          />
          <line
            x1="290"
            y1="145"
            x2="290"
            y2="495"
            stroke={colorway.accent}
            strokeWidth="1"
            strokeOpacity="0.15"
          />

          {/* 90s V-Ribbed Collar */}
          <path
            d="M 185 90 Q 250 135 315 90 Q 250 115 185 90 Z"
            fill={colorway.accent}
            opacity="0.9"
          />
          <path
            d="M 215 90 Q 250 122 285 90"
            stroke="#0c0f12"
            strokeWidth="2"
          />

          {/* Left Chest: High-Frequency Brand Crest */}
          <g transform="translate(195, 175)">
            <polygon
              points="15,0 30,8 30,28 15,36 0,28 0,8"
              fill={colorway.accent}
              filter="drop-shadow(0 2px 4px rgba(0,0,0,0.5))"
            />
            <polygon
              points="15,4 26,10 26,26 15,32 4,26 4,10"
              fill={colorway.primary}
            />
            <text
              x="15"
              y="22"
              fontSize="9"
              fontWeight="bold"
              fontFamily="sans-serif"
              fill={colorway.accent}
              textAnchor="middle"
            >
              10
            </text>
          </g>

          {/* Right Chest: CURVA Script / Technical Emblem */}
          <g transform="translate(275, 182)">
            <text
              x="15"
              y="16"
              fontSize="10"
              fontWeight="800"
              letterSpacing="2"
              fontFamily="sans-serif"
              fill={colorway.text}
              opacity="0.8"
            >
              CURVA
            </text>
          </g>

          {/* Center Chest: Iconic Minimal Sponsor Wordmark "BELIEF" */}
          <g transform="translate(250, 290)">
            <rect
              x="-65"
              y="-18"
              width="130"
              height="36"
              rx="4"
              fill="rgba(0, 0, 0, 0.3)"
              stroke="rgba(255, 255, 255, 0.08)"
            />
            <text
              x="0"
              y="6"
              fontSize="16"
              fontWeight="900"
              letterSpacing="6"
              fontFamily="sans-serif"
              fill={colorway.text}
              textAnchor="middle"
            >
              BELIEF
            </text>
            <line
              x1="-50"
              y1="12"
              x2="50"
              y2="12"
              stroke={colorway.accent}
              strokeWidth="1.5"
              opacity="0.7"
            />
          </g>

          {/* Lower Hem: Serialized Authenticity Patch */}
          <g transform="translate(145, 455)">
            <rect
              x="0"
              y="0"
              width="38"
              height="24"
              rx="2"
              fill="#0b0e12"
              stroke={colorway.accent}
              strokeWidth="0.8"
            />
            <text
              x="19"
              y="10"
              fontSize="5"
              fontWeight="bold"
              fontFamily="monospace"
              fill={colorway.accent}
              textAnchor="middle"
            >
              GENUINE
            </text>
            <text
              x="19"
              y="19"
              fontSize="5"
              fontFamily="monospace"
              fill="#94a3b8"
              textAnchor="middle"
            >
              {jersey.editionNumber.split('/')[0]}
            </text>
          </g>
        </svg>
      )}

      {/* 2. CREST MACRO VIEW */}
      {viewAngle === 'crest' && (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="relative w-48 h-48 rounded-3xl p-1 bg-gradient-to-br from-white/20 via-white/5 to-transparent shadow-2xl flex items-center justify-center">
            <div
              className="w-full h-full rounded-[22px] p-6 flex flex-col items-center justify-center relative overflow-hidden"
              style={{ background: colorway.primary }}
            >
              {/* Micro Knit Background */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `radial-gradient(${colorway.accent} 1px, transparent 1px)`,
                  backgroundSize: '8px 8px',
                }}
              />

              {/* Liquid Crest Monogram */}
              <div className="relative z-10 w-24 h-28 flex items-center justify-center">
                <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-2xl">
                  <polygon
                    points="50,4 96,24 96,84 50,114 4,84 4,24"
                    fill={colorway.accent}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeOpacity="0.4"
                  />
                  <polygon
                    points="50,14 86,30 86,80 50,104 14,80 14,30"
                    fill={colorway.secondary}
                  />
                  <text
                    x="50"
                    y="68"
                    fontSize="32"
                    fontWeight="900"
                    fontFamily="sans-serif"
                    fill={colorway.accent}
                    textAnchor="middle"
                  >
                    10
                  </text>
                  <text
                    x="50"
                    y="88"
                    fontSize="10"
                    fontWeight="bold"
                    letterSpacing="2"
                    fontFamily="sans-serif"
                    fill={colorway.text}
                    textAnchor="middle"
                    opacity="0.9"
                  >
                    CURVA
                  </text>
                </svg>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase">
              MACRO LENS 100MM · HIGH-FREQUENCY CREST
            </span>
            <p className="text-sm text-zinc-400 mt-1 max-w-xs">
              {jersey.badge} bonded under 180°C hydraulic thermal press. Zero thread fraying.
            </p>
          </div>
        </div>
      )}

      {/* 3. WEAVE MACRO VIEW */}
      {viewAngle === 'weave' && (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="relative w-56 h-56 rounded-3xl p-1 bg-gradient-to-br from-emerald-500/20 via-white/5 to-transparent shadow-2xl flex items-center justify-center">
            <div
              className="w-full h-full rounded-[22px] p-4 flex flex-col items-center justify-center relative overflow-hidden"
              style={{ background: '#0a100d' }}
            >
              {/* High-density Jacquard Grid simulation */}
              <div className="w-full h-full grid grid-cols-6 grid-rows-6 gap-1 p-2">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-sm border transition-all duration-300 hover:scale-110"
                    style={{
                      backgroundColor: i % 2 === 0 ? colorway.primary : colorway.secondary,
                      borderColor: i % 3 === 0 ? colorway.accent : 'rgba(255,255,255,0.06)',
                      opacity: i % 4 === 0 ? 0.9 : 0.6,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="mt-6">
            <span className="text-xs font-mono tracking-widest text-amber-400 uppercase">
              {jersey.fabricSpecs.weight} · {jersey.fabricSpecs.weave}
            </span>
            <p className="text-sm text-zinc-400 mt-1 max-w-xs">
              Capillary micro-ventilation architecture woven in {jersey.fabricSpecs.origin}.
            </p>
          </div>
        </div>
      )}

      {/* 4. SQUAD BACK VIEW */}
      {viewAngle === 'back' && (
        <svg
          viewBox="0 0 500 600"
          className="w-full h-full filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] transition-all duration-500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Back Torso */}
          <path
            d="M 150 90 Q 250 110 350 90 L 370 180 L 375 490 Q 250 520 125 490 L 130 180 Z"
            fill={`url(#bodyGrad-${jersey.id})`}
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="1.5"
          />

          {/* Back Collar tape */}
          <path
            d="M 185 90 Q 250 110 315 90"
            stroke={colorway.accent}
            strokeWidth="6"
            fill="none"
          />

          {/* Inner Inscribed Ribbon Preview */}
          <text
            x="250"
            y="125"
            fontSize="7"
            fontWeight="bold"
            letterSpacing="1.5"
            fontFamily="sans-serif"
            fill={colorway.accent}
            textAnchor="middle"
            opacity="0.85"
          >
            TILL THE FINAL WHISTLE
          </text>

          {/* Custom Squad Name */}
          <text
            x="250"
            y="210"
            fontSize="26"
            fontWeight="900"
            letterSpacing="4"
            fontFamily="sans-serif"
            fill={colorway.text}
            textAnchor="middle"
            filter="drop-shadow(0 2px 6px rgba(0,0,0,0.7))"
          >
            {customName.toUpperCase()}
          </text>

          {/* Custom Squad Number */}
          <text
            x="250"
            y="350"
            fontSize="120"
            fontWeight="900"
            fontFamily="sans-serif"
            fill={colorway.accent}
            textAnchor="middle"
            stroke="#000000"
            strokeWidth="4"
            paintOrder="stroke fill"
            filter="drop-shadow(0 8px 16px rgba(0,0,0,0.8))"
          >
            {customNumber}
          </text>

          {/* Lower Back Ventilation Strip */}
          <line
            x1="200"
            y1="440"
            x2="300"
            y2="440"
            stroke={colorway.accent}
            strokeWidth="1.5"
            strokeOpacity="0.4"
            strokeDasharray="4 4"
          />
        </svg>
      )}
    </div>
  );
}
