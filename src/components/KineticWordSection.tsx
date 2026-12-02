import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProgramTrack } from '../data/yadalearnData';
import { LottieAnimation, LottieAnimationHandle } from './LottieAnimation';
import { FloatingCloudShape, ScallopedButton } from './ScallopedButton';
import { SplitScale } from './SplitScale';

gsap.registerPlugin(ScrollTrigger);

interface KineticWordSectionProps {
  activeTrackId?: ProgramTrack['id'];
  secondaryColor?: string;
  isCurtainReady?: boolean;
  onAboutClick: () => void;
}

interface KineticLetterDef {
  string: string;
  x: number;
  y: number;
  angle: number;
  index: number;
  weight?: number;
}

const KINETIC_SETS: Record<ProgramTrack['id'], { words: { letters: KineticLetterDef[] }[] }> = {
  languages: {
    words: [
      {
        letters: [
          { string: 's', x: -0.22, y: 0.09, angle: 27, index: 0, weight: 0.9 },
          { string: 'p', x: 0, y: -0.17, angle: 55, index: 2, weight: 1.2 },
          { string: 'e', x: -0.16, y: 0.17, angle: 0, index: 1, weight: 0.7 },
          { string: 'a', x: 0.04, y: -0.06, angle: -24, index: 4, weight: 1.1 },
          { string: 'k', x: -0.04, y: 0.04, angle: -51, index: 3, weight: 0.85 },
        ],
      },
      {
        letters: [
          { string: 'l', x: 0, y: 0, angle: -18, index: 0, weight: 0.9 },
          { string: 'e', x: 0, y: -0.22, angle: -67, index: 2, weight: 1.25 },
          { string: 'a', x: 0, y: 0.13, angle: 16, index: 1, weight: 0.8 },
          { string: 'r', x: 0, y: -0.09, angle: -17, index: 3, weight: 1.1 },
          { string: 'n', x: -0.09, y: 0.09, angle: 20, index: 4, weight: 0.75 },
        ],
      },
      {
        letters: [
          { string: 'g', x: 0, y: 0, angle: 16, index: 0, weight: 1.0 },
          { string: 'r', x: 0.3, y: 0.04, angle: -64, index: 2, weight: 0.85 },
          { string: 'o', x: 0, y: -0.26, angle: 0, index: 1, weight: 1.2 },
          { string: 'w', x: -0.09, y: 0.13, angle: -16, index: 3, weight: 0.9 },
        ],
      },
    ],
  },
  igcse: {
    words: [
      {
        letters: [
          { string: 's', x: -0.22, y: 0.09, angle: 27, index: 0, weight: 0.9 },
          { string: 't', x: -0.12, y: -0.14, angle: -14, index: 2, weight: 1.1 },
          { string: 'u', x: 0.04, y: 0.12, angle: 13, index: 1, weight: 0.8 },
          { string: 'd', x: -0.08, y: -0.1, angle: -34, index: 3, weight: 1.2 },
          { string: 'y', x: 0.1, y: 0.14, angle: 21, index: 4, weight: 0.85 },
        ],
      },
      {
        letters: [
          { string: 's', x: 0, y: 0, angle: -18, index: 0, weight: 0.9 },
          { string: 'o', x: 0, y: -0.22, angle: 0, index: 2, weight: 1.2 },
          { string: 'l', x: 0, y: 0.13, angle: 16, index: 1, weight: 0.8 },
          { string: 'v', x: 0, y: -0.09, angle: -27, index: 3, weight: 1.1 },
          { string: 'e', x: -0.09, y: 0.09, angle: 20, index: 4, weight: 0.8 },
        ],
      },
      {
        letters: [
          { string: 'p', x: -0.18, y: 0.09, angle: 27, index: 0, weight: 1.0 },
          { string: 'a', x: -0.1, y: -0.22, angle: 0, index: 2, weight: 1.2 },
          { string: 's', x: 0.08, y: 0.07, angle: -25, index: 1, weight: 0.9 },
          { string: 's', x: -0.12, y: 0.04, angle: 21, index: 3, weight: 0.8 },
        ],
      },
    ],
  },
  aoede: {
    words: [
      {
        letters: [
          { string: 't', x: -0.2, y: 0.09, angle: 22, index: 0, weight: 0.9 },
          { string: 'a', x: -0.12, y: -0.12, angle: -14, index: 2, weight: 1.1 },
          { string: 'l', x: 0.08, y: 0.08, angle: 16, index: 1, weight: 0.85 },
          { string: 'k', x: 0.14, y: -0.08, angle: -38, index: 3, weight: 1.2 },
        ],
      },
      {
        letters: [
          { string: 'a', x: 0, y: 0, angle: -18, index: 0, weight: 0.9 },
          { string: 's', x: 0.1, y: -0.22, angle: 24, index: 2, weight: 1.2 },
          { string: 'k', x: -0.08, y: 0.14, angle: -28, index: 1, weight: 0.85 },
        ],
      },
      {
        letters: [
          { string: 'r', x: 0, y: 0, angle: 16, index: 0, weight: 1.0 },
          { string: 'i', x: 0.2, y: 0.05, angle: -18, index: 2, weight: 0.85 },
          { string: 's', x: 0.12, y: -0.24, angle: 0, index: 1, weight: 1.2 },
          { string: 'e', x: -0.1, y: 0.13, angle: -16, index: 3, weight: 0.9 },
        ],
      },
    ],
  },
  hub: {
    words: [
      {
        letters: [
          { string: 'l', x: -0.1, y: 0.09, angle: 27, index: 0, weight: 0.9 },
          { string: 'i', x: 0, y: -0.22, angle: -14, index: 2, weight: 1.1 },
          { string: 'n', x: -0.14, y: 0.18, angle: 12, index: 1, weight: 0.8 },
          { string: 'k', x: 0, y: 0.06, angle: -42, index: 3, weight: 1.1 },
        ],
      },
      {
        letters: [
          { string: 'p', x: 0, y: 0.1, angle: -18, index: 0, weight: 0.9 },
          { string: 'l', x: 0.14, y: -0.04, angle: 13, index: 2, weight: 1.1 },
          { string: 'a', x: 0, y: 0.2, angle: -16, index: 1, weight: 0.8 },
          { string: 'n', x: -0.09, y: 0.09, angle: 20, index: 3, weight: 0.9 },
        ],
      },
      {
        letters: [
          { string: 'g', x: 0, y: 0, angle: 16, index: 0, weight: 1.0 },
          { string: 'r', x: 0.3, y: 0.04, angle: -64, index: 2, weight: 0.85 },
          { string: 'o', x: 0, y: -0.26, angle: 0, index: 1, weight: 1.2 },
          { string: 'w', x: -0.09, y: 0.13, angle: -16, index: 3, weight: 0.9 },
        ],
      },
    ],
  },
};

