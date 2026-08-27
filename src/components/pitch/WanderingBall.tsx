'use client';

import React, { useEffect, useRef } from 'react';
import { useScrollTelemetry } from '@/hooks/useScrollTelemetry';

// Waypoints for the wandering ball across sections (normalized 0 to 1 progress)
interface Waypoint {
  p: number; // progress (0 to 1)
  x: number; // % of viewport width
  y: number; // % of viewport height
  scale: number;
  rotate: number; // degrees
}

const WAYPOINTS: Waypoint[] = [
  { p: 0.0, x: 50, y: 11, scale: 1.15, rotate: 0 },       // Hero: Center Circle above badge
  { p: 0.22, x: 88, y: 38, scale: 0.85, rotate: 280 },   // Story: Attacking Right Wing Channel
  { p: 0.50, x: 10, y: 52, scale: 1.05, rotate: 640 },   // Products: Left Channel beside Jersey
  { p: 0.75, x: 90, y: 68, scale: 0.90, rotate: 960 },   // Craft Anatomy: Right Channel beside Specs
  { p: 1.0, x: 50, y: 84, scale: 1.20, rotate: 1320 },   // Goal Line: Directly above Final Whistle CTA
];

function interpolate(a: number, b: number, t: number): number {
  // Smooth cubic ease-in-out interpolation
  const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  return a + (b - a) * ease;
}

export function WanderingBall() {
  const telemetry = useScrollTelemetry();
  const ballRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // If reduced-motion or constrained device, skip active rAF listener
    if (telemetry.deviceTier === 'reduced-motion' || telemetry.deviceTier === 'constrained') {
      return;
    }

    let rafId: number;
    let isTicking = false;

    const updateBallTransform = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      // Find waypoint bracket
      let idx = 0;
      for (let i = 0; i < WAYPOINTS.length - 1; i++) {
        if (progress >= WAYPOINTS[i].p && progress <= WAYPOINTS[i + 1].p) {
          idx = i;
          break;
        }
      }

      const w1 = WAYPOINTS[idx];
      const w2 = WAYPOINTS[idx + 1] || WAYPOINTS[WAYPOINTS.length - 1];
      const segmentProgress = (progress - w1.p) / Math.max(0.0001, w2.p - w1.p);
      const clampedSegment = Math.min(1, Math.max(0, segmentProgress));

      const currentX = interpolate(w1.x, w2.x, clampedSegment);
      const currentY = interpolate(w1.y, w2.y, clampedSegment);
      const currentScale = interpolate(w1.scale, w2.scale, clampedSegment);
      const currentRotate = interpolate(w1.rotate, w2.rotate, clampedSegment);

      // On mobile screens (< 640px), clamp ball comfortably inside viewport
      const isMobile = window.innerWidth < 640;
      const finalX = isMobile
        ? Math.min(84, Math.max(16, currentX))
        : currentX;

      if (ballRef.current) {
        ballRef.current.style.transform = `translate3d(${finalX}vw, ${currentY}vh, 0) translate(-50%, -50%) scale(${currentScale}) rotate(${currentRotate}deg)`;
      }

      if (shadowRef.current) {
        shadowRef.current.style.transform = `translate3d(${finalX}vw, calc(${currentY}vh + ${14 * currentScale}px), 0) translate(-50%, -50%) scale(${currentScale * 0.9})`;
      }

      isTicking = false;
    };

    const onScroll = () => {
      if (!isTicking) {
        rafId = window.requestAnimationFrame(updateBallTransform);
        isTicking = true;
      }
    };

    // Initial position
    updateBallTransform();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [telemetry.deviceTier]);

  // Reduced motion / Constrained device state: Static ball resting cleanly at the goal line
  if (telemetry.deviceTier === 'reduced-motion') {
    return (
      <div
        className="fixed bottom-12 right-8 z-30 pointer-events-none opacity-80"
        aria-hidden="true"
      >
        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-black/40 ring-1 ring-white/20 shadow-xl backdrop-blur-sm">
          <FootballIcon size={28} />
        </div>
      </div>
    );
  }

  return (
    <div
      className="wandering-ball-stage fixed inset-0 w-full h-full pointer-events-none z-30 overflow-hidden"
      aria-hidden="true"
    >
      {/* Dynamic Pitch Turf Drop Shadow */}
      <div
        ref={shadowRef}
        className="ball-shadow absolute top-0 left-0 w-12 h-4 rounded-[100%] bg-black/60 blur-[3px] transition-opacity duration-300"
        style={{
          transform: 'translate3d(50vw, calc(11vh + 14px), 0) translate(-50%, -50%)',
          willChange: 'transform',
        }}
      />

      {/* Wandering Ball Element with 3D panels and metallic crest sheen */}
      <div
        ref={ballRef}
        className="ball-entity absolute top-0 left-0 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
        style={{
          transform: 'translate3d(50vw, 11vh, 0) translate(-50%, -50%) scale(1.15)',
          willChange: 'transform',
        }}
      >
        <FootballIcon size={52} />
      </div>
    </div>
  );
}

