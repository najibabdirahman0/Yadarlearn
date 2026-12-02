import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type CtaColorVariant =
  | 'cta-primary'
  | 'cta-blue'
  | 'cta-yellow'
  | 'cta-green-dark'
  | 'cta-purple'
  | 'cta-red-dark'
  | 'blue'
  | 'red'
  | 'yellow'
  | 'green-dark'
  | 'purple'
  | 'crimson';

const VARIANT_TO_CLASS: Record<CtaColorVariant, string> = {
  'cta-primary': 'cta-primary',
  'cta-blue': 'cta-blue',
  'cta-yellow': 'cta-yellow',
  'cta-green-dark': 'cta-green-dark',
  'cta-purple': 'cta-purple',
  'cta-red-dark': 'cta-red-dark',
  blue: 'cta-blue',
  red: 'cta-primary',
  yellow: 'cta-yellow',
  'green-dark': 'cta-green-dark',
  purple: 'cta-purple',
  crimson: 'cta-red-dark',
};

function buildRoundedRectPath(x: number, y: number, w: number, h: number, r = 0): string {
  if (r === 0) {
    return `M${x},${y} L${x + w},${y} L${x + w},${y + h} L${x},${y + h} Z`;
  }
  const rad = Math.min(r, w / 2, h / 2);
  const x2 = x + w;
  const y2 = y + h;
  const k = rad * 0.552;
  return `M${x + rad},${y} L${x2 - rad},${y} C${x2 - rad + k},${y} ${x2},${y + rad - k} ${x2},${y + rad} L${x2},${y2 - rad} C${x2},${y2 - rad + k} ${x2 - rad + k},${y2} ${x2 - rad},${y2} L${x + rad},${y2} C${x + rad - k},${y2} ${x},${y2 - rad + k} ${x},${y2 - rad} L${x},${y + rad} C${x},${y + rad - k} ${x + rad - k},${y} ${x + rad},${y} Z`;
}

interface ScallopedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: CtaColorVariant;
  children: React.ReactNode;
  className?: string;
  scrollReveal?: boolean;
  isInThreshold?: string;
  controlledIn?: boolean;
  inDelay?: number;
  ready?: boolean;
}

/**
 * Exact reference Cta component (`Cta-DofKrNeo.js`):
 * Crisp SVG rounded pill inside an overflow-visible 140x140 viewBox that elastically
 * morphs into a circular bubble on hover/touch via ResizeObserver-calibrated GSAP paths.
 */