const KineticLetter: React.FC<{
  letter: KineticLetterDef;
  isVisible: boolean;
  isIn: boolean;
  delay?: number;
}> = ({ letter, isVisible, isIn, delay = 0.9 }) => {
  const outerPosRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const magnetRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<{ right: number; bottom: number; width: number; height: number }>({
    right: 0,
    bottom: 0,
    width: 0,
    height: 0,
  });
  const scrollYRef = useRef(0);
  const yPctRef = useRef(0);
  const magnetizedRef = useRef(false);

  // Set initial scale 0 and update bounds
  useEffect(() => {
    const scaleEl = scaleRef.current;
    const outerEl = outerPosRef.current;
    if (!scaleEl || !outerEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(scaleEl, { scale: isVisible ? 1 : 0 });
      return;
    }

    const measure = () => {
      const rect = outerEl.getBoundingClientRect();
      boxRef.current = {
        right: rect.right,
        bottom: rect.bottom + window.scrollY - yPctRef.current,
        width: rect.width,
        height: rect.height,
      };
    };

    const timer = window.setTimeout(measure, 400);
    window.addEventListener('resize', measure);

    const st = ScrollTrigger.create({
      trigger: outerEl,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const nextY = 20 * self.progress * (letter.weight || 1);
        yPctRef.current = nextY;
        if (floatRef.current) {
          gsap.to(floatRef.current, { yPercent: nextY, duration: 0.2, overwrite: 'auto' });
        }
      },
    });

    const onScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
      st.kill();
    };
  }, [letter.weight, isVisible]);

  // Pop in / out when active word cycles (matching exact `us` GSAP springs)
  useEffect(() => {
    const scaleEl = scaleRef.current;
    if (!scaleEl) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(scaleEl, { scale: isVisible ? 1 : 0 });
      return;
    }

    gsap.killTweensOf(scaleEl);
    if (isVisible) {
      gsap.to(scaleEl, {
        scale: 1,
        delay: letter.index * 0.1 + delay,
        duration: 1.2,
        ease: 'elastic.out(1.2, 0.8)',
      });
    } else {
      gsap.to(scaleEl, {
        scale: 0,
        delay: letter.index * 0.1,
        ease: 'elastic.in(1.2, 0.8)',
        duration: 0.5,
      });
    }
  }, [isVisible, letter.index, delay]);

  // Magnetic cursor attract when visible & in view (matching `ss` callback in `us`)
  useEffect(() => {
    if (!isIn || !isVisible) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onMove = (e: PointerEvent) => {
      const el = magnetRef.current;
      const box = boxRef.current;
      if (!el || !box.width) return;

      const cx = box.right - 0.5 * box.width;
      const cy = box.bottom - 0.5 * box.height;
      const diag = 0.7 * Math.sqrt(box.height * box.height + box.width * box.width);
      const dx = e.clientX - cx;
      const dy = e.clientY + scrollYRef.current - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < diag) {
        magnetizedRef.current = true;
        gsap.to(el, { x: 0.1 * dx, y: 0.1 * dy, duration: 1.2, ease: 'none' });
      } else if (magnetizedRef.current) {
        magnetizedRef.current = false;
        gsap.killTweensOf(el);
        gsap.to(el, { x: 0, y: 0, ease: 'elastic.out(1, 1)', duration: 2 });
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [isIn, isVisible]);

  return (
    <div className="relative text-big z-20 select-none">
      <div ref={floatRef}>
        <div
          ref={outerPosRef}
          style={{
            transform: `translate(${letter.x * 100}%, ${letter.y * 100}%) rotate(${letter.angle}deg)`,
          }}
        >
          <div ref={scaleRef} style={{ transform: 'scale(0)' }} className="will-change-transform">
            <div ref={magnetRef} className="leading-none will-change-transform">
              {letter.string}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Exact Reference `LineImage0to3` (`LineImage-CgTZ4Avg.js` component `j` + `A` wrapper):
 * - Diagonal animated clipPath polygon scrub from `0% 20%, 0% 80%, 100% 80%, 100% 0%`
 *   to `0% 0%, 0% 90%, 100% 100%, 100% 0%`
 * - Bottom WebP (`illu-0-to-3-bg.webp`), 4 layered Lotties (`castle.json`, `teddy-car.json`,
 *   `cotillon.json`, `worm.json`), foreground SVG clouds + line-art WebP (`illu-0-to-3.webp`) +
 *   right parallax landmark group (`clip5_666_6851`).
 */
const LineImageScene: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const sceneRef = useRef<HTMLDivElement>(null);
  const castleParallaxRef = useRef<HTMLDivElement>(null);
  const rightParallaxRef = useRef<SVGGElement>(null);

  const castleRef = useRef<LottieAnimationHandle>(null);
  const teddyRef = useRef<LottieAnimationHandle>(null);
  const cotillonRef = useRef<LottieAnimationHandle>(null);
  const wormRef = useRef<LottieAnimationHandle>(null);

  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        gsap.fromTo(
          el,
          { clipPath: 'polygon(0% 20%, 0% 80%, 100% 80%, 100% 0%)' },
          {
            clipPath: 'polygon(0% 0%, 0% 90%, 100% 100%, 100% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        gsap.set('.line-image-illu-group', { scale: 0, transformOrigin: 'center center' });
        gsap.to('.line-image-illu-group', {
          scale: 1,
          ease: 'elastic.out(1.1, 1)',
          duration: 1,
          delay: 0.25,
          stagger: 0.1,
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            end: 'bottom top',
            toggleActions: 'play reverse play reverse',
          },
        });

        if (castleParallaxRef.current) {
          gsap.fromTo(
            castleParallaxRef.current,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        if (rightParallaxRef.current) {
          gsap.fromTo(
            rightParallaxRef.current,
            { yPercent: -12 },
            {
              yPercent: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }

      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onEnter: () => setIsInView(true),
        onEnterBack: () => setIsInView(true),
        onLeave: () => setIsInView(false),
        onLeaveBack: () => setIsInView(false),
      });
    }, sceneRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const handles = [castleRef.current, teddyRef.current, cotillonRef.current, wormRef.current];

    const sync = async () => {
      await Promise.all(handles.map((h) => h?.ready));
      if (cancelled) return;
      handles.forEach((h) => (isInView ? h?.play() : h?.stop()));
    };

    sync();
    return () => {
      cancelled = true;
      handles.forEach((h) => h?.stop());
    };
  }, [isInView]);

  return (
    <div className="relative -mt-[5%] z-10 w-full max-lg:h-[120vw] max-lg:flex max-lg:justify-center overflow-x-clip before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-full before:h-[50%] before:bg-[#f3efe0]">
      <div
        ref={sceneRef}
        className="h-full w-auto shrink-0 grow-1 lg:w-full lg:h-auto relative"
      >
        {/* Base Photographic Background SVG */}
        <svg
          aria-hidden="true"
          className="relative top-0 left-0 w-auto h-full lg:w-full lg:h-auto"
          width="2268"
          height="1713"
          viewBox="0 0 2268 1713"
          fill="none"
        >
          <defs>
            <clipPath id={`clip0-${uid}`}>
              <rect width="2268" height="1713" fill="white" />
            </clipPath>
          </defs>
          <g clipPath={`url(#clip0-${uid})`}>
            <image
              width="2268"
              height="1713"
              preserveAspectRatio="none"
              href="/assets/svg/photo/illu-0-to-3-bg.webp"
            />
          </g>
        </svg>

        {/* Layer 1: Exact Reference Castle Lottie (`top-[14%] left-[43%] w-[39%]`) */}
        <div ref={castleParallaxRef} className="absolute top-[14%] left-[43%] w-[39%] z-10">
          <LottieAnimation
            ref={castleRef}
            path="/assets/lottie/0Program1/castle.json"
            renderer="svg"
            loop
            className="line-image-illu-group w-full h-auto opacity-100 pointer-events-none lottie-clean"
          />
        </div>

        {/* Layer 2: Exact Reference Rolling Vehicle Lottie (`bottom-[0%] left-[-11%] w-[74%] z-[14]`) */}
        <LottieAnimation
          ref={teddyRef}
          path="/assets/lottie/0Program1/teddy-car.json"
          renderer="svg"
          loop
          className="line-image-illu-group absolute bottom-[0%] left-[-11%] w-[74%] h-auto z-[14] opacity-100 pointer-events-none lottie-clean"
        />

        {/* Layer 3: Exact Reference Confetti / Cotillon Lottie (`bottom-[15%] left-[49%] w-[22%] z-[14]`) */}
        <LottieAnimation
          ref={cotillonRef}
          path="/assets/lottie/0Program1/cotillon.json"
          renderer="svg"
          loop
          className="line-image-illu-group absolute bottom-[15%] left-[49%] w-[22%] h-auto z-[14] opacity-100 pointer-events-none lottie-clean"
        />

        {/* Layer 4: Exact Reference Worm Lottie (`bottom-[23%] left-[50%] w-[45%] z-10`) */}
        <LottieAnimation
          ref={wormRef}
          path="/assets/lottie/0Program1/worm.json"
          renderer="svg"
          loop
          className="line-image-illu-group absolute bottom-[23%] left-[50%] w-[45%] h-auto z-10 opacity-100 pointer-events-none lottie-clean"
        />

        {/* Foreground Line Art, Photo Cutout (`illu-0-to-3.webp`), Clouds & Pinwheel (`z-[12]`) */}
        <svg
          aria-hidden="true"
          className="absolute top-0 left-0 w-auto h-full z-[12] lg:w-full lg:h-auto pointer-events-none"
          width="2268"
          height="1713"
          viewBox="0 0 2268 1713"
          fill="none"
        >
          <defs>
            <clipPath id={`clip-fg-${uid}`}>
              <rect width="2268" height="1713" fill="white" />
            </clipPath>
            <clipPath id={`clip3-${uid}`}>
              <rect width="314" height="154" fill="white" transform="translate(701 566)" />
            </clipPath>
            <clipPath id={`clip4-${uid}`}>
              <rect width="440" height="216" fill="white" transform="translate(1524 76)" />
            </clipPath>
            <clipPath id={`clip5-${uid}`}>
              <rect width="365" height="389" fill="white" transform="translate(1878 1000.08)" />
            </clipPath>
          </defs>
          <g clipPath={`url(#clip-fg-${uid})`}>
            {/* Left White Cloud */}
            <g className="line-image-illu-group" clipPath={`url(#clip3-${uid})`}>
              <path
                d="M815.057 720C844.715 720 868.744 685.522 868.744 643.011C868.744 600.501 844.715 566 815.057 566C785.398 566 761.37 600.478 761.37 643.011C761.37 685.545 785.421 720 815.057 720Z"
                fill="white"
              />
              <path
                d="M905.062 720C934.721 720 958.75 685.522 958.75 643.011C958.75 600.501 934.721 566 905.062 566C875.404 566 851.375 600.478 851.375 643.011C851.375 685.545 875.427 720 905.062 720Z"
                fill="white"
              />
              <path
                d="M977.515 696.794C998.225 696.794 1015 672.698 1015 642.989C1015 613.28 998.225 589.184 977.515 589.184C956.804 589.184 940.03 613.28 940.03 642.989C940.03 672.698 956.804 696.794 977.515 696.794Z"
                fill="white"
              />
              <path
                d="M738.485 696.794C759.196 696.794 775.97 672.698 775.97 642.989C775.97 613.28 759.196 589.184 738.485 589.184C717.774 589.184 701 613.28 701 643.012C701 672.744 717.774 696.817 738.485 696.817V696.794Z"
                fill="white"
              />
            </g>

            {/* Panoramic Foreground Photographic & Illustrated Cutout Overlay */}
            <image
              width="2268"
              height="1713"
              preserveAspectRatio="none"
              href="/assets/svg/photo/illu-0-to-3.webp"
            />

            {/* Top-Right White Cloud */}
            <g className="line-image-illu-group" clipPath={`url(#clip4-${uid})`}>
              <path
                d="M1683.82 292C1725.38 292 1759.07 243.648 1759.07 184.012C1759.07 124.375 1725.38 76 1683.82 76C1642.26 76 1608.58 124.352 1608.58 184.012C1608.58 243.672 1642.26 292 1683.82 292Z"
                fill="white"
              />
              <path
                d="M1809.96 292C1851.52 292 1885.21 243.648 1885.21 184.012C1885.21 124.375 1851.52 76 1809.96 76C1768.4 76 1734.71 124.352 1734.71 184.012C1734.71 243.672 1768.4 292 1809.96 292Z"
                fill="white"
              />
              <path
                d="M1911.46 259.46C1940.47 259.46 1964 225.677 1964 184.011C1964 142.346 1940.47 108.539 1911.46 108.539C1882.46 108.539 1858.92 142.322 1858.92 184.011C1858.92 225.7 1882.46 259.46 1911.46 259.46Z"
                fill="white"
              />
              <path
                d="M1576.54 259.46C1605.55 259.46 1629.08 225.677 1629.08 184.011C1629.08 142.346 1605.55 108.539 1576.54 108.539C1547.53 108.539 1524 142.322 1524 184.011C1524 225.7 1547.53 259.46 1576.54 259.46Z"
                fill="white"
              />
            </g>

            {/* Right Botanical & Umbrella Accent Cluster */}
            <g ref={rightParallaxRef} className="line-image-illu-group" clipPath={`url(#clip5-${uid})`}>
              <path
                d="M2063.47 1266.42C2063.47 1223.54 2021.95 1175.17 1970.74 1175.17C1919.54 1175.17 1878 1223.54 1878 1266.42"
                fill="#006AFF"
              />
              <path
                d="M1970.72 1291.63C2021.93 1291.63 2063.44 1280.34 2063.44 1266.42C2063.44 1252.5 2021.93 1241.22 1970.72 1241.22C1919.51 1241.22 1878 1252.5 1878 1266.42C1878 1280.34 1919.51 1291.63 1970.72 1291.63Z"
                fill="#FDCB40"
              />
              <path
                d="M1934.78 1389.08H2006.91L1993.87 1259.8H1947.82L1934.78 1389.08Z"
                fill="#701314"
              />
              <path d="M2120.84 1101.24H2101.39V1384.4H2120.84V1101.24Z" fill="#61D4D1" />
              <path
                d="M2105.05 1171.6L2041.67 1079.5C2023.15 1052.58 1983.1 1053.51 1965.83 1081.25C1949.11 1108.12 1964.39 1143.39 1995.4 1149.63L2105.03 1171.62L2105.05 1171.6Z"
                fill="#5AC2C3"
              />
              <path
                d="M2112.43 1215.61L2169.07 1133.29C2185.62 1109.23 2221.43 1110.06 2236.85 1134.84C2251.8 1158.85 2238.16 1190.38 2210.41 1195.96L2112.43 1215.61Z"
                fill="#5AC2C3"
              />
              <path
                d="M2108.92 1119.65C2141.94 1119.65 2168.72 1092.88 2168.72 1059.86C2168.72 1026.85 2141.94 1000.08 2108.92 1000.08C2075.89 1000.08 2049.12 1026.85 2049.12 1059.86C2049.12 1092.88 2075.89 1119.65 2108.92 1119.65Z"
                fill="#FDCB40"
              />
              <path
                d="M2108.92 1085.14C2122.88 1085.14 2134.2 1073.82 2134.2 1059.86C2134.2 1045.91 2122.88 1034.59 2108.92 1034.59C2094.95 1034.59 2083.64 1045.91 2083.64 1059.86C2083.64 1073.82 2094.95 1085.14 2108.92 1085.14Z"
                fill="#FF2700"
              />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
};

/**
 * Exact `M_` + `qo` + `us` + `LineImage` section from Program-cwZ2VYOt.js & LineImage-CgTZ4Avg.js:
 * - Two floating pure-white clouds with weights 0.2 & 1.5
 * - Vermilion condensed `title-3` statement + yellow morphing `Cta`
 * - Single overlapping cycling word container (`w-full relative`) that swaps words every 3 seconds
 * - Multi-layered LineImage0to3 illustration bridging into `#f3efe0` beige
 */
export const KineticWordSection: React.FC<KineticWordSectionProps> = ({
  activeTrackId = 'languages',
  secondaryColor = '#fff2b7',
  isCurtainReady = true,
  onAboutClick,
}) => {
  const words = KINETIC_SETS[activeTrackId].words;
  const stageRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const [activeWordIdx, setActiveWordIdx] = useState<number>(-1);
  const [isInView, setIsInView] = useState(false);

  const scheduleNext = useCallback(
    (delaySec: number) => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setActiveWordIdx((prev) => (prev + 1) % words.length);
        scheduleNext(3);
      }, delaySec * 1000);
    },
    [words.length]
  );

  useEffect(() => {
    setActiveWordIdx(-1);
    if (!stageRef.current) return;

    const st = ScrollTrigger.create({
      trigger: stageRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => setIsInView(self.isActive),
      onEnter: () => scheduleNext(0.1),
      onEnterBack: () => scheduleNext(0.1),
      onLeave: () => {
        if (timerRef.current) window.clearTimeout(timerRef.current);
      },
      onLeaveBack: () => {
        if (timerRef.current) window.clearTimeout(timerRef.current);
      },
    });

    return () => {
      st.kill();
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [activeTrackId, scheduleNext]);

  return (
    <section
      aria-label="YadaLearn Mission"
      style={{ backgroundColor: secondaryColor }}
      className="relative z-40 flex flex-col items-center justify-center overflow-x-clip transition-colors duration-700"
    >
      {/* Top 2 Pure White Parallax Clouds */}
      <FloatingCloudShape
        variant={1}
        weight={0.2}
        className="absolute -top-[12.0625rem] right-[17.9375rem]"
      />
      <FloatingCloudShape
        variant={1}
        weight={1.5}
        className="absolute top-[24.0625rem] left-[8.125rem]"
      />

      {/* Centered Vermilion Title + Yellow Morphing CTA */}
      <div className="flex flex-col items-center justify-center mb-[8.1875rem] relative z-30">
        <SplitScale
          as="h3"
          mode="words"
          ready={isCurtainReady}
          lines={[
            'Study smarter, no cap.',
            'Live tutors plus 24/7',
            'Aoede voice mentoring',
            'built for real glow-ups.',
          ]}
          className="title-3 w-full max-lg:px-5 lg:max-w-[58.75rem] text-center mb-10 text-[#fd4401]"
        />
        <ScallopedButton variant="cta-yellow" ready={isCurtainReady} onClick={onAboutClick}>
          About YadaLearn
        </ScallopedButton>
      </div>

      {/* Overlapping Cycling `.text-big` Letters (`qo`) */}
      <div ref={stageRef} className="w-full relative min-h-[16rem] lg:min-h-[38rem]">
        {words.map((word, wIdx) => (
          <div
            key={`${activeTrackId}-${wIdx}`}
            className={`${
              wIdx === 0 ? 'relative' : 'absolute'
            } top-0 left-0 w-full h-full text-center flex items-center justify-center`}
          >
            {word.letters.map((letter) => (
              <KineticLetter
                key={`${activeTrackId}-${wIdx}-${letter.string}-${letter.index}`}
                letter={letter}
                isVisible={activeWordIdx === wIdx}
                isIn={isInView}
                delay={words.length > 1 ? 0.55 : 0}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Exact Layered LineImage Scene Bridging Into #f3efe0 Beige */}
      <LineImageScene />
    </section>
  );
};
