import React, { useCallback, useEffect, useRef, useState } from 'react';
import lottie, { AnimationItem } from 'lottie-web';
import gsap from 'gsap';

interface SitePreloaderProps {
  onComplete: () => void;
  onPreparePage?: () => void;
}

const degToRad = (deg: number) => (deg * Math.PI) / 180;

// Kick off preloader JSON & YadaLearn emblem texture prep at module evaluation time for zero startup delay
let cachedPreloaderDataPromise: Promise<Record<string, unknown>> | null = null;
function getPreloaderAnimationData(): Promise<Record<string, unknown>> {
  if (!cachedPreloaderDataPromise && typeof window !== 'undefined') {
    cachedPreloaderDataPromise = fetch('/assets/lottie/preloader-illustration.json').then((res) =>
      res.json()
    );
  }
  return cachedPreloaderDataPromise ?? Promise.resolve({});
}

let cachedBallTexturePromise: Promise<string> | null = null;
function getYadaLearnBallTexture(): Promise<string> {
  if (!cachedBallTexturePromise && typeof window !== 'undefined') {
    cachedBallTexturePromise = new Promise<string>((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const size = 584;
          const cx = size / 2;
          const cy = size / 2;
          const radius = size / 2 - 2;

          // 1. Measure tight non-white bounding box of the official YadaLearn logo
          const probe = document.createElement('canvas');
          probe.width = img.naturalWidth || 554;
          probe.height = img.naturalHeight || 450;
          const pCtx = probe.getContext('2d');
          let sx = 0;
          let sy = 0;
          let sw = probe.width;
          let sh = probe.height;

          if (pCtx) {
            pCtx.drawImage(img, 0, 0);
            const data = pCtx.getImageData(0, 0, probe.width, probe.height).data;
            let minX = probe.width;
            let minY = probe.height;
            let maxX = 0;
            let maxY = 0;
            for (let y = 0; y < probe.height; y++) {
              for (let x = 0; x < probe.width; x++) {
                const i = (y * probe.width + x) * 4;
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const a = data[i + 3];
                if (a > 24 && (r < 245 || g < 245 || b < 245)) {
                  if (x < minX) minX = x;
                  if (y < minY) minY = y;
                  if (x > maxX) maxX = x;
                  if (y > maxY) maxY = y;
                }
              }
            }
            if (maxX > minX && maxY > minY) {
              sx = Math.max(0, minX - 4);
              sy = Math.max(0, minY - 4);
              sw = Math.min(probe.width - sx, maxX - minX + 8);
              sh = Math.min(probe.height - sy, maxY - minY + 8);
            }
          }

          // 2. Render a spherical YadaLearn ball emblem taking the color, shape & identity of the ball
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve('/yadalearn-logo.png');
            return;
          }

          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();

          // Exact ball warm-ivory base matching the Lottie sphere (#FFFDFA)
          const baseGrad = ctx.createRadialGradient(
            cx - radius * 0.28,
            cy - radius * 0.28,
            radius * 0.08,
            cx,
            cy,
            radius
          );
          baseGrad.addColorStop(0, '#FFFFFF');
          baseGrad.addColorStop(0.72, '#FFFDFA');
          baseGrad.addColorStop(1, '#E8EFE9');
          ctx.fillStyle = baseGrad;
          ctx.fillRect(0, 0, size, size);

          // Curved athletic ball perimeter panels in the ball's signature emerald green (#44E652 / #2DA84E)
          // so the logo adopts the color, contour, and identity of the rotating ball
          const drawBallPanelArc = (
            centerX: number,
            centerY: number,
            arcR: number,
            fill: string,
            stroke?: string
          ) => {
            ctx.beginPath();
            ctx.arc(centerX, centerY, arcR, 0, Math.PI * 2);
            ctx.fillStyle = fill;
            ctx.fill();
            if (stroke) {
              ctx.lineWidth = 7;
              ctx.strokeStyle = stroke;
              ctx.stroke();
            }
          };

          // Subtle curved green soccer-ball seam bands hugging the sphere perimeter
          drawBallPanelArc(cx, cy - radius * 1.18, radius * 0.56, '#2DA84E', '#44E652');
          drawBallPanelArc(cx - radius * 1.12, cy + radius * 0.42, radius * 0.54, '#2DA84E', '#44E652');
          drawBallPanelArc(cx + radius * 1.12, cy + radius * 0.42, radius * 0.54, '#2DA84E', '#44E652');

          // Delicate curved seam lines sweeping across the spherical surface
          ctx.strokeStyle = 'rgba(45, 168, 78, 0.42)';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(cx, cy, radius * 0.86, -Math.PI * 0.78, -Math.PI * 0.22);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(cx, cy, radius * 0.86, Math.PI * 0.16, Math.PI * 0.84);
          ctx.stroke();

          // Warm golden inner ring echoing YadaLearn's crest and the backdrop palette
          ctx.strokeStyle = 'rgba(245, 190, 40, 0.55)';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(cx, cy, radius * 0.78, 0, Math.PI * 2);
          ctx.stroke();

          // Official YadaLearn emblem centered on the ball face; multiply removes any white canvas surround cleanly
          const maxLogoW = size * 0.64;
          const maxLogoH = size * 0.54;
          const logoScale = Math.min(maxLogoW / sw, maxLogoH / sh);
          const drawW = sw * logoScale;
          const drawH = sh * logoScale;
          const drawX = cx - drawW / 2;
          const drawY = cy - drawH / 2 + 4;

          ctx.save();
          ctx.globalCompositeOperation = 'multiply';
          ctx.drawImage(img, sx, sy, sw, sh, drawX, drawY, drawW, drawH);
          ctx.restore();

          // Spherical 3D top-left specular glow + subtle rim curvature shading
          const shineGrad = ctx.createRadialGradient(
            cx - radius * 0.34,
            cy - radius * 0.36,
            radius * 0.04,
            cx - radius * 0.25,
            cy - radius * 0.25,
            radius * 0.62
          );
          shineGrad.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
          shineGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = shineGrad;
          ctx.fillRect(0, 0, size, size);

          const rimGrad = ctx.createRadialGradient(cx, cy, radius * 0.68, cx, cy, radius);
          rimGrad.addColorStop(0, 'rgba(45, 105, 72, 0)');
          rimGrad.addColorStop(1, 'rgba(45, 105, 72, 0.22)');
          ctx.fillStyle = rimGrad;
          ctx.fillRect(0, 0, size, size);

          // Crisp outer edge ring so the ball silhouette stays bold against the net
          ctx.strokeStyle = 'rgba(45, 168, 78, 0.45)';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(cx, cy, radius - 3, 0, Math.PI * 2);
          ctx.stroke();

          ctx.restore();
          const webpUrl = canvas.toDataURL('image/webp', 0.92);
          resolve(webpUrl.startsWith('data:image/webp') ? webpUrl : canvas.toDataURL('image/png'));
        } catch {
          resolve('/yadalearn-logo.png');
        }
      };
      img.onerror = () => resolve('/yadalearn-logo.png');
      img.src = '/yadalearn-logo.png';
    });
  }
  return cachedBallTexturePromise ?? Promise.resolve('/yadalearn-logo.png');
}