export const ScallopedButton: React.FC<ScallopedButtonProps> = ({
  variant = 'cta-blue',
  children,
  className = '',
  scrollReveal = true,
  isInThreshold = '82%',
  controlledIn,
  inDelay = 0,
  ready = true,
  ...props
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const morphProgressRef = useRef({ t: 0 });
  const dimsRef = useRef({ height: 59, y: 40.5, rx: 33, x: 5 });

  const ctaClass = VARIANT_TO_CLASS[variant] || 'cta-blue';

  useEffect(() => {
    const el = btnRef.current;
    const pEl = pathRef.current;
    if (!el || !pEl) return;

    const applyMorph = () => {
      const t = morphProgressRef.current.t;
      const d = dimsRef.current;
      const curY = d.y + (5 - d.y) * t;
      const curH = d.height + (130 - d.height) * t;
      const curRx = d.rx + (65 - d.rx) * t;
      pEl.setAttribute('d', buildRoundedRectPath(5, curY, 130, curH, curRx));
    };

    const measure = () => {
      if (!el || el.offsetWidth === 0) return;
      const hRatio = ((el.offsetHeight * (13 / 14)) * 130) / el.offsetWidth;
      const yVal = (140 - hRatio) / 2;
      const rxVal = (hRatio * 33) / 59;
      dimsRef.current = { height: hRatio, y: yVal, x: 5, rx: rxVal };
      applyMorph();
    };

    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    window.addEventListener('resize', measure);
    if (document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(el, { scale: 1 });
      return () => {
        ro?.disconnect();
        window.removeEventListener('resize', measure);
      };
    }

    const onEnter = () => {
      gsap.killTweensOf(morphProgressRef.current);
      gsap.to(morphProgressRef.current, {
        t: 1,
        duration: 0.85,
        ease: 'elastic.out(0.85, 0.72)',
        onUpdate: applyMorph,
      });
    };

    const onLeave = () => {
      gsap.killTweensOf(morphProgressRef.current);
      gsap.to(morphProgressRef.current, {
        t: 0,
        duration: 0.85,
        ease: 'elastic.out(1.2, 0.9)',
        onUpdate: applyMorph,
      });
    };

    const ctx = gsap.context(() => {
      if (!scrollReveal && controlledIn === undefined) {
        gsap.set(el, { scale: 1, transformOrigin: 'center center' });
      } else if (controlledIn === undefined && scrollReveal) {
        if (!ready) {
          gsap.set(el, { scale: 0, transformOrigin: 'center center' });
          return;
        }
        gsap.set(el, { scale: 0, transformOrigin: 'center center' });
        gsap.fromTo(
          el,
          { scale: 0 },
          {
            scale: 1,
            duration: 1,
            ease: 'elastic.out(1.2, 0.9)',
            scrollTrigger: {
              trigger: el,
              start: `top ${isInThreshold}`,
              end: 'bottom top',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      } else {
        gsap.set(el, { scale: 0, transformOrigin: 'center center' });
      }
    }, btnRef);

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    el.addEventListener('touchstart', onEnter, { passive: true });
    el.addEventListener('touchend', onLeave, { passive: true });

    return () => {
      ctx.revert();
      ro?.disconnect();
      window.removeEventListener('resize', measure);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
      el.removeEventListener('touchstart', onEnter);
      el.removeEventListener('touchend', onLeave);
    };
  }, [scrollReveal, isInThreshold, controlledIn, ready, children]);

  useEffect(() => {
    if (controlledIn === undefined || !btnRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(btnRef.current, { scale: 1 });
      return;
    }

    gsap.killTweensOf(btnRef.current);
    gsap.to(btnRef.current, {
      scale: controlledIn ? 1 : 0,
      delay: controlledIn ? inDelay : 0,
      duration: 1,
      ease: 'elastic.out(1.2, 0.9)',
    });
  }, [controlledIn, inDelay]);

  return (
    <button
      ref={btnRef}
      type="button"
      {...props}
      className={`btn relative flex items-center justify-center overflow-visible px-[1.5625rem] lg:px-[1.75rem] whitespace-nowrap shrink-0 will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2668fd] ${ctaClass} ${className}`}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none overflow-visible absolute top-[50%] left-[50%] w-[calc(14.893/13*100%)] h-auto translate-x-[-50%] translate-y-[-50%]"
        width="140"
        height="140"
        viewBox="0 0 140 140"
        fill="none"
      >
        <path
          ref={pathRef}
          d="M5,40.5 L135,40.5 C135,40.5 135,40.5 135,73.5 L135,73.5 C135,99.5 135,99.5 102,99.5 L38,99.5 C5,99.5 5,99.5 5,73.5 L5,66.5 C5,40.5 5,40.5 5,40.5 Z"
          className="cta-rect"
        />
      </svg>
      <span className="relative z-10 block">{children}</span>
    </button>
  );
};

interface RoundIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  onEnterCallback?: () => void;
  onLeaveCallback?: () => void;
}

export const RoundIconButton: React.FC<RoundIconButtonProps> = ({
  children,
  className = '',
  onEnterCallback,
  onLeaveCallback,
  ...props
}) => {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    gsap.set(el, { transformOrigin: 'center center' });

    const enter = () => {
      onEnterCallback?.();
      gsap.killTweensOf(el);
      gsap.to(el, { scale: 1.1, duration: 1, ease: 'elastic.out(2, 0.6)' });
    };
    const leave = () => {
      onLeaveCallback?.();
      gsap.killTweensOf(el);
      gsap.to(el, { scale: 1, duration: 0.9, ease: 'elastic.out(2, 0.6)' });
    };

    el.addEventListener('mouseenter', enter);
    el.addEventListener('mouseleave', leave);
    return () => {
      el.removeEventListener('mouseenter', enter);
      el.removeEventListener('mouseleave', leave);
    };
  }, [onEnterCallback, onLeaveCallback]);

  return (
    <button
      ref={ref}
      type="button"
      {...props}
      className={`btn-round cursor-pointer will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2668fd] ${className}`}
    >
      {children}
    </button>
  );
};

/**
 * Exact 4 Cloud Shapes extracted from Cloud.js with exact GSAP scale pop + scrub parallax.
 */
export const FloatingCloudShape: React.FC<{
  className?: string;
  variant?: 1 | 2 | 3 | 4;
  weight?: number;
  parallaxWeight?: number;
  scale?: number;
  initScale?: boolean;
  isStatic?: boolean;
  color?: string;
}> = ({
  className = '',
  variant = 1,
  weight,
  parallaxWeight,
  scale = 1,
  initScale = true,
  isStatic = false,
  color = '#ffffff',
}) => {
  const cloudRef = useRef<SVGSVGElement>(null);
  const w = weight ?? parallaxWeight ?? 0.5;

  useEffect(() => {
    const el = cloudRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(el, { scale });
      return;
    }

    const ctx = gsap.context(() => {
      if (initScale) {
        gsap.set(el, { scale: 0, transformOrigin: 'center center' });
        gsap.to(el, {
          scale,
          duration: 1.2,
          ease: 'elastic.out(1, 1)',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            end: 'bottom top',
            toggleActions: 'play reverse play reverse',
          },
        });
      } else {
        gsap.set(el, { scale, transformOrigin: 'center center' });
      }

      if (!isStatic && w !== 0) {
        gsap.fromTo(
          el,
          { y: `${-w * 150}%` },
          {
            y: `${w * 150}%`,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom -100%',
              scrub: true,
            },
          }
        );
      }
    }, cloudRef);

    return () => ctx.revert();
  }, [w, scale, initScale, isStatic]);

  if (variant === 2) {
    return (
      <svg
        ref={cloudRef}
        aria-hidden="true"
        viewBox="0 0 335 113"
        fill="none"
        className={`pointer-events-none h-auto w-[8.5rem] lg:w-[20.9375rem] select-none will-change-transform ${className}`}
      >
        <path
          d="M335 112.978C335 69.3958 310.633 34.0609 280.595 34.0609C262.453 34.0609 246.415 47.0014 236.514 66.8256C224.33 27.4678 197.128 0 165.473 0C133.818 0 108.809 25.2998 95.9833 62.1321C85.9929 44.9899 71.0848 34.0833 54.4045 34.0833C24.3447 34.0833 0 69.4181 0 113"
          fill={color}
        />
      </svg>
    );
  }

  if (variant === 3) {
    return (
      <svg
        ref={cloudRef}
        aria-hidden="true"
        viewBox="0 0 403 133"
        fill="none"
        className={`pointer-events-none h-auto w-[10.5rem] lg:w-[25.1875rem] select-none will-change-transform ${className}`}
      >
        <path
          d="M364.458 37.9245C356.345 37.3256 348.092 37.7079 340.197 35.5799C319.94 29.5401 308.499 12.6567 283.957 16.8616C274.135 18.2251 264.491 22.876 254.44 21.3724C244.733 20.0982 236.365 12.0961 226.913 6.88458C211.53 -2.20059 191.758 -2.31532 176.311 6.66792C166.694 11.8795 158.262 20.06 148.427 21.3597C141.603 22.4173 134.83 20.5315 128.21 18.8368C108.056 12.6441 93.361 18.4035 76.498 29.5402C72.4289 31.8975 68.2323 33.9617 63.7295 35.2741C52.0453 38.8292 38.4605 36.4592 26.1002 39.9506C12.5664 43.1361 -0.686699 55.1138 0.0276275 69.5507C0.525097 85.0197 15.0538 95.5319 29.2891 98.0294C41.1264 100.514 53.8439 98.7175 64.7883 102.336C76.4598 105.904 86.1796 115.372 98.221 118.927C111.819 123.769 125.761 118.939 138.899 115.104C154.831 110.084 167.446 122.507 180.993 128.623C194.259 134.625 209.77 134.421 222.831 128.216C232.424 124.036 240.842 116.149 251.328 114.416C258.726 113.103 266.226 115.626 273.382 117.818C283.23 121.004 293.932 122.341 303.932 119.079C315.323 115.614 324.953 107.433 335.107 103.088C346.893 98.195 360.108 100.616 372.545 98.1185C377.903 97.1501 382.877 95.5701 387.201 93.0344C395.697 88.2179 401.985 79.5787 402.84 70.5572C405.11 51.5076 382.775 38.3323 364.879 37.9373L364.471 37.899L364.458 37.9245Z"
          fill={color}
        />
      </svg>
    );
  }

  if (variant === 4) {
    return (
      <svg
        ref={cloudRef}
        aria-hidden="true"
        viewBox="0 0 318 186"
        fill="none"
        className={`pointer-events-none h-auto w-[7.5rem] lg:w-[19.875rem] select-none will-change-transform ${className}`}
      >
        <path
          d="M208.198 115.393H108.834C95.2592 115.393 84.249 104.431 84.249 90.916V73.9383C84.249 33.1007 117.497 0 158.516 0C199.536 0 232.784 33.1007 232.784 73.9383V90.916C232.784 104.431 221.773 115.393 208.198 115.393Z"
          fill={color}
        />
        <path
          d="M253.004 69.9609H64.0345C28.6692 69.9609 0 95.9309 0 127.967C0 160.002 28.6692 185.972 64.0345 185.972H253.004C288.369 185.972 317.038 160.002 317.038 127.967C317.038 95.9309 288.369 69.9609 253.004 69.9609Z"
          fill={color}
        />
      </svg>
    );
  }

  return (
    <svg
      ref={cloudRef}
      aria-hidden="true"
      viewBox="0 0 365 180"
      fill="none"
      className={`pointer-events-none h-auto w-[9.875rem] lg:w-[22.8125rem] select-none will-change-transform ${className}`}
    >
      <path
        d="M132.565 179.442C167.036 179.442 194.98 139.272 194.98 89.7208C194.98 40.1694 167.036 0 132.565 0C98.0934 0 70.1489 40.1694 70.1489 89.7208C70.1489 139.272 98.0934 179.442 132.565 179.442Z"
        fill={color}
      />
      <path
        d="M237.12 179.442C271.591 179.442 299.536 139.272 299.536 89.7208C299.536 40.1694 271.591 0 237.12 0C202.649 0 174.704 40.1694 174.704 89.7208C174.704 139.272 202.649 179.442 237.12 179.442Z"
        fill={color}
      />
      <path
        d="M321.334 152.398C345.414 152.398 364.934 124.336 364.934 89.721C364.934 55.1056 345.414 27.0443 321.334 27.0443C297.255 27.0443 277.734 55.1056 277.734 89.721C277.734 124.336 297.255 152.398 321.334 152.398Z"
        fill={color}
      />
      <path
        d="M43.5997 152.398C67.6791 152.398 87.1994 124.336 87.1994 89.721C87.1994 55.1056 67.6791 27.0443 43.5997 27.0443C19.5203 27.0443 0 55.1056 0 89.721C0 124.336 19.5203 152.398 43.5997 152.398Z"
        fill={color}
      />
    </svg>
  );
};

