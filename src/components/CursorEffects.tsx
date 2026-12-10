import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  color: string;
}

/**
 * Interactive molecular cursor animation + universal button hover spotlight tracker.
 * Automatically disables custom pointer replacement on touchscreens or reduced motion.
 */
export const CursorEffects: React.FC = () => {
  const { reducedMotion, tokens } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);
  const orbitalRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      setEnabled(false);
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let ringX = targetX;
    let ringY = targetY;
    let isHoveringButton = false;
    let isHoveringInteractive = false;
    let isPressed = false;
    let visible = false;
    let rafId = 0;

    const particles: Particle[] = [];
    const trailColors = [
      tokens.accentBlood,
      tokens.accentCoral,
      tokens.accentAqua,
      tokens.accentViolet,
    ];

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let lastSpawn = 0;
    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;

      document.documentElement.style.setProperty('--pointer-x', `${targetX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${targetY}px`);
      document.documentElement.style.setProperty(
        '--pointer-nx',
        ((targetX / window.innerWidth) * 2 - 1).toFixed(3)
      );
      document.documentElement.style.setProperty(
        '--pointer-ny',
        ((targetY / window.innerHeight) * 2 - 1).toFixed(3)
      );

      const el = e.target as HTMLElement | null;
      const hoveredBtn = el?.closest(
        'button, a.rs-btn-primary, a.rs-btn-secondary, header nav a, .rs-btn-hover'
      ) as HTMLElement | null;

      if (hoveredBtn) {
        const rect = hoveredBtn.getBoundingClientRect();
        const localX = ((targetX - rect.left) / Math.max(1, rect.width)) * 100;
        const localY = ((targetY - rect.top) / Math.max(1, rect.height)) * 100;
        hoveredBtn.style.setProperty('--btn-mx', `${localX.toFixed(1)}%`);
        hoveredBtn.style.setProperty('--btn-my', `${localY.toFixed(1)}%`);
      }

      isHoveringButton = Boolean(hoveredBtn);
      isHoveringInteractive = Boolean(
        hoveredBtn || el?.closest('a, input, select, textarea, [role="button"], label')
      );

      const now = performance.now();
      if (now - lastSpawn > (isHoveringButton ? 22 : 34) && particles.length < 44) {
        lastSpawn = now;
        particles.push({
          x: targetX,
          y: targetY,
          vx: (Math.random() - 0.5) * (isHoveringButton ? 1.25 : 0.85),
          vy: (Math.random() - 0.5) * 0.85 - 0.25,
          life: 1,
          size: isHoveringButton ? Math.random() * 3.8 + 2.2 : Math.random() * 3.0 + 1.6,
          color: isHoveringButton
            ? Math.random() > 0.45
                ? tokens.accentAqua
                : tokens.accentCoral
            : trailColors[Math.floor(Math.random() * trailColors.length)],
        });
      }
    };

    const onPointerDown = () => {
      isPressed = true;
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8;
        particles.push({
          x: targetX,
          y: targetY,
          vx: Math.cos(angle) * 2.2,
          vy: Math.sin(angle) * 2.2,
          life: 1,
          size: 3.4,
          color: i % 2 === 0 ? tokens.accentCoral : tokens.accentAqua,
        });
      }
    };

    const onPointerUp = () => {
      isPressed = false;
    };

    const onLeave = () => {
      visible = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const tick = () => {
      ringX += (targetX - ringX) * 0.17;
      ringY += (targetY - ringY) * 0.17;

      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${
          isPressed ? 0.72 : isHoveringButton ? 1.35 : 1
        })`;
        dotRef.current.style.backgroundColor = isHoveringButton
          ? tokens.accentAqua
          : tokens.accentCoral;
        dotRef.current.style.boxShadow = isHoveringButton
          ? `0 0 16px ${tokens.accentAqua}, 0 0 28px color-mix(in srgb, ${tokens.accentCoral} 70%, transparent)`
          : `0 0 12px ${tokens.accentBlood}`;
      }

      if (ringRef.current) {
        const scale = isPressed ? 0.82 : isHoveringButton ? 1.72 : isHoveringInteractive ? 1.42 : 1;
        ringRef.current.style.opacity = visible ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.borderColor = isHoveringButton
          ? `color-mix(in srgb, ${tokens.accentAqua} 92%, transparent)`
          : isHoveringInteractive
          ? `color-mix(in srgb, ${tokens.accentCoral} 90%, transparent)`
          : `color-mix(in srgb, ${tokens.accentCoral} 68%, transparent)`;
        ringRef.current.style.backgroundColor = isHoveringButton
          ? `color-mix(in srgb, ${tokens.accentAqua} 10%, transparent)`
          : 'transparent';
        ringRef.current.style.boxShadow = isHoveringButton
          ? `0 0 26px color-mix(in srgb, ${tokens.accentAqua} 45%, transparent), inset 0 0 14px color-mix(in srgb, ${tokens.accentCoral} 25%, transparent)`
          : isHoveringInteractive
          ? `0 0 20px color-mix(in srgb, ${tokens.accentCoral} 35%, transparent)`
          : `0 0 14px color-mix(in srgb, ${tokens.accentBlood} 25%, transparent)`;
      }

      if (orbitalRef.current) {
        orbitalRef.current.style.opacity = visible && isHoveringButton ? '1' : '0';
        orbitalRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
          isPressed ? 0.95 : 1.15
        })`;
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.028;
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = p.life * 0.68;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [
    reducedMotion,
    tokens.accentAqua,
    tokens.accentBlood,
    tokens.accentCoral,
    tokens.accentViolet,
  ]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* Rotating segmented orbital ring shown when hovering buttons */}
      <div
        ref={orbitalRef}
        className="fixed top-0 left-0 h-14 w-14 rounded-full transition-opacity duration-200"
        style={{ willChange: 'transform', opacity: 0 }}
      >
        <div
          className="h-full w-full rounded-full border border-dashed cursor-orbital-spin"
          style={{ borderColor: `color-mix(in srgb, ${tokens.accentCoral} 70%, transparent)` }}
        />
      </div>
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-9 w-9 rounded-full border-[1.5px] transition-[border-color,box-shadow,background-color] duration-200"
        style={{ willChange: 'transform', opacity: 0 }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2.5 w-2.5 rounded-full transition-colors duration-200"
        style={{ willChange: 'transform', opacity: 0 }}
      />
    </div>
  );
};