if (typeof window !== 'undefined') {
  getPreloaderAnimationData();
  getYadaLearnBallTexture();
}

type LottieLayer = Record<string, any>;
type LottieAsset = Record<string, any>;

/**
 * Clones the preloader Lottie JSON and transforms the net-rotation ball (Asset 5 inside Desktop - 22)
 * so that as the ball spins inside the net, the soccer pattern seamlessly morphs into the spherical
 * YadaLearn logo-ball — taking the exact circular mask, rotation, lighting, crescent shadow, shine,
 * and net layering of the ball before settling cleanly upright on the net.
 */
function buildYadaLearnBallPreloaderData(
  rawData: Record<string, unknown>,
  ballLogoDataUrl: string
): Record<string, unknown> {
  if (!Array.isArray(rawData.assets) || !Array.isArray(rawData.layers)) {
    return rawData;
  }

  // Shallow-clone top-level structure and only clone the specific assets/layers we mutate,
  // avoiding a costly full-tree structuredClone of the 4.6MB Lottie JSON on startup.
  const data = {
    ...rawData,
    assets: [...rawData.assets],
    layers: rawData.layers
      .filter((l: LottieLayer) => l.ind !== 4)
      .map((l: LottieLayer) => (l.ind === 5 ? { ...l, op: 545 } : l)),
    op: 536,
  } as Record<string, any>;

  // 1. Register the spherical YadaLearn logo-ball image asset
  data.assets.push({
    id: 'yadalearn_ball_logo',
    w: 584,
    h: 584,
    u: '',
    p: ballLogoDataUrl,
    e: 1,
  });

  // 2. Clone Asset 5 (the ball precomp) as `5_net` so frames 0-453 remain untouched
  //    and the logo takes over the ball smoothly while rotating inside the net
  const baseBallAsset = data.assets.find((a: LottieAsset) => String(a.id) === '5');
  if (baseBallAsset && Array.isArray(baseBallAsset.layers)) {
    const netBallAsset = structuredClone(baseBallAsset);
    netBallAsset.id = '5_net';
    netBallAsset.nm = 'Frame 4 Net YadaLearn';

    // Fade the soccer Designs (ind 3..7) smoothly out as the ball spins on the net (ball time 436 -> 468)
    for (const layer of netBallAsset.layers as LottieLayer[]) {
      if ([3, 4, 5, 6, 7].includes(layer.ind) && layer.ks) {
        layer.ks.o = {
          a: 1,
          k: [
            { t: 436, s: [100], i: { x: [0.667], y: [1] }, o: { x: [0.333], y: [0] } },
            { t: 468, s: [0] },
          ],
        };
      }
    }

    // Insert the YadaLearn logo-ball layer right after `Vector 118 1` (ind 2, the crescent sphere shadow)
    // so the ball's own crescent shadow & shine wrap over the YadaLearn emblem, parented to `ball` (ind 1)
    // so it rotates at the exact ball spin velocity and settles upright (10080 deg + 13.5 deg = 0 deg net).
    const logoBallLayer: LottieLayer = {
      ddd: 0,
      ind: 11,
      ty: 2,
      nm: 'YadaLearn Logo Ball',
      refId: 'yadalearn_ball_logo',
      parent: 1,
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 430, s: [0], i: { x: [0.667], y: [1] }, o: { x: [0.333], y: [0] } },
            { t: 464, s: [100] },
          ],
        },
        r: { a: 0, k: 13.5 },
        p: { a: 0, k: [0, 0, 0] },
        a: { a: 0, k: [292, 292, 0] },
        s: { a: 0, k: [50.4, 50.4, 100] },
      },
      ao: 0,
      tt: 1,
      tp: 10,
      ip: 0,
      op: 1005,
      st: 0,
      bm: 0,
    };

    const shadowIdx = netBallAsset.layers.findIndex((l: LottieLayer) => l.ind === 2);
    netBallAsset.layers.splice(shadowIdx >= 0 ? shadowIdx + 1 : 1, 0, logoBallLayer);
    data.assets.push(netBallAsset);
  }

  // 3. Patch Asset 3 (`Desktop - 22`, the net scene):
  //    - Use `5_net` for Layer 9 (`Frame 6`)
  //    - Rebound impact squash `[171, 104]` smoothly back into a crisp sphere `[138, 138]` as spin settles
  //    - Hold `Null 2` stationary so the net & YadaLearn ball stay centered on screen
  const netCompIdx = data.assets.findIndex((a: LottieAsset) => String(a.id) === '3');
  if (netCompIdx >= 0 && Array.isArray(data.assets[netCompIdx].layers)) {
    const origNetComp = data.assets[netCompIdx];
    const netComp = {
      ...origNetComp,
      layers: origNetComp.layers.map((l: LottieLayer) => {
        if (l.ind === 1 && l.ks) {
          return { ...l, ks: { ...l.ks, p: { a: 0, k: [720, 512] } } };
        }
        if (l.ind === 9) {
          return {
            ...l,
            refId: '5_net',
            ks: l.ks
              ? {
                  ...l.ks,
                  s: {
                    a: 1,
                    k: [
                      {
                        t: 9.997,
                        s: [197.044, 95.633, 100],
                        i: { x: [0, 0, 0.667], y: [1, 1, 1] },
                        o: { x: [0.167, 0.167, 0.167], y: [0.167, 0.167, 1] },
                      },
                      {
                        t: 48,
                        s: [168, 108, 100],
                        i: { x: [0.42, 0.42, 0.667], y: [1, 1, 1] },
                        o: { x: [0.25, 0.25, 0.167], y: [0, 0, 0] },
                      },
                      {
                        t: 74,
                        s: [138, 138, 100],
                      },
                    ],
                  },
                }
              : l.ks,
          };
        }
        if (l.ind === 7 && l.ks) {
          return {
            ...l,
            ks: {
              ...l.ks,
              s: {
                a: 1,
                k: [
                  {
                    t: 48,
                    s: [55.055, 96.39, 100],
                    i: { x: [0.42, 0.42, 0.667], y: [1, 1, 1] },
                    o: { x: [0.25, 0.25, 0.167], y: [0, 0, 0] },
                  },
                  { t: 74, s: [72, 72, 100] },
                ],
              },
            },
          };
        }
        if (l.ind === 8 && l.ks) {
          return {
            ...l,
            ks: {
              ...l.ks,
              o: {
                a: 1,
                k: [
                  { t: 56, s: [100], i: { x: [0.667], y: [1] }, o: { x: [0.333], y: [0] } },
                  { t: 74, s: [18] },
                ],
              },
            },
          };
        }
        return l;
      }),
    };
    data.assets[netCompIdx] = netComp;
  }

  return data;
}