// Bespoke 3D Styled SVG Football with classic Telstar geometry & modern match ball gloss
function FootballIcon({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="select-none filter drop-shadow-sm"
    >
      <defs>
        {/* Sphere 3D lighting radial gradient */}
        <radialGradient
          id="ballSphere"
          cx="38%"
          cy="32%"
          r="65%"
          fx="35%"
          fy="30%"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#e2e8f0" />
          <stop offset="85%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </radialGradient>

        {/* Pentagon leather texture & shadow */}
        <radialGradient
          id="pentagonShade"
          cx="40%"
          cy="35%"
          r="60%"
        >
          <stop offset="0%" stopColor="#252e39" />
          <stop offset="70%" stopColor="#111827" />
          <stop offset="100%" stopColor="#080c14" />
        </radialGradient>

        {/* Specular gloss highlight */}
        <linearGradient id="specularGlint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        {/* Gold thread accent for brand alignment */}
        <linearGradient id="goldThread" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#dfb15b" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Main Sphere Outer Base */}
      <circle cx="50" cy="50" r="46" fill="url(#ballSphere)" />

      {/* Stitched Seams (Hairline channels) */}
      <g stroke="#64748b" strokeWidth="1.2" strokeLinejoin="round" opacity="0.6">
        <line x1="50" y1="36" x2="50" y2="18" />
        <line x1="62" y1="45" x2="78" y2="38" />
        <line x1="58" y1="60" x2="74" y2="72" />
        <line x1="42" y1="60" x2="26" y2="72" />
        <line x1="38" y1="45" x2="22" y2="38" />
        <path d="M 50 18 L 68 12 L 78 38 L 92 48 L 74 72 L 78 90 L 50 84 L 22 90 L 26 72 L 8 48 L 22 38 L 32 12 Z" />
      </g>

      {/* 1. Center Master Pentagon */}
      <polygon
        points="50,36 62,45 58,60 42,60 38,45"
        fill="url(#pentagonShade)"
        stroke="#1e293b"
        strokeWidth="1.5"
      />

      {/* 2. Top-Center Hexagon Panel */}
      <polygon
        points="50,18 68,12 62,45 50,36 38,45 32,12"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="0.8"
      />

      {/* 3. Top-Right Pentagon */}
      <polygon
        points="78,38 92,48 86,22 68,12 62,45"
        fill="url(#pentagonShade)"
        stroke="#1e293b"
        strokeWidth="1.5"
      />

      {/* 4. Bottom-Right Pentagon */}
      <polygon
        points="58,60 74,72 78,90 56,86 50,74"
        fill="url(#pentagonShade)"
        stroke="#1e293b"
        strokeWidth="1.5"
      />

      {/* 5. Bottom-Left Pentagon */}
      <polygon
        points="42,60 50,74 44,86 22,90 26,72"
        fill="url(#pentagonShade)"
        stroke="#1e293b"
        strokeWidth="1.5"
      />

      {/* 6. Top-Left Pentagon */}
      <polygon
        points="38,45 22,38 8,48 14,22 32,12"
        fill="url(#pentagonShade)"
        stroke="#1e293b"
        strokeWidth="1.5"
      />

      {/* Brand Monogram "10" subtle watermark in center pentagon */}
      <text
        x="50"
        y="53"
        fontSize="8"
        fontWeight="bold"
        fontFamily="sans-serif"
        fill="url(#goldThread)"
        textAnchor="middle"
        letterSpacing="0.5"
        opacity="0.85"
      >
        N°10
      </text>

      {/* Dynamic 3D Curvature Ambient Occlusion & Specular Shading */}
      <path
        d="M 12 50 A 38 38 0 0 1 84 22 A 46 46 0 0 0 12 50 Z"
        fill="url(#specularGlint)"
        opacity="0.75"
      />

      {/* Outer Rim Highlight & Shadow Ring */}
      <circle
        cx="50"
        cy="50"
        r="45.5"
        stroke="rgba(255, 255, 255, 0.4)"
        strokeWidth="1"
        fill="none"
      />
      <circle
        cx="50"
        cy="50"
        r="46"
        stroke="rgba(0, 0, 0, 0.35)"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}