export const FullArrowIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    className={className}
    width="28"
    height="17"
    viewBox="0 0 28 17"
    fill="none"
  >
    <path
      d="M16.2847 16.3363C16.9132 16.7609 17.6903 16.8325 18.3745 16.5277C22.3708 14.7473 24.3875 13.3715 27.1558 10.4291C27.6192 9.93635 27.8739 9.25392 27.8569 8.54724C27.8398 7.84051 27.5536 7.17266 27.0669 6.7074C24.0182 3.79316 22.0185 2.46561 18.438 0.730835C17.7651 0.405076 16.9908 0.448401 16.352 0.848022C15.7133 1.24788 15.2857 1.95656 15.2017 2.75623C14.7148 7.40168 14.8872 10.0591 15.1938 14.3783C15.251 15.1837 15.6564 15.9116 16.2847 16.3363Z"
      fill="#2668FD"
    />
    <path
      d="M2.57157 6.42859C1.3881 6.42859 0.428711 7.38798 0.428711 8.57145C0.428711 9.75491 1.3881 10.7143 2.57157 10.7143H10.2859C11.4693 10.7143 12.4287 9.75491 12.4287 8.57145C12.4287 7.38798 11.4693 6.42859 10.2859 6.42859H2.57157Z"
      fill="#2668FD"
    />
  </svg>
);

export const OrganicChevronIcon: React.FC<{
  className?: string;
  fill?: string;
}> = ({ className = '', fill = '#2668FD' }) => (
  <svg
    aria-hidden="true"
    className={className}
    width="9"
    height="8"
    viewBox="0 0 9 8"
    fill="none"
  >
    <path
      d="M8.79004 1.37012C9.02592 1.71932 9.06578 2.15114 8.89648 2.53125C7.90737 4.75144 7.14347 5.87223 5.50879 7.41016C5.23506 7.66764 4.85548 7.80826 4.46289 7.79883C4.07044 7.78929 3.69986 7.63051 3.44141 7.36035C1.82241 5.66665 1.08387 4.55556 0.120117 2.56641C-0.0607564 2.19261 -0.0364995 1.76201 0.185547 1.40723C0.407743 1.05242 0.801836 0.815185 1.24609 0.768554C3.82668 0.498131 5.30274 0.594293 7.70215 0.764648C8.14957 0.796415 8.5541 1.02112 8.79004 1.37012Z"
      fill={fill}
    />
  </svg>
);