/**
 * Full-bleed flat-vector organic landscape backdrop built directly from the user's
 * vibrant color template:
 * Warm Cream (#F3EFE2), Emerald Green (#2DA84E), Vermilion Red (#E5391B),
 * Seafoam Teal (#68BCA4), Golden Yellow (#F5BE28), and Cobalt Blue (#2184CE).
 */
const PreloaderColorTemplateBackdrop: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1440 1024"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
  >
    {/* Warm Ivory Cream Sky */}
    <rect width="1440" height="1024" fill="#F3EFE2" />

    {/* Center-Right Vibrant Vermilion Peak */}
    <path
      d="M665 660 C705 465 785 280 878 260 C962 242 1035 415 1072 625 Z"
      fill="#E5391B"
    />

    {/* Mid-Ground Seafoam Teal Rolling Ridge */}
    <path
      d="M420 675 C560 640 675 565 825 538 C950 515 1065 538 1195 605 L1195 920 L420 920 Z"
      fill="#68BCA4"
    />

    {/* Right Sweeping Golden Yellow Slope */}
    <path
      d="M615 845 C775 685 955 565 1175 492 C1280 458 1370 420 1440 378 L1440 1024 L615 1024 Z"
      fill="#F5BE28"
    />

    {/* Lower-Right Cobalt Blue Water Ribbon */}
    <path
      d="M695 825 C870 808 1035 845 1215 838 C1310 834 1385 842 1440 854 L1440 1024 L695 1024 Z"
      fill="#2184CE"
    />

    {/* Left Bold Emerald Green Foreground Hill Sweeping Across Base */}
    <path
      d="M-20 438 C85 335 178 242 252 218 C306 200 356 268 398 378 C462 548 538 688 688 784 C842 882 1088 912 1460 962 L1460 1044 L-20 1044 Z"
      fill="#2DA84E"
    />
  </svg>
);

