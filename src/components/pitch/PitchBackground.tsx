import React from 'react';

export function PitchBackground() {
  return (
    <div
      className="pitch-canvas-wrapper fixed inset-0 w-full h-full pointer-events-none overflow-hidden -z-10"
      aria-hidden="true"
    >
      {/* LAYER 1: Mowed Grass Striped Matrix (Infinite linear gradient, zero assets) */}
      <div className="pitch-grass-layer absolute inset-0 w-full h-full" />

      {/* LAYER 2: Vector Pitch Markings Overlay (Parallax compositor layer) */}
      <div className="pitch-markings-layer absolute inset-x-0 top-0 w-full h-[380vh] min-h-[3000px]">
        <svg
          className="w-full h-full opacity-35"
          viewBox="0 0 1000 3800"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Subtle glow filter for chalk lines */}
            <filter id="chalk-glow" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            
            {/* Linear gradient for goal net perspective */}
            <linearGradient id="net-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Touchlines (Outer boundary border lines) */}
          <rect
            x="40"
            y="40"
            width="920"
            height="3720"
            stroke="rgba(255, 255, 255, 0.45)"
            strokeWidth="3.5"
            strokeDasharray="16 4"
            fill="none"
          />

          {/* ============================================================ */}
          {/* SECTION 1: CENTER CIRCLE & HALFWAY LINE (Hero Area: y=0 - 600) */}
          {/* ============================================================ */}
          {/* Halfway Line */}
          <line
            x1="40"
            y1="280"
            x2="960"
            y2="280"
            stroke="rgba(255, 255, 255, 0.55)"
            strokeWidth="4"
          />
          {/* Center Circle */}
          <circle
            cx="500"
            cy="280"
            r="160"
            stroke="rgba(255, 255, 255, 0.5)"
            strokeWidth="3.5"
          />
          {/* Center Spot */}
          <circle
            cx="500"
            cy="280"
            r="6"
            fill="rgba(255, 255, 255, 0.85)"
          />
          {/* Center Arc Radius Echoes (Decorative architectural depth) */}
          <circle
            cx="500"
            cy="280"
            r="240"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />

          {/* ============================================================ */}
          {/* SECTION 2: ATTACKING MIDFIELD CHANNELS (Story Area: y=800 - 1600) */}
          {/* ============================================================ */}
          {/* Tactical Half-Space Channel Dividers (Subtle dotted guides) */}
          <line
            x1="280"
            y1="320"
            x2="280"
            y2="1900"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="2"
            strokeDasharray="8 12"
          />
          <line
            x1="720"
            y1="320"
            x2="720"
            y2="1900"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="2"
            strokeDasharray="8 12"
          />
          <line
            x1="500"
            y1="450"
            x2="500"
            y2="1900"
            stroke="rgba(255, 255, 255, 0.09)"
            strokeWidth="1.5"
            strokeDasharray="4 8"
          />

          {/* Midfield Passing Coordinate Crosshairs */}
          <g opacity="0.35">
            <circle cx="280" cy="980" r="4" fill="#ffffff" />
            <circle cx="720" cy="1250" r="4" fill="#ffffff" />
            <circle cx="500" cy="1550" r="4" fill="#ffffff" />
          </g>

          {/* ============================================================ */}
          {/* SECTION 3: PENALTY BOX & PENALTY ARC (Product Area: y=1900 - 2900) */}
          {/* ============================================================ */}
          {/* Penalty Arc ('The D') */}
          <path
            d="M 370 2400 A 130 130 0 0 1 630 2400"
            stroke="rgba(255, 255, 255, 0.45)"
            strokeWidth="3.5"
            fill="none"
          />

          {/* 18-Yard Penalty Box */}
          <rect
            x="200"
            y="2400"
            width="600"
            height="700"
            stroke="rgba(255, 255, 255, 0.5)"
            strokeWidth="3.5"
            fill="none"
          />

          {/* Penalty Spot (11m mark) */}
          <circle
            cx="500"
            cy="2680"
            r="6"
            fill="rgba(255, 255, 255, 0.9)"
            filter="url(#chalk-glow)"
          />
          <circle
            cx="500"
            cy="2680"
            r="18"
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* 6-Yard Goal Box */}
          <rect
            x="340"
            y="2860"
            width="320"
            height="240"
            stroke="rgba(255, 255, 255, 0.45)"
            strokeWidth="3"
            fill="none"
          />

          {/* ============================================================ */}
          {/* SECTION 4: GOAL LINE, NET & CORNER ARCS (CTA / Footer: y=3100 - 3700) */}
          {/* ============================================================ */}
          {/* Corner Arcs */}
          <path
            d="M 40 3660 A 60 60 0 0 0 100 3760"
            stroke="rgba(255, 255, 255, 0.5)"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M 960 3660 A 60 60 0 0 1 900 3760"
            stroke="rgba(255, 255, 255, 0.5)"
            strokeWidth="3"
            fill="none"
          />

          {/* Final Goal Line */}
          <line
            x1="40"
            y1="3600"
            x2="960"
            y2="3600"
            stroke="rgba(255, 255, 255, 0.75)"
            strokeWidth="5"
            filter="url(#chalk-glow)"
          />

          {/* Goal Posts & Goal Frame (Depth Perspective) */}
          {/* Left post */}
          <circle cx="380" cy="3600" r="7" fill="#ffffff" />
          {/* Right post */}
          <circle cx="620" cy="3600" r="7" fill="#ffffff" />
          {/* Goal Mouth Box behind goal line */}
          <polygon
            points="380,3600 620,3600 660,3740 340,3740"
            stroke="rgba(255, 255, 255, 0.4)"
            strokeWidth="2"
            fill="url(#net-fade)"
          />
          {/* Net Mesh lines */}
          <line x1="420" y1="3600" x2="400" y2="3740" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" />
          <line x1="460" y1="3600" x2="450" y2="3740" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" />
          <line x1="500" y1="3600" x2="500" y2="3740" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="1.5" />
          <line x1="540" y1="3600" x2="550" y2="3740" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" />
          <line x1="580" y1="3600" x2="600" y2="3740" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" />
          <line x1="360" y1="3670" x2="640" y2="3670" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" />
          <line x1="340" y1="3740" x2="660" y2="3740" stroke="rgba(255, 255, 255, 0.35)" strokeWidth="2" />
        </svg>
      </div>

      {/* Floodlight Atmospheric Vignette */}
      <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/70 pointer-events-none" />
    </div>
  );
}
