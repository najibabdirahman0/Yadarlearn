import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitScaleProps {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  mode?: 'lines' | 'words';
  delay?: number;
  ready?: boolean;
  style?: React.CSSProperties;
}

/**
 * GSAP ScrollTrigger typography reveal mirroring the reference SplitScale component:
 * Each word/line scales vertically from bottom center with an elastic spring (elastic.out(1.2, 0.8))
 * and generous vertical clearance so wrapped condensed lines never overlap.
 */
export const SplitScale: React.FC<SplitScaleProps> = ({
  lines,
  className = '',
  as: Tag = 'h2',
  mode = 'words',
  delay = 0,
  ready = true,
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const lineNodes = el.querySelectorAll<HTMLElement>('[data-split-line]');
      const unitNodes = el.querySelectorAll<HTMLElement>('[data-split-unit]');

      gsap.set(unitNodes, { transformOrigin: 'bottom center', scaleY: 0, y: '115%' });
      if (!ready) return;

      ScrollTrigger.create({
        trigger: el,
        start: 'top 92%',
        end: 'bottom top',
        onEnter: () => {
          if (mode === 'words') {
            lineNodes.forEach((line, lineIdx) => {
              const words = line.querySelectorAll<HTMLElement>('[data-split-unit]');
              gsap.killTweensOf(words);
              gsap.fromTo(
                words,
                { scaleY: 0, y: '115%' },
                {
                  scaleY: 1,
                  y: 0,
                  ease: 'elastic.out(1.2, 0.8)',
                  duration: 1,
                  stagger: 0.08,
                  delay: delay + lineIdx * 0.09,
                }
              );
            });
          } else {
            gsap.killTweensOf(unitNodes);
            gsap.fromTo(
              unitNodes,
              { scaleY: 0, y: '115%' },
              {
                scaleY: 1,
                y: 0,
                ease: 'elastic.out(1.2, 0.8)',
                duration: 1,
                stagger: 0.1,
                delay,
              }
            );
          }
        },
        onEnterBack: () => {
          gsap.killTweensOf(unitNodes);
          gsap.to(unitNodes, {
            scaleY: 1,
            y: 0,
            ease: 'elastic.out(1.2, 0.8)',
            duration: 0.9,
            stagger: 0.06,
          });
        },
        onLeaveBack: () => {
          gsap.killTweensOf(unitNodes);
          gsap.to(unitNodes, {
            scaleY: 0,
            y: '115%',
            ease: 'expo.out',
            duration: 0.6,
            stagger: 0.04,
          });
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [lines, mode, delay, ready]);

  return (
    <div ref={containerRef} className="overflow-visible">
      <Tag className={className} style={style}>
        {lines.map((line, lIdx) => (
          <span
            key={`${line}-${lIdx}`}
            data-split-line
            className="block py-[0.04em]"
          >
            {mode === 'words' ? (
              line.split(' ').map((word, wIdx, arr) => (
                <React.Fragment key={`${word}-${wIdx}`}>
                  <span
                    data-split-unit
                    className="inline-block will-change-transform whitespace-nowrap"
                  >
                    {word}
                  </span>
                  {wIdx < arr.length - 1 ? ' ' : ''}
                </React.Fragment>
              ))
            ) : (
              <span
                data-split-unit
                className="inline-block will-change-transform"
              >
                {line}
              </span>
            )}
          </span>
        ))}
      </Tag>
    </div>
  );
};