/**
 * Full-Screen YadaLearn Preloader Gate (triggers on initial load and every reload).
 * - Uses the vibrant flat-vector color template (#F3EFE2, #2DA84E, #E5391B, #68BCA4, #F5BE28, #2184CE)
 *   as the full-bleed background of the vector animation.
 * - Plays the vector kick animation smoothly into the goal net; as the ball rotates on the net,
 *   the YadaLearn logo takes the color, identity, and spherical shape of the ball and becomes the ball
 *   inside the net before the diagonal curtain iris sweeps open into the application.
 */
export const SitePreloader: React.FC<SitePreloaderProps> = ({ onComplete, onPreparePage }) => {
  const [isDone, setIsDone] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const svgContainerRef = useRef<HTMLDivElement>(null);
  const brandLockupRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const sloganRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const hasPlayedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const onPreparePageRef = useRef(onPreparePage);
  onPreparePageRef.current = onPreparePage;

  const squareRef = useRef({ width: 0, height: 0, angle: 0 });
  const fansRef = useRef([
    { angle: 90, finalAngle: 0, hasAngleCorrect: false, color: '#000000' },
    {
      angle: typeof window !== 'undefined' && window.innerWidth <= 1024 ? 50 : 58,
      finalAngle: 0,
      hasAngleCorrect: true,
      color: '#F5BE28',
    },
  ]);

  const drawFan = useCallback(
    (
      fan: { angle: number; hasAngleCorrect: boolean; color: string },
      canvas: HTMLCanvasElement,
      ctx: CanvasRenderingContext2D
    ) => {
      const isMobile = window.innerWidth <= 1024;
      const drop = fan.hasAngleCorrect && isMobile ? 0.2 * canvas.height : 0;
      const wings = [
        {
          angle: -fan.angle,
          x: -0.5 * canvas.width,
          y: -canvas.height + drop,
          width: canvas.width + 1,
          height: 2 * canvas.height + 1,
          ox: 0.5 * canvas.width,
          oy: canvas.height + 1 - drop,
        },
        {
          angle: fan.angle,
          x: 0.5 * canvas.width - 1,
          y: -canvas.height + drop,
          width: canvas.width + 1,
          height: 2 * canvas.height + 1,
          ox: 0.5 * canvas.width,
          oy: canvas.height + 1 - drop,
        },
      ];

      wings.forEach((wing) => {
        ctx.save();
        ctx.translate(wing.ox, wing.oy);
        ctx.rotate(degToRad(wing.angle));
        ctx.translate(-wing.ox, -wing.oy);
        ctx.fillStyle = fan.color;
        ctx.fillRect(wing.x, wing.y, wing.width, wing.height);
        ctx.restore();
      });
    },
    []
  );

  const drawIrisFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (maskCanvas) {
      const mCtx = maskCanvas.getContext('2d');
      if (mCtx) {
        mCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
        drawFan(fansRef.current[0], maskCanvas, mCtx);
      }
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#2DA84E';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const sq = squareRef.current;
    ctx.save();
    ctx.translate(0.5 * canvas.width, 0.5 * canvas.height);
    ctx.rotate(degToRad(sq.angle));
    ctx.translate(-0.5 * canvas.width, -0.5 * canvas.height);
    ctx.fillStyle = '#F3EFE2';
    ctx.fillRect(0.5 * (canvas.width - sq.width), 0.5 * (canvas.height - sq.height), sq.width, sq.height);
    ctx.restore();

    drawFan(fansRef.current[1], canvas, ctx);

    if (maskCanvas) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.drawImage(maskCanvas, 0, 0);
      ctx.restore();
    }
  }, [drawFan]);

  const sizeCanvases = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = Math.max(window.innerHeight, Math.round(window.innerHeight * 1.1));
    if (!maskCanvasRef.current) {
      maskCanvasRef.current = document.createElement('canvas');
    }
    maskCanvasRef.current.width = canvas.width;
    maskCanvasRef.current.height = canvas.height;
  }, []);

  useEffect(() => {
    if (hasPlayedRef.current) return;
    hasPlayedRef.current = true;

    const root = rootRef.current;
    const stage = stageRef.current;
    const svgContainer = svgContainerRef.current;
    const brandLockup = brandLockupRef.current;
    const nameEl = nameRef.current;
    const sloganEl = sloganRef.current;
    const canvas = canvasRef.current;

    if (!root || !stage || !svgContainer || !brandLockup || !nameEl || !sloganEl || !canvas) {
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onPreparePageRef.current?.();
      setIsDone(true);
      onCompleteRef.current();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleResize = () => {
      sizeCanvases();
      if (!cancelled && !completed && anim) {
        anim.resize();
      }
    };

    sizeCanvases();
    window.addEventListener('resize', handleResize);

    const isMobile = window.innerWidth <= 1024;
    const maxDim = 1.15 * Math.max(window.innerWidth, window.innerHeight);
    fansRef.current = [
      { angle: 90, finalAngle: 0, hasAngleCorrect: false, color: '#000000' },
      { angle: isMobile ? 50 : 58, finalAngle: 0, hasAngleCorrect: true, color: '#F5BE28' },
    ];
    squareRef.current = { width: maxDim, height: maxDim, angle: 0 };

    gsap.set(root, { autoAlpha: 1 });
    gsap.set(stage, { autoAlpha: 1 });
    gsap.set(canvas, { autoAlpha: 0 });
    gsap.set(svgContainer, { autoAlpha: 1, scale: 1 });
    gsap.set(brandLockup, { autoAlpha: 0 });
    gsap.set([nameEl, sloganEl], { autoAlpha: 0, y: 24 });

    let cancelled = false;
    let completed = false;
    let masterTl: gsap.core.Timeline | null = null;
    let anim: AnimationItem | null = null;
    let startRaf = 0;

    const finishPreloader = () => {
      if (completed) return;
      completed = true;
      const instance = anim;
      anim = null;
      instance?.destroy();
      onPreparePageRef.current?.();
      document.body.style.overflow = prevOverflow;
      setIsDone(true);
      onCompleteRef.current();
    };

    Promise.all([getPreloaderAnimationData(), getYadaLearnBallTexture()])
      .then(([rawData, ballLogoDataUrl]) => {
        if (cancelled) return;
        const animationData = buildYadaLearnBallPreloaderData(rawData, ballLogoDataUrl);

        anim = lottie.loadAnimation({
          container: svgContainer,
          renderer: 'svg',
          loop: false,
          autoplay: false,
          animationData,
          rendererSettings: {
            preserveAspectRatio: 'xMidYMid meet',
            progressiveLoad: false,
          },
        });
        anim.setSubframe(false);

        const totalFrames = Math.max(1, Math.floor(anim.totalFrames || 536) - 1);
        const playhead = { frame: 0 };
        let lastRenderedFrame = 0;
        anim.goToAndStop(0, true);

        const renderFrameIfChanged = () => {
          if (cancelled || completed || !anim) return;
          const nextFrame = Math.round(playhead.frame);
          if (nextFrame !== lastRenderedFrame) {
            lastRenderedFrame = nextFrame;
            anim.goToAndStop(nextFrame, true);
          }
        };

        // Phase 1 (frames 0 -> 453): Energetic kick & flight toward the net
        // Phase 2 (frames 453 -> 535): Ball hits & rotates on the net while becoming the YadaLearn logo-ball
        const kickEndFrame = Math.min(453, totalFrames);
        const kickDuration = 5.8;
        const netSpinDuration = 1.85;

        const tl = gsap.timeline({
          paused: true,
          onComplete: finishPreloader,
        });
        masterTl = tl;

        tl.to(
          playhead,
          {
            frame: kickEndFrame,
            duration: kickDuration,
            ease: 'none',
            onUpdate: renderFrameIfChanged,
          },
          0
        );

        tl.to(
          playhead,
          {
            frame: totalFrames,
            duration: netSpinDuration,
            ease: 'power1.out',
            onUpdate: renderFrameIfChanged,
          },
          kickDuration
        );

        // Phase 3: End the net/ball preloader animation cleanly, then reveal
        // "YadaLearn: Every Lesson a Treasure" before opening the main page
        const animEndStart = kickDuration + netSpinDuration + 0.45;
        const brandRevealStart = animEndStart + 0.35;

        tl.to(
          svgContainer,
          {
            autoAlpha: 0,
            scale: 0.96,
            duration: 0.45,
            ease: 'power2.inOut',
          },
          animEndStart
        );

        tl.to(
          brandLockup,
          {
            autoAlpha: 1,
            duration: 0.35,
            ease: 'power2.out',
          },
          brandRevealStart
        );

        tl.to(
          nameEl,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: 'expo.out',
          },
          brandRevealStart + 0.05
        );

        tl.to(
          sloganEl,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: 'expo.out',
          },
          brandRevealStart + 0.25
        );

        // Hold cleanly on "YadaLearn: Every Lesson a Treasure", then sweep open into the main page
        // Mount the background page during this static hold so the SVG preloader has zero main-thread contention.
        tl.call(
          () => {
            onPreparePageRef.current?.();
          },
          [],
          brandRevealStart + 0.35
        );

        const irisStart = brandRevealStart + 1.85;

        tl.call(
          () => {
            drawIrisFrame();
          },
          [],
          irisStart
        );

        tl.set(canvas, { autoAlpha: 1 }, irisStart);
        tl.set(stage, { autoAlpha: 0 }, irisStart + 0.02);

        fansRef.current.forEach((fan, idx) => {
          tl.to(
            fan,
            {
              angle: fan.finalAngle,
              ease: 'expo.inOut',
              duration: 0.9,
              onUpdate: drawIrisFrame,
            },
            irisStart + 0.04 + idx * 0.07
          );
        });

        tl.to(
          squareRef.current,
          {
            width: 0,
            height: 0,
            angle: 90,
            ease: 'expo.inOut',
            duration: 0.86,
            onUpdate: drawIrisFrame,
          },
          irisStart + 0.04
        );

        tl.to(
          root,
          {
            autoAlpha: 0,
            duration: 0.2,
            ease: 'power2.out',
          },
          irisStart + 0.92
        );

        startRaf = requestAnimationFrame(() => {
          if (!cancelled) {
            anim?.resize();
            tl.play(0);
          }
        });
      })
      .catch(() => {
        if (!cancelled) finishPreloader();
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(startRaf);
      masterTl?.kill();
      const instance = anim;
      anim = null;
      instance?.destroy();
      window.removeEventListener('resize', handleResize);
      document.body.style.overflow = prevOverflow;
    };
  }, [drawIrisFrame, sizeCanvases]);

  if (isDone) return null;

  return (
    <div
      ref={rootRef}
      data-site-preloader="true"
      aria-label="YadaLearn loading animation"
      className="fixed inset-0 w-screen h-[100dvh] z-[220] overflow-hidden select-none"
    >
      {/* Vibrant Flat-Vector Color Template Stage */}
      <div
        ref={stageRef}
        className="absolute inset-0 w-full h-full overflow-hidden bg-[#F3EFE2]"
      >
        <PreloaderColorTemplateBackdrop />

        {/* Full-viewport uncropped vector animation */}
        <div
          ref={svgContainerRef}
          className="absolute inset-0 w-full h-full flex items-center justify-center origin-center z-20 lottie-clean"
        />

        {/* Centered Platform Name & Slogan Reveal after the preloader animation ends */}
        <div
          ref={brandLockupRef}
          className="absolute inset-0 flex items-center justify-center px-6 text-center pointer-events-none z-30 opacity-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 45% at 50% 50%, rgba(16, 48, 28, 0.58) 0%, rgba(16, 48, 28, 0.28) 55%, rgba(16, 48, 28, 0) 100%)',
          }}
        >
          <p
            className="max-w-4xl font-extrabold tracking-[-0.03em] leading-[1.12] text-[2.25rem] sm:text-[3.5rem] lg:text-[4.25rem]"
            style={{
              fontFamily: 'var(--font-sans)',
              textShadow: '0 4px 24px rgba(10, 32, 18, 0.45)',
            }}
          >
            <span
              ref={nameRef}
              className="inline-block text-[#F3EFE2] opacity-0 will-change-transform mr-2 sm:mr-3"
            >
              YadaLearn:
            </span>
            <span
              ref={sloganRef}
              className="inline-block text-[#F5BE28] opacity-0 will-change-transform"
            >
              Every Lesson a Treasure
            </span>
          </p>
        </div>
      </div>

      {/* Diagonal Canvas Curtain Iris that sweeps open into the main application */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-[110svh] z-40 pointer-events-none opacity-0"
      />
    </div>
  );
};
