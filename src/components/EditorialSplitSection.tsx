import React, { useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MaskImageConfig, ProgramTrack, TRACK_MASK_IMAGES } from '../data/yadalearnData';
import { LottieAnimation, LottieAnimationHandle } from './LottieAnimation';
import { ScallopedButton } from './ScallopedButton';
import { SplitScale } from './SplitScale';

gsap.registerPlugin(ScrollTrigger);

interface EditorialSplitSectionProps {
  activeTrackId?: ProgramTrack['id'];
  isCurtainReady?: boolean;
  onExploreTutors: () => void;
}

interface BurstSticker {
  id: 'sun' | 'butterfly' | 'balloon';
  x: number;
  y: number;
  angle: number;
}

const INITIAL_STICKERS: BurstSticker[] = [
  { id: 'sun', x: 0, y: 76, angle: 0 },
  { id: 'butterfly', x: 63, y: 36, angle: 18 },
  { id: 'balloon', x: 63, y: 36, angle: -13 },
];

const MASK_PRESETS = {
  small: {
    svg: { width: 562, height: 530 },
    rect1: { x: 0, y: 0, width: 338, height: 371, rx: 10, ry: 10, angle: -6 },
    rect2: { x: 224, y: 159, width: 338, height: 371, rx: 10, ry: 10, angle: 10 },
  },
};

/**
 * Exact Reference `MaskImage` (`MaskImage.js`):
 * Renders the photographic program description image inside two tilted, rounded clipPath frames
 * with GSAP scroll-scrubbed opposite rotations and elastic scale reveal.
 */
