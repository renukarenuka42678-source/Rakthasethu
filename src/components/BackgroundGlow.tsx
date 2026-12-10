import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { hexToRgb } from '../utils/colorTheme';

// Data for one floating blood cell or light particle.
interface AmbientCell {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  angle: number;
  spin: number;
  kind: 'cell' | 'aqua' | 'violet';
  alpha: number;
}

// Displays theme-based glows and a gently moving canvas particle background.
export const BackgroundGlow: React.FC = () => {
  const { tokens, reducedMotion } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Skip canvas drawing when motion is reduced or the canvas is unavailable.
    if (reducedMotion || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Convert the selected theme accents once so canvas can use RGB alpha colors.
    const blood = hexToRgb(tokens.accentBlood);
    const coral = hexToRgb(tokens.accentCoral);
    const aqua = hexToRgb(tokens.accentAqua);
    const isLight = tokens.isLightBg;

    // Scale the canvas for high-density screens, with a cap to limit GPU memory.
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Keep fewer particles on narrow screens to reduce drawing work.
    const count = width < 768 ? 16 : 30;
    const items: AmbientCell[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: -0.14 - Math.random() * 0.25,
      radius: idx % 3 === 0 ? 7 + Math.random() * 7 : 3 + Math.random() * 4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.008,
      kind: idx % 6 === 0 ? 'aqua' : idx % 7 === 0 ? 'violet' : 'cell',
      alpha: 0.14 + Math.random() * 0.22,
    }));

    // The pointer gently attracts particles nearby; start near screen center.
    let pointerX = width * 0.5;
    let pointerY = height * 0.35;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', resize);

    // Avoid painting while the page is hidden in another tab.
    let running = !document.hidden;
    const onVisibility = () => {
      running = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    const cellMainColor = `rgba(${blood.r}, ${blood.g}, ${blood.b}, ${isLight ? 0.38 : 0.45})`;

    let rafId = 0;

    const frame = () => {
      rafId = requestAnimationFrame(frame);
      if (!running) return;

      // Clear the previous frame before drawing the current particle positions.
      ctx.clearRect(0, 0, width, height);

      // Move particles, wrap them around the screen edges, and connect nearby pairs.
      for (let i = 0; i < items.length; i++) {
        const a = items[i];
        a.x += a.vx;
        a.y += a.vy;
        a.angle += a.spin;

        // Apply a small pull only inside the interaction radius to keep motion subtle.
        const dxp = pointerX - a.x;
        const dyp = pointerY - a.y;
        const distP = Math.hypot(dxp, dyp);
        if (distP > 10 && distP < 240) {
          a.x += (dxp / distP) * 0.14;
          a.y += (dyp / distP) * 0.14;
        }

        if (a.y < -30) {
          a.y = height + 30;
          a.x = Math.random() * width;
        }
        if (a.x < -30) a.x = width + 30;
        if (a.x > width + 30) a.x = -30;

        for (let j = i + 1; j < items.length; j++) {
          const bNode = items[j];
          const d = Math.hypot(a.x - bNode.x, a.y - bNode.y);
          if (d < 155) {
            // Fade each connector as its endpoints get farther apart.
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(bNode.x, bNode.y);
            ctx.strokeStyle =
              a.kind === 'aqua' || bNode.kind === 'aqua'
                ? `rgba(${aqua.r}, ${aqua.g}, ${aqua.b}, ${(1 - d / 155) * (isLight ? 0.14 : 0.16)})`
                : `rgba(${coral.r}, ${coral.g}, ${coral.b}, ${(1 - d / 155) * (isLight ? 0.16 : 0.18)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw cells and accent nodes after updating all their positions.
      for (const item of items) {
        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.rotate(item.angle);
        ctx.globalAlpha = item.alpha;

        if (item.kind === 'cell') {
          ctx.fillStyle = cellMainColor;
          ctx.beginPath();
          ctx.ellipse(0, 0, item.radius * 1.35, item.radius * 0.88, 0, 0, Math.PI * 2);
          ctx.fill();

          // A darker inner ellipse gives each blood cell its biconcave appearance.
          ctx.fillStyle = isLight ? 'rgba(84, 0, 18, 0.25)' : 'rgba(43, 1, 11, 0.52)';
          ctx.beginPath();
          ctx.ellipse(0, 0, item.radius * 0.56, item.radius * 0.34, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = item.kind === 'aqua' ? tokens.accentAqua : tokens.accentViolet;
          ctx.shadowBlur = 12;
          ctx.shadowColor = ctx.fillStyle;
          ctx.beginPath();
          ctx.arc(0, 0, item.radius * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    };

    // Start the animation and remove every listener/frame when this effect is reset.
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [
    tokens.accentAqua,
    tokens.accentBlood,
    tokens.accentCoral,
    tokens.accentViolet,
    tokens.isLightBg,
    reducedMotion,
  ]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle scientific dot matrix */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(color-mix(in srgb, ${
            tokens.isLightBg ? tokens.accentBlood : tokens.accentCoral
          } 18%, transparent) 1px, transparent 1px)`,
          backgroundSize: '36px 36px',
        }}
      />

      {/* Animated Aurora Sweep */}
      <div
        className={`absolute -inset-24 ${reducedMotion ? '' : 'bg-aurora-sweep'}`}
        style={{
          background: `conic-gradient(from 120deg at 50% 45%, transparent 0deg, ${tokens.glowPrimary} 80deg, transparent 175deg, ${tokens.glowSecondary} 255deg, ${tokens.glowTertiary} 320deg, transparent 360deg)`,
          filter: 'blur(72px)',
        }}
      />

      {/* Primary drifting glow driven by selected background color */}
      <div
        className={`absolute -top-36 -left-32 h-[38rem] w-[38rem] rounded-full blur-3xl transition-colors duration-700 ${
          reducedMotion ? '' : 'orb-drift-one'
        }`}
        style={{
          background: `radial-gradient(circle, ${tokens.glowPrimary} 0%, transparent 70%)`,
        }}
      />

      {/* Secondary Cherry Cola crimson/coral light */}
      <div
        className={`absolute top-1/3 -right-36 h-[40rem] w-[40rem] rounded-full blur-3xl transition-colors duration-700 ${
          reducedMotion ? '' : 'orb-drift-two'
        }`}
        style={{
          background: `radial-gradient(circle, ${tokens.glowSecondary} 0%, transparent 72%)`,
        }}
      />

      {/* Selective aqua / violet light node */}
      <div
        className="absolute -bottom-44 left-1/3 h-[34rem] w-[34rem] rounded-full blur-3xl transition-colors duration-700"
        style={{
          background: `radial-gradient(circle, ${tokens.glowTertiary} 0%, color-mix(in srgb, ${tokens.accentViolet} 20%, transparent) 45%, transparent 74%)`,
        }}
      />

      {/* Slowly scrolling biological wave ribbon */}
      <div className="absolute inset-x-0 bottom-0 h-44 opacity-25 overflow-hidden">
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className={`h-full w-[200%] ${reducedMotion ? '' : 'bg-wave-scroll'}`}
        >
          <path
            d="M0,96 C180,30 360,150 540,86 C720,22 900,140 1080,86 C1260,32 1350,120 1440,96 L1440,160 L0,160 Z"
            fill={`color-mix(in srgb, ${
              tokens.isLightBg ? tokens.accentBlood : tokens.accentCoral
            } ${tokens.isLightBg ? 12 : 34}%, transparent)`}
          />
          <path
            d="M0,118 C200,160 400,45 620,108 C840,170 1040,50 1260,110 C1350,132 1400,120 1440,118"
            fill="none"
            stroke={tokens.accentCoral}
            strokeWidth="1.6"
            strokeOpacity={tokens.isLightBg ? 0.22 : 0.42}
          />
        </svg>
      </div>

      {/* Animated drifting micro-cells & synaptic filament canvas */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />
      )}

      {/* Gentle pointer-following subtle atmospheric highlight */}
      {!reducedMotion && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(560px circle at var(--pointer-x) var(--pointer-y), ${
              tokens.isLightBg
                ? `color-mix(in srgb, ${tokens.accentBlood} 10%, transparent)`
                : `color-mix(in srgb, ${tokens.accentCoral} 12%, transparent)`
            }, transparent 68%)`,
          }}
        />
      )}
    </div>
  );
};
