import React from 'react';
import { Bot } from 'lucide-react';

export type BrandLogoVariant = 'blue' | 'red' | 'white' | 'amber';
export type BrandLogoSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'showcase' | 'hero';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  size?: BrandLogoSize;
  className?: string;
  showBadge?: boolean;
  badgeText?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'blue',
  size = 'md',
  className = '',
  showBadge = false,
  badgeText = 'OFFICIAL SYMBOL',
}) => {
  // Official Color Configuration according to Logo Integration Plan:
  // - white: for light backgrounds & official docs
  // - blue: for digital and web use
  // - red: for promotional or alert visuals
  const variantConfig = {
    blue: {
      swirlColor: '#2563eb',
      swirlGradient: ['#1e40af', '#2563eb', '#3b82f6'],
      glow: 'rgba(37, 99, 235, 0.4)',
      robotGradient: ['#f8fafc', '#e2e8f0', '#cbd5e1'],
      robotStroke: '#1e293b',
      robotVisor: '#0f172a',
      robotEyes: '#38bdf8',
      bgRing: 'border-blue-500/30',
      badgeBg: 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    },
    red: {
      swirlColor: '#ef4444',
      swirlGradient: ['#991b1b', '#dc2626', '#ef4444'],
      glow: 'rgba(239, 68, 68, 0.4)',
      robotGradient: ['#ffffff', '#f1f5f9', '#e2e8f0'],
      robotStroke: '#450a0a',
      robotVisor: '#0f172a',
      robotEyes: '#fbbf24',
      bgRing: 'border-red-500/30',
      badgeBg: 'bg-red-500/10 text-red-300 border-red-500/30',
    },
    white: {
      swirlColor: '#ffffff',
      swirlGradient: ['#cbd5e1', '#f8fafc', '#ffffff'],
      glow: 'rgba(255, 255, 255, 0.35)',
      robotGradient: ['#1e293b', '#0f172a', '#020617'],
      robotStroke: '#94a3b8',
      robotVisor: '#334155',
      robotEyes: '#38bdf8',
      bgRing: 'border-slate-400/30',
      badgeBg: 'bg-white/10 text-slate-200 border-white/20',
    },
    amber: {
      swirlColor: '#f59e0b',
      swirlGradient: ['#d97706', '#f59e0b', '#fbbf24'],
      glow: 'rgba(245, 158, 11, 0.4)',
      robotGradient: ['#0f172a', '#1e293b', '#334155'],
      robotStroke: '#f59e0b',
      robotVisor: '#020617',
      robotEyes: '#fbbf24',
      bgRing: 'border-amber-500/30',
      badgeBg: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    },
  }[variant];

  const sizeClasses: Record<BrandLogoSize, string> = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
    '2xl': 'w-32 h-32',
    showcase: 'w-48 h-48',
    hero: 'w-60 h-60',
  };

  const gradientId = `triskelion-grad-${variant}-${Math.random().toString(36).substring(2, 7)}`;
  const robotGradId = `robot-grad-${variant}-${Math.random().toString(36).substring(2, 7)}`;
  const shadowId = `robot-shadow-${variant}-${Math.random().toString(36).substring(2, 7)}`;

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Official Triskelion Swirl with Centered Robot Head Emblem */}
      <div
        className={`relative ${sizeClasses[size]} rounded-2xl bg-slate-950 border ${variantConfig.bgRing} flex items-center justify-center overflow-hidden shadow-xl transition-transform hover:scale-105`}
        style={{
          boxShadow: `0 8px 24px -4px ${variantConfig.glow}`,
        }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full p-1"
          aria-label={`420 Robotics Official Triskelion Logo (${variant} variant)`}
        >
          <defs>
            {/* Swirl Gradient */}
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={variantConfig.swirlGradient[0]} />
              <stop offset="50%" stopColor={variantConfig.swirlGradient[1]} />
              <stop offset="100%" stopColor={variantConfig.swirlGradient[2]} />
            </linearGradient>

            {/* Metallic Robot Head Gradient */}
            <linearGradient id={robotGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={variantConfig.robotGradient[0]} />
              <stop offset="50%" stopColor={variantConfig.robotGradient[1]} />
              <stop offset="100%" stopColor={variantConfig.robotGradient[2]} />
            </linearGradient>

            {/* Drop Shadow for clean contrast between Robot Head and Swirl Curve */}
            <filter id={shadowId} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000000" floodOpacity="0.85" />
            </filter>
          </defs>

          {/* 1. CORE TRISKELION SYMBOL CURVE (PRESERVED EXACT GEOMETRY) */}
          <g fill={`url(#${gradientId})`}>
            {/* Solid continuous swirl center core */}
            <circle cx="50" cy="50" r="23" opacity="0.98" />

            {/* Blade 1 (Top-Right Sweep) */}
            <path
              d="M 50 50 C 30 20 48 2 84 5 C 64 20 68 35 50 50 Z"
              opacity="0.98"
            />
            {/* Blade 2 (Bottom-Right Sweep, Rotated 120 deg) */}
            <path
              d="M 50 50 C 30 20 48 2 84 5 C 64 20 68 35 50 50 Z"
              transform="rotate(120 50 50)"
              opacity="0.98"
            />
            {/* Blade 3 (Left Sweep, Rotated 240 deg) */}
            <path
              d="M 50 50 C 30 20 48 2 84 5 C 64 20 68 35 50 50 Z"
              transform="rotate(240 50 50)"
              opacity="0.98"
            />

            {/* Subtle Outer Harmony Arc Ring */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.35"
            />
          </g>

          {/* 2. ROBOT HEAD OVERLAY (CENTERED INSIDE THE SWIRL) */}
          <g filter={`url(#${shadowId})`}>
            {/* Antenna Mast */}
            <line
              x1="50"
              y1="31"
              x2="50"
              y2="23"
              stroke={variantConfig.robotStroke}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Antenna Glowing Tip */}
            <circle
              cx="50"
              cy="20.5"
              r="3.2"
              fill={variantConfig.robotEyes}
              stroke={variantConfig.robotStroke}
              strokeWidth="1"
            />

            {/* Left & Right Ear Bolts */}
            <rect
              x="30"
              y="44"
              width="3.5"
              height="10"
              rx="1.5"
              fill={variantConfig.robotStroke}
            />
            <rect
              x="66.5"
              y="44"
              width="3.5"
              height="10"
              rx="1.5"
              fill={variantConfig.robotStroke}
            />

            {/* Main Robot Head Chassis */}
            <path
              d="M 36 34 Q 50 31 64 34 L 66 56 Q 66 67 50 67 Q 34 67 34 56 Z"
              fill={`url(#${robotGradId})`}
              stroke={variantConfig.robotStroke}
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Dark Chrome Visor */}
            <rect
              x="39"
              y="40"
              width="22"
              height="9.5"
              rx="4"
              fill={variantConfig.robotVisor}
              stroke={variantConfig.robotStroke}
              strokeWidth="0.8"
            />

            {/* Left & Right Glowing Eyes */}
            <circle cx="44.5" cy="44.8" r="2.6" fill={variantConfig.robotEyes} />
            <circle cx="55.5" cy="44.8" r="2.6" fill={variantConfig.robotEyes} />

            {/* Robot Speaker / Voice Grid (Mouth) */}
            <path
              d="M 43 56 L 57 56"
              stroke={variantConfig.robotStroke}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <line
              x1="46"
              y1="54"
              x2="46"
              y2="60"
              stroke={variantConfig.robotStroke}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <line
              x1="50"
              y1="54"
              x2="50"
              y2="60"
              stroke={variantConfig.robotStroke}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <line
              x1="54"
              y1="54"
              x2="54"
              y2="60"
              stroke={variantConfig.robotStroke}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {showBadge && (
        <span
          className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border uppercase tracking-wider ${variantConfig.badgeBg}`}
        >
          {badgeText}
        </span>
      )}
    </div>
  );
};

