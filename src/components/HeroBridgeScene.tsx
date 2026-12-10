import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const ThreeHeroCanvas = lazy(() => import('./ThreeHeroCanvas'));

const LiteHelixBridgeSvg: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const { tokens } = useTheme();
  const strandPointsA: string[] = [];
  const strandPointsB: string[] = [];
  const rungs: Array<{ x1: number; y1: number; x2: number; y2: number; idx: number }> = [];

  const count = 18;
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const x = 40 + t * 520;
    const bridgeArc = Math.sin(t * Math.PI) * -38;
    const phase = t * Math.PI * 3.2;
    const yA = 205 + bridgeArc + Math.sin(phase) * 52;
    const yB = 205 + bridgeArc + Math.sin(phase + Math.PI) * 52;
    strandPointsA.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yA.toFixed(1)}`);
    strandPointsB.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yB.toFixed(1)}`);
    if (i > 0 && i < count) {
      rungs.push({ x1: x, y1: yA, x2: x, y2: yB, idx: i });
    }
  }

  return (
    <div className="relative h-full w-full min-h-[280px] sm:min-h-[380px] flex items-center justify-center overflow-hidden rounded-3xl">
      <svg
        viewBox="0 0 600 380"
        className={`h-full w-full max-h-[420px] ${reducedMotion ? '' : 'dna-float-slow'}`}
        role="img"
        aria-label="Stylized DNA double helix and floating red blood cells forming a glowing bridge"
      >
        <defs>
          <linearGradient id="rsStrandA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8F001A" />
            <stop offset="45%" stopColor="#D4193C" />
            <stop offset="100%" stopColor="#FF6B7A" />
          </linearGradient>
          <linearGradient id="rsStrandB" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6B7A" />
            <stop offset="50%" stopColor="#38E8D8" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
          <radialGradient id="rsCellGrad" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FF6B7A" />
            <stop offset="48%" stopColor="#D4193C" />
            <stop offset="85%" stopColor="#8F001A" />
            <stop offset="100%" stopColor="#540012" />
          </radialGradient>
          <filter id="rsSoftGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse
          cx="300"
          cy="195"
          rx="250"
          ry="95"
          fill={tokens.isLightBg ? 'rgba(212, 25, 60, 0.08)' : 'rgba(212, 25, 60, 0.14)'}
        />

        {rungs.map((r) => (
          <g key={r.idx}>
            <line
              x1={r.x1}
              y1={r.y1}
              x2={r.x2}
              y2={r.y2}
              stroke={r.idx % 3 === 0 ? '#38E8D8' : r.idx % 3 === 1 ? '#FF6B7A' : '#C084FC'}
              strokeOpacity="0.48"
              strokeWidth="2.2"
              strokeDasharray="4 3"
            />
            <circle
              cx={r.x1}
              cy={r.y1}
              r="4.2"
              fill={r.idx % 2 === 0 ? '#FF6B7A' : '#38E8D8'}
              filter="url(#rsSoftGlow)"
            />
            <circle
              cx={r.x2}
              cy={r.y2}
              r="4.2"
              fill={r.idx % 2 === 0 ? '#C084FC' : '#FFE7EA'}
              filter="url(#rsSoftGlow)"
            />
          </g>
        ))}

        <path
          d={strandPointsA.join(' ')}
          fill="none"
          stroke="url(#rsStrandA)"
          strokeWidth="6"
          strokeLinecap="round"
          filter="url(#rsSoftGlow)"
        />
        <path
          d={strandPointsB.join(' ')}
          fill="none"
          stroke="url(#rsStrandB)"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />

        {[
          { cx: 112, cy: 112, rx: 32, ry: 22, rot: -18, op: 0.9 },
          { cx: 265, cy: 92, rx: 24, ry: 16, rot: 22, op: 0.72 },
          { cx: 465, cy: 108, rx: 36, ry: 24, rot: 14, op: 0.94 },
          { cx: 175, cy: 295, rx: 28, ry: 19, rot: 26, op: 0.85 },
          { cx: 392, cy: 286, rx: 30, ry: 20, rot: -20, op: 0.88 },
          { cx: 525, cy: 235, rx: 19, ry: 13, rot: 35, op: 0.65 },
        ].map((cell, i) => (
          <g
            key={i}
            transform={`translate(${cell.cx}, ${cell.cy}) rotate(${cell.rot})`}
            opacity={cell.op}
            className={reducedMotion ? '' : i % 2 === 0 ? 'pulse-signal' : ''}
          >
            <ellipse
              cx="0"
              cy="0"
              rx={cell.rx}
              ry={cell.ry}
              fill="url(#rsCellGrad)"
              stroke="#FF6B7A"
              strokeWidth="1.2"
            />
            <ellipse
              cx="0"
              cy="1"
              rx={cell.rx * 0.45}
              ry={cell.ry * 0.42}
              fill="#540012"
              opacity="0.72"
            />
          </g>
        ))}
      </svg>
    </div>
  );
};

/**
 * Interactive 3D WebGL DNA Helix + Red Blood Cell Bridge with automatic mobile/reduced-motion SVG fallback.
 */
export const HeroBridgeScene: React.FC = () => {
  const { reducedMotion } = useTheme();
  const [useLiteMode, setUseLiteMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const isNarrow = window.innerWidth < 768;
    const lowCores =
      typeof navigator !== 'undefined' &&
      'hardwareConcurrency' in navigator &&
      navigator.hardwareConcurrency <= 2;
    return isNarrow || lowCores;
  });

  useEffect(() => {
    const onResize = () => {
      setUseLiteMode(window.innerWidth < 768);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleUnavailable = useCallback(() => {
    setUseLiteMode(true);
  }, []);

  if (reducedMotion || useLiteMode) {
    return <LiteHelixBridgeSvg reducedMotion={reducedMotion} />;
  }

  return (
    <Suspense fallback={<LiteHelixBridgeSvg reducedMotion={reducedMotion} />}>
      <ThreeHeroCanvas onWebGLUnavailable={handleUnavailable} />
    </Suspense>
  );
};