const MaskImageCard: React.FC<{ image: MaskImageConfig; className?: string }> = ({
  image,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef<SVGSVGElement>(null);
  const rect1Ref = useRef<SVGRectElement>(null);
  const rect2Ref = useRef<SVGRectElement>(null);

  const preset = MASK_PRESETS.small;
  const viewW = preset.svg.width * 1.2;
  const viewH = preset.svg.height * 1.2;
  const padX = preset.svg.width * 0.1;
  const padY = preset.svg.height * 0.1;

  const aspect = image.width / Math.max(1, image.height);
  const scale = image.scale || 1;
  const imgX = image.x || 0;
  const imgY = image.y || 0;
  let drawW: number;
  let drawH: number;
  if (aspect > 1) {
    drawH = viewH * scale;
    drawW = drawH * aspect;
  } else {
    drawW = viewW * scale;
    drawH = drawW / aspect;
  }

  useEffect(() => {
    const svgEl = svgRef.current;
    const r1 = rect1Ref.current;
    const r2 = rect2Ref.current;
    if (!svgEl || !r1 || !r2) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(r1, { rotate: preset.rect1.angle, scale: 1, transformOrigin: 'center center' });
      gsap.set(r2, { rotate: preset.rect2.angle, scale: 1, transformOrigin: 'center center' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [r1, r2],
        {
          rotate: (idx: number) => (idx === 0 ? -preset.rect1.angle : -preset.rect2.angle),
          transformOrigin: 'center center',
        },
        {
          rotate: (idx: number) => (idx === 0 ? preset.rect1.angle : preset.rect2.angle),
          transformOrigin: 'center center',
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: {
            trigger: svgEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        [r1, r2],
        { scale: 0, transformOrigin: 'center center' },
        {
          scale: 1,
          ease: 'elastic.out(1.2, 0.8)',
          duration: 1.2,
          stagger: 0.1,
          transformOrigin: 'center center',
          scrollTrigger: {
            trigger: svgEl,
            start: 'top bottom',
            end: 'bottom top',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }, svgRef);

    return () => ctx.revert();
  }, [image.href, preset.rect1.angle, preset.rect2.angle]);

  return (
    <svg
      ref={svgRef}
      width={viewW}
      height={viewH}
      viewBox={`0 0 ${viewW} ${viewH}`}
      fill="none"
      aria-hidden="true"
      className={`w-[37.9375rem] h-auto ${className}`}
    >
      <defs>
        <clipPath id={`mask-clip-${uid}`}>
          <rect
            ref={rect1Ref}
            x={preset.rect1.x + padX}
            y={preset.rect1.y + padY}
            width={preset.rect1.width}
            height={preset.rect1.height}
            rx={preset.rect1.rx}
            ry={preset.rect1.ry}
            style={{ transformBox: 'fill-box' }}
          />
          <rect
            ref={rect2Ref}
            x={preset.rect2.x + padX}
            y={preset.rect2.y + padY}
            width={preset.rect2.width}
            height={preset.rect2.height}
            rx={preset.rect2.rx}
            ry={preset.rect2.ry}
            style={{ transformBox: 'fill-box' }}
          />
        </clipPath>
      </defs>
      <image
        x={imgX}
        y={imgY}
        width={drawW}
        height={drawH}
        href={image.href}
        clipPath={`url(#mask-clip-${uid})`}
      />
    </svg>
  );
};

/**
 * Exact Reference `BigScene` (`d2` + `x2` from `Program-cwZ2VYOt.js`):
 * - `/assets/lottie/0Program1/bigscene.json` (`bottom-[-20%] left-[-0.5%] w-[100%]`)
 * - `/assets/lottie/0Program1/train.json` (`bottom-[0%] left-[2.5%] w-[28%]`, parallax `-0.2`)
 * - `/assets/lottie/0Program1/star.json` (`top-[4.5%] left-[-2.5%] w-[28%]`, parallax `0.2`)
 * - Foreground SVG (`1452x1025`) with crisp pure-white foreground cloud clusters
 */
const BigSceneIllustration: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trainParallaxRef = useRef<HTMLDivElement>(null);
  const starParallaxRef = useRef<HTMLDivElement>(null);

  const bigSceneRef = useRef<LottieAnimationHandle>(null);
  const trainRef = useRef<LottieAnimationHandle>(null);
  const starRef = useRef<LottieAnimationHandle>(null);

  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        if (trainParallaxRef.current) {
          gsap.fromTo(
            trainParallaxRef.current,
            { yPercent: 20 },
            {
              yPercent: -20,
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

        if (starParallaxRef.current) {
          gsap.fromTo(
            starParallaxRef.current,
            { yPercent: -20 },
            {
              yPercent: 20,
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
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const handles = [bigSceneRef.current, trainRef.current, starRef.current];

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
    <div ref={wrapRef} className="w-[95%] h-auto overflow-x-clip relative z-50 mx-auto">
      <LottieAnimation
        ref={bigSceneRef}
        path="/assets/lottie/0Program1/bigscene.json"
        renderer="svg"
        loop
        className="w-[100%] h-auto absolute bottom-[-20%] left-[-0.5%] z-10 opacity-100 pointer-events-none lottie-clean"
      />

      <div
        ref={trainParallaxRef}
        className="absolute bottom-[0%] left-[2.5%] w-[28%] h-auto z-10 opacity-100 pointer-events-none lottie-clean"
      >
        <LottieAnimation
          ref={trainRef}
          path="/assets/lottie/0Program1/train.json"
          renderer="svg"
          loop
          className="w-full h-auto"
        />
      </div>

      <div
        ref={starParallaxRef}
        className="absolute top-[4.5%] left-[-2.5%] w-[28%] h-auto z-10 opacity-100 pointer-events-none lottie-clean"
      >
        <LottieAnimation
          ref={starRef}
          path="/assets/lottie/0Program1/star.json"
          renderer="svg"
          loop
          className="w-full h-auto"
        />
      </div>

      <svg
        aria-hidden="true"
        className="w-full h-auto relative z-[12] pointer-events-none"
        width="1452"
        height="1025"
        viewBox="0 0 1452 1025"
        fill="none"
      >
        <path
          d="M104.924 591.534C132.082 591.534 154.097 559.874 154.097 520.816C154.097 481.757 132.082 450.087 104.924 450.087C77.7669 450.087 55.7515 481.747 55.7515 520.816C55.7515 559.884 77.7669 591.534 104.924 591.534Z"
          fill="white"
        />
        <path
          d="M187.364 591.534C214.521 591.534 236.537 559.874 236.537 520.816C236.537 481.757 214.521 450.087 187.364 450.087C160.206 450.087 138.191 481.747 138.191 520.816C138.191 559.884 160.206 591.534 187.364 591.534Z"
          fill="white"
        />
        <path
          d="M253.711 570.228C272.671 570.228 288.047 548.103 288.047 520.816C288.047 493.529 272.671 471.394 253.711 471.394C234.75 471.394 219.375 493.519 219.375 520.816C219.375 548.113 234.75 570.228 253.711 570.228Z"
          fill="white"
        />
        <path
          d="M34.8141 570.228C53.7744 570.228 69.1503 548.103 69.1503 520.816C69.1503 493.529 53.7744 471.394 34.8141 471.394C15.8539 471.394 0.478027 493.519 0.478027 520.816C0.478027 548.113 15.8539 570.228 34.8141 570.228Z"
          fill="white"
        />
        <path
          d="M993.26 742.258C1014.82 742.258 1032.29 717.157 1032.29 686.186C1032.29 655.215 1014.82 630.114 993.26 630.114C971.704 630.114 954.231 655.225 954.231 686.186C954.231 717.147 971.704 742.258 993.26 742.258Z"
          fill="white"
        />
        <path
          d="M1058.64 742.258C1080.19 742.258 1097.67 717.157 1097.67 686.186C1097.67 655.215 1080.19 630.114 1058.64 630.114C1037.08 630.114 1019.61 655.225 1019.61 686.186C1019.61 717.147 1037.08 742.258 1058.64 742.258Z"
          fill="white"
        />
        <path
          d="M1111.3 725.355C1126.35 725.355 1138.55 707.823 1138.55 686.187C1138.55 664.551 1126.35 647.019 1111.3 647.019C1096.24 647.019 1084.03 664.551 1084.03 686.187C1084.03 707.823 1096.24 725.355 1111.3 725.355Z"
          fill="white"
        />
        <path
          d="M937.628 725.355C952.684 725.355 964.895 707.823 964.895 686.187C964.895 664.551 952.684 647.019 937.628 647.019C922.571 647.019 910.371 664.551 910.371 686.187C910.371 707.823 922.581 725.355 937.628 725.355Z"
          fill="white"
        />
      </svg>
    </div>
  );
};

export const EditorialSplitSection: React.FC<EditorialSplitSectionProps> = ({
  activeTrackId = 'languages',
  isCurtainReady = true,
  onExploreTutors,
}) => {
  const titleBoxRef = useRef<HTMLDivElement>(null);
  const stickerScaleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stickerParallaxRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [stickers, setStickers] = useState<BurstSticker[]>(INITIAL_STICKERS);
  const cycleRef = useRef(0);

  const maskImage = TRACK_MASK_IMAGES[activeTrackId];

  useEffect(() => {
    const el = titleBoxRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const validScales = stickerScaleRefs.current.filter(Boolean);
      const validParallax = stickerParallaxRefs.current.filter(Boolean);

      gsap.fromTo(
        validScales,
        { scale: 0 },
        {
          scale: 1,
          delay: 0.4,
          ease: 'elastic.out(1.2, 0.8)',
          duration: 1,
          stagger: 0.2,
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      gsap.fromTo(
        validParallax,
        { yPercent: -20 },
        {
          yPercent: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Continuous subtle SVG loops on the 3 playful stickers
      gsap.to('.sticker-sun-inner', {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 28,
        repeat: -1,
        ease: 'none',
      });
      gsap.to('.sticker-butterfly-inner', {
        scaleX: 0.74,
        y: -4,
        transformOrigin: '50% 50%',
        duration: 0.9,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
      gsap.to('.sticker-balloon-inner', {
        rotation: 7,
        y: -6,
        transformOrigin: '50% 90%',
        duration: 2.3,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
    }, el.closest('section') || el);

    return () => ctx.revert();
  }, []);

  const handleHeadlineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = titleBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const xPct = Math.max(4, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(4, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));
    const idx = cycleRef.current % stickers.length;

    setStickers((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, x: xPct, y: yPct } : item))
    );

    const target = stickerScaleRefs.current[idx];
    if (target) {
      gsap.killTweensOf(target);
      gsap.fromTo(
        target,
        { scale: 0 },
        {
          scale: 1,
          duration: 1,
          ease: 'elastic.out(1.2, 0.8)',
        }
      );
    }
    cycleRef.current += 1;
  };

  return (
    <section
      aria-label="Every Lesson Builds Mastery"
      className="relative z-50 bg-[#f3efe0] overflow-x-clip pt-[5rem] lg:pt-[8rem]"
    >
      {/* Exact Reference `.grid-full` 12-col Editorial Layout with pb-117 clearance for MaskImage */}
      <div className="bg-[#f3efe0] grid-full relative z-40 pb-[24rem] lg:pb-[29.25rem]">
        <div className="col-start-1 lg:col-start-2 col-span-12 lg:col-span-5 max-lg:mb-[3.75rem]">
          <div
            ref={titleBoxRef}
            onClick={handleHeadlineClick}
            title="Click anywhere on the headline to bounce YadaLearn stickers"
            className="relative cursor-pointer select-none"
          >
            <SplitScale
              as="h2"
              mode="lines"
              ready={isCurtainReady}
              lines={['Every', 'Lesson', 'Hits', 'Different']}
              className="title-1 text-[#fd4401]"
            />

            {/* Exact Reference Sun (169x169), Polka Butterfly (258x199), and Balloon (129x167) */}
            {stickers.map((s, idx) => (
              <div
                key={s.id}
                ref={(el) => {
                  stickerScaleRefs.current[idx] = el;
                }}
                style={{
                  top: `${s.y}%`,
                  left: `${s.x}%`,
                  transform: `translate(-50%, -50%) rotate(${s.angle}deg)`,
                }}
                className="pointer-events-none absolute z-20 will-change-transform"
              >
                <div
                  ref={(el) => {
                    stickerParallaxRefs.current[idx] = el;
                  }}
                >
                  {s.id === 'sun' && (
                    <svg
                      width="169"
                      height="169"
                      viewBox="0 0 169 169"
                      fill="none"
                      className="w-[4.5rem] lg:w-[10.5625rem] h-auto"
                    >
                      <g className="sticker-sun-inner">
                        <path
                          d="M72.3276 0.182373C72.0034 0.182373 71.6793 0.20395 71.3552 0.257956C68.7514 0.657596 66.6338 2.59099 66.018 5.15085C64.5594 11.2319 60.1946 16.2112 54.3604 18.447C52.1779 19.2787 49.8874 19.7107 47.5754 19.7107C44.3341 19.7107 41.1253 18.8682 38.2839 17.2805C37.2899 16.7296 36.1987 16.4488 35.1183 16.4488C33.6813 16.4488 32.2444 16.9241 31.0667 17.8638C29.0032 19.5055 28.1496 22.2382 28.8951 24.7656C30.6778 30.771 29.3921 37.2517 25.4594 42.1014C21.9049 46.4867 16.6109 49.0465 10.9387 49.1221C8.30252 49.1545 5.94722 50.7855 4.98565 53.2373C4.02409 55.6892 4.65075 58.4867 6.56307 60.3013C11.1116 64.6109 13.24 70.8539 12.2568 77.0213C11.3709 82.6055 8.06479 87.4552 3.20295 90.3499C0.934093 91.7 -0.297568 94.2815 0.102183 96.8953C0.501935 99.4984 2.4359 101.615 4.99647 102.231C11.09 103.689 16.0707 108.053 18.3071 113.885C20.3275 119.156 19.8953 125.011 17.1294 129.936C15.8438 132.236 16.0706 135.088 17.7128 137.151C18.9661 138.717 20.846 139.592 22.78 139.592C23.3958 139.592 24.0116 139.506 24.6167 139.322C26.3777 138.804 28.2145 138.534 30.0512 138.534C34.4376 138.534 38.5539 139.992 41.968 142.757C46.3653 146.31 48.9259 151.592 48.9907 157.252C49.0231 159.887 50.6545 162.242 53.107 163.203C53.8741 163.506 54.6736 163.646 55.4731 163.646C57.2234 163.646 58.9305 162.944 60.173 161.626C63.7491 157.857 68.7514 155.707 73.9157 155.707C74.9097 155.707 75.9253 155.783 76.9193 155.945C82.505 156.831 87.3668 160.125 90.2623 164.985C91.44 166.973 93.5684 168.15 95.8373 168.15C96.1614 168.15 96.4855 168.129 96.8096 168.075C99.4134 167.675 101.52 165.742 102.147 163.182C103.616 157.09 107.97 152.121 113.804 149.886C115.987 149.054 118.277 148.622 120.589 148.622C123.831 148.622 127.05 149.464 129.892 151.052C130.886 151.603 131.966 151.873 133.057 151.873C134.494 151.873 135.931 151.398 137.109 150.458C139.172 148.816 140.026 146.083 139.27 143.556C137.487 137.551 138.773 131.07 142.705 126.22C146.26 121.835 151.554 119.275 157.215 119.21C159.851 119.178 162.207 117.547 163.168 115.095C164.13 112.643 163.503 109.846 161.591 108.031C157.042 103.722 154.914 97.4678 155.897 91.3004C156.783 85.727 160.089 80.8665 164.951 77.9826C167.22 76.6325 168.441 74.051 168.052 71.4372C167.663 68.8233 165.718 66.7171 163.158 66.1014C157.064 64.6325 152.083 60.2797 149.847 54.4579C147.848 49.2409 148.248 43.4407 150.938 38.537C151.511 37.5649 151.846 36.4416 151.846 35.2319C151.846 31.7323 149.069 28.8809 145.601 28.7512C145.525 28.7512 145.439 28.7512 145.363 28.7512C145.201 28.7512 145.039 28.7513 144.866 28.7729C144.358 28.8161 143.861 28.9133 143.397 29.0537C141.668 29.5505 139.886 29.8098 138.081 29.8098C133.695 29.8098 129.578 28.3516 126.164 25.5865C121.778 22.033 119.217 16.7512 119.142 11.0807C119.109 8.4452 117.478 6.09056 115.025 5.12926C114.258 4.82683 113.459 4.68641 112.67 4.68641C110.92 4.68641 109.213 5.38848 107.97 6.70621C104.394 10.4758 99.381 12.636 94.2274 12.636C93.2334 12.636 92.2179 12.5604 91.2239 12.3984C85.6382 11.5127 80.7763 8.21838 77.8808 3.34709C76.7032 1.35968 74.5748 0.182373 72.3059 0.182373H72.3276Z"
                          fill="#FD4401"
                        />
                      </g>
                    </svg>
                  )}

                  {s.id === 'butterfly' && (
                    <svg
                      width="258"
                      height="199"
                      viewBox="0 0 258 199"
                      fill="none"
                      className="w-[5.26rem] lg:w-[12.5625rem] h-auto"
                    >
                      <g className="sticker-butterfly-inner">
                        <path
                          d="M235.739 11.9139C213.925 -2.47317 176.867 15.2298 152.969 51.4459C144.822 63.7807 139.993 77.1741 137.767 89.8654C130.399 76.6449 118.99 63.4459 103.68 53.7141C67.0546 30.4378 25.999 29.4333 11.9753 51.4783C-2.04841 73.5233 16.2861 110.269 52.912 133.545C66.4063 142.121 81.1431 146.625 94.8427 148.191C92.5522 155.741 92.8548 164.123 96.3445 171.9C104.005 188.987 124.079 196.634 141.171 188.976C145.211 187.172 148.712 184.667 151.618 181.675C157.604 186.978 165.48 190.208 174.101 190.208C192.836 190.208 208.026 175.021 208.026 156.292C208.026 147.781 204.882 140.004 199.696 134.042C211.559 127.01 223.163 116.879 231.968 103.54C255.867 67.3235 257.563 26.3009 235.75 11.9139H235.739Z"
                          fill="#5CC9C5"
                        />
                        <circle cx="112" cy="21" r="19" fill="#006AFF" />
                        <circle cx="58" cy="49" r="19" fill="#006AFF" />
                        <circle cx="206" cy="69" r="19" fill="#006AFF" />
                        <circle cx="152" cy="97" r="19" fill="#006AFF" />
                        <circle cx="161" cy="44" r="19" fill="#006AFF" />
                        <circle cx="106" cy="72" r="19" fill="#006AFF" />
                      </g>
                    </svg>
                  )}

                  {s.id === 'balloon' && (
                    <svg
                      width="129"
                      height="167"
                      viewBox="0 0 129 167"
                      fill="none"
                      className="w-[3.26rem] lg:w-[9.5625rem] h-auto"
                    >
                      <g className="sticker-balloon-inner">
                        <path
                          d="M125.448 64.2804C125.449 65.0299 125.469 66.0352 125.43 67.005L125.423 67.8322C125.17 85.214 118.359 103.067 110.98 117.462C104.422 130.255 97.2684 140.594 93.3932 145.858L99.2755 154.745C99.8931 155.678 100.027 156.851 99.6356 157.9C99.2446 158.948 98.3758 159.746 97.2979 160.048L86.3552 163.105C85.2869 163.403 84.14 163.178 83.2644 162.497C82.389 161.816 81.8883 160.76 81.9145 159.651L82.17 148.803C51.2026 134.609 33.7332 121.572 23.9309 111.839C18.9159 106.86 15.9059 102.744 14.126 99.7854C13.2364 98.3065 12.6567 97.1188 12.2878 96.2617C12.1061 95.8395 11.9753 95.4982 11.8849 95.2418C9.31479 90.8642 7.2249 86.1164 5.77893 80.9793L5.77795 80.9754C-3.3127 48.5196 15.6335 14.8523 48.0558 5.77919C80.5024 -3.31628 114.158 15.6403 123.226 48.0746L123.226 48.0756C124.652 53.1781 125.311 58.2629 125.415 63.2736C125.435 63.424 125.447 63.5762 125.447 63.7296L125.448 64.2804Z"
                          fill="#FDCB40"
                          stroke="#ffffff"
                          strokeWidth="7"
                          strokeLinejoin="round"
                        />
                        <circle cx="63" cy="48" r="17" fill="#FD4401" />
                        <circle cx="107" cy="68" r="15" fill="#FD4401" />
                        <circle cx="58" cy="94" r="17" fill="#FD4401" />
                      </g>
                    </svg>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Editorial Column with MaskImage below CTA (`lg:col-start-9 lg:col-span-3 self-center`) */}
        <div className="col-start-1 col-span-12 lg:col-start-9 lg:col-span-3 self-center">
          <div className="flex flex-col items-start justify-center relative">
            <p className="text-body mb-10 text-[#111111]">
              Learn directly with certified educators in live video sessions, build spoken confidence every hour with Aoede voice guidance, and keep parents effortlessly updated through instant QR progress linking.
            </p>
            <ScallopedButton variant="cta-blue" ready={isCurtainReady} onClick={onExploreTutors}>
              Meet Our Tutors
            </ScallopedButton>

            <MaskImageCard
              image={maskImage}
              className="absolute top-[calc(100%+3.75rem)] lg:top-[calc(100%+7.5rem)] left-[50%] -translate-x-1/2 max-lg:w-[120%] pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Exact Reference BigScene Panoramic Lottie + Cloud Foreground */}
      <BigSceneIllustration />
    </section>
  );
};
