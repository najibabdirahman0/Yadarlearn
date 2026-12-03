import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export type PageRoute = 'home' | 'our-story' | 'careers' | 'faq' | 'global-hubs' | 'contact' | 'get-started';

interface PageTransitionProps {
  transitionKey: number;
  onMidpoint: () => void;
  onComplete: () => void;
}

/**
 * Full-screen <canvas> V-chevron & golden-yellow square wipe transition
 * for YadaLearn route changes (~600ms total).
 */
export const PageTransition: React.FC<PageTransitionProps> = ({
  transitionKey,
  onMidpoint,
  onComplete,
}) => {
  const [active, setActive] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const midpointRef = useRef(onMidpoint);
  const completeRef = useRef(onComplete);
  midpointRef.current = onMidpoint;
  completeRef.current = onComplete;

  useEffect(() => {
    if (transitionKey === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      midpointRef.current();
      completeRef.current();
      return;
    }

    setActive(true);
  }, [transitionKey]);

  useEffect(() => {
    if (!active) return;

    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const state = { progress: 0 };
    let swapped = false;

    const draw = () => {
      const p = state.progress;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      if (p <= 0.55) {
        const t = p / 0.55;
        const easeT = 1 - Math.pow(1 - t, 3);

        // Pale cream backdrop
        ctx.fillStyle = '#FDF0B5';
        ctx.fillRect(0, 0, w, h * Math.min(1, easeT * 1.4));

        // Royal blue downward V-chevron sweeping from top
        const tipY = -h * 0.1 + easeT * (h * 1.45);
        const shoulderY = tipY - h * 0.85;
        ctx.fillStyle = '#2668FD';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(w, 0);
        ctx.lineTo(w, Math.max(0, shoulderY));
        ctx.lineTo(w * 0.5, tipY);
        ctx.lineTo(0, Math.max(0, shoulderY));
        ctx.closePath();
        ctx.fill();

        // Centered rotating golden-yellow square
        const maxDiag = Math.sqrt(w * w + h * h);
        const sqSize = easeT * maxDiag * 0.45;
        const angle = (-25 + easeT * 55) * (Math.PI / 180);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(angle);
        ctx.fillStyle = '#FDCB40';
        ctx.fillRect(-sqSize * 0.5, -sqSize * 0.5, sqSize, sqSize);
        ctx.restore();
      } else {
        const t = (p - 0.55) / 0.45;
        const easeT = 1 - Math.pow(1 - t, 2);

        ctx.fillStyle = '#2668FD';
        ctx.fillRect(0, 0, w, h);

        const maxDiag = Math.sqrt(w * w + h * h) * 1.3;
        const sqSize = maxDiag * (0.38 + easeT * 0.72);
        const angle = (30 + easeT * 20) * (Math.PI / 180);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(angle);
        ctx.fillStyle = '#FDCB40';
        ctx.fillRect(-sqSize * 0.5, -sqSize * 0.5, sqSize, sqSize);
        ctx.restore();
      }

      ctx.restore();
    };

    gsap.set(wrap, { opacity: 1 });
    draw();

    const tl = gsap.timeline({
      onComplete: () => {
        setActive(false);
        completeRef.current();
      },
    });

    tl.to(state, {
      progress: 1,
      duration: 0.4,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (!swapped && state.progress >= 0.55) {
          swapped = true;
          midpointRef.current();
        }
        draw();
      },
    }).to(wrap, {
      opacity: 0,
      duration: 0.24,
      ease: 'power2.out',
    });

    return () => {
      tl.kill();
    };
  }, [active, transitionKey]);

  if (!active) return null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      style={{ width: '100vw', height: '100vh' }}
      className="fixed top-0 left-0 z-[200] pointer-events-none"
    >
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} className="block" />
    </div>
  );
};
