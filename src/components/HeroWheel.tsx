import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROGRAM_TRACKS, ProgramTrack } from '../data/yadalearnData';
import { LottieAnimation, LottieAnimationHandle, LottiePatternMask } from './LottieAnimation';
import { FullArrowIcon, OrganicChevronIcon, RoundIconButton } from './ScallopedButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroWheelProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onScrollToServices: () => void;
  heroCardFlipRef: React.RefObject<HTMLDivElement | null>;
  heroCardVerticalRef: React.RefObject<HTMLDivElement | null>;
  heroCardStickyRef: React.RefObject<HTMLDivElement | null>;
  isCurtainComplete?: boolean;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

/**
 * Exact `D1` Diagonal Split Canvas Backdrop behind the hero wheel:
 * Smoothly tweens `secondaryColor` across track switches and draws rotated diagonal wings.
 */
const DiagonalBackdropCanvas: React.FC<{ secondaryColor: string }> = ({ secondaryColor }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rgbRef = useRef(hexToRgb(secondaryColor));

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const isMobile = window.innerWidth <= 1024;
    const angle = isMobile ? 50 : window.innerWidth / Math.max(1, window.innerHeight) > 1405 / 748 ? 55 : 58;
    const d = isMobile ? 0.2 * h : 0;

    ctx.clearRect(0, 0, w, h);

    const fill = `rgb(${Math.round(rgbRef.current.r)}, ${Math.round(rgbRef.current.g)}, ${Math.round(rgbRef.current.b)})`;
    const wings = [
      { angle: -angle, x: -0.5 * w, y: -h, width: w, height: 2 * h, ox: 0.5 * w, oy: h - d },
      { angle: angle, x: 0.5 * w, y: -h + d, width: w, height: 2 * h, ox: 0.5 * w, oy: h - d },
    ];

    wings.forEach((wing) => {
      ctx.save();
      ctx.translate(wing.ox, wing.oy);
      ctx.rotate((wing.angle * Math.PI) / 180);
      ctx.translate(-wing.ox, -wing.oy);
      ctx.fillStyle = fill;
      ctx.fillRect(wing.x, wing.y, wing.width, wing.height);
      ctx.restore();
    });
  }, []);

  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * 1.1 * dpr;
      draw();
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [draw]);

  useEffect(() => {
    const target = hexToRgb(secondaryColor);
    gsap.killTweensOf(rgbRef.current);
    gsap.to(rgbRef.current, {
      r: target.r,
      g: target.g,
      b: target.b,
      duration: 0.7,
      ease: 'power2.out',
      onUpdate: draw,
    });
  }, [secondaryColor, draw]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-100"
    />
  );
};

/**
 * Quadrant 0 (`S1`): Sunburst Yellow `#FDCB40` + Animated Train + Blooming Flower + Rotating Sun + Pointer Face
 */
const QuadrantZeroArtwork: React.FC<{ active: boolean; dir: number; onSelect: () => void }> = ({
  active,
  dir,
  onSelect,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const kidNoPantsRef = useRef<LottieAnimationHandle>(null);
  const faceRef = useRef<SVGGElement>(null);
  const sunRef = useRef<SVGPathElement>(null);
  const scrollYRef = useRef(0);
  const faceBoxRef = useRef({ right: 0, bottom: 0, width: 0, height: 0 });

  // Pointer-tracking face (`A1`, clamped [-80, 80])
  useEffect(() => {
    const updateBox = () => {
      if (!faceRef.current) return;
      const rect = faceRef.current.getBoundingClientRect();
      faceBoxRef.current = {
        right: rect.right,
        bottom: rect.bottom + window.scrollY,
        width: rect.width,
        height: rect.height,
      };
    };
    updateBox();
    window.addEventListener('resize', updateBox);

    const onScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onMove = (e: PointerEvent) => {
      if (!faceRef.current) return;
      if (!active) {
        gsap.to(faceRef.current, { x: 0, y: 0, duration: 0.4 });
        return;
      }
      const cx = faceBoxRef.current.right - 0.5 * faceBoxRef.current.width;
      const cy = faceBoxRef.current.bottom - 0.5 * faceBoxRef.current.height;
      const dx = e.clientX - cx;
      const dy = e.clientY + scrollYRef.current - cy;
      gsap.to(faceRef.current, {
        x: Math.max(-80, Math.min(80, 0.08 * dx)),
        y: Math.max(-80, Math.min(80, 0.08 * dy)),
        duration: 0.35,
        ease: 'power2.out',
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('resize', updateBox);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, [active]);

  // Continuous SVG sun spin inside Quadrant 0
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sunRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(sunRef.current, {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 36,
        repeat: -1,
        ease: 'none',
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      onClick={onSelect}
      className="w-full h-[50%] absolute top-0 left-0 z-10 cursor-pointer"
      style={{ transform: 'rotate(0deg)', transformOrigin: 'bottom center' }}
    >
      <div ref={stageRef} className="relative w-full h-full will-change-transform">
        {/* Exact Reference Rolling Train Lottie (`top-[46.1%] left-[38.2%] w-[34.6%]`) */}
        <LottieAnimation
          path="/assets/lottie/program-0-to-3/train.json"
          renderer="svg"
          loop
          active={active}
          className="absolute top-[46.1%] left-[38.2%] w-[34.6%] h-auto z-10 pointer-events-none"
        />

        {/* Exact Reference Flower Character + Frame-Locked Polka Pattern Shorts (`top-[20.3%] left-[49.3%] w-[15%]`) */}
        <LottieAnimation
          ref={kidNoPantsRef}
          path="/assets/lottie/program-0-to-3/kid_flower_nopants.json"
          renderer="svg"
          loop
          active={active}
          className="absolute top-[20.3%] left-[49.3%] w-[15%] h-auto z-10 pointer-events-none"
        />
        <LottiePatternMask
          path="/assets/lottie/program-0-to-3/kid_flower_pants.json"
          containerRef={stageRef}
          syncSourceRef={kidNoPantsRef}
          active={active}
          useParallax
          lottieXPercent={0.493}
          lottieYPercent={0.203}
          lottieWidthPercent={0.15}
          className="absolute top-[20.3%] left-[49.3%] w-[15%] aspect-[493/1045] z-20 opacity-0 pointer-events-none"
          patternClassName="absolute top-0 left-0 w-full h-full z-10 pointer-events-none"
        />


        <svg className="w-full h-auto" width="2979" height="1495" viewBox="0 0 2979 1495" fill="none">
          <defs>
            <clipPath id="q0ClipOuter">
              <rect width="2979" height="1495" />
            </clipPath>
            <clipPath id="q0ClipTriangle" clipPathUnits="userSpaceOnUse">
              <path d="M1486.07 1494.94L4 4.00098H2979L1486.07 1494.94Z" />
            </clipPath>
          </defs>
          <g clipPath="url(#q0ClipOuter)">
            <g clipPath="url(#q0ClipTriangle)">
              <path d="M3429.72 -69.3486H-453.384V1272.28H3429.72V-69.3486Z" fill="#FDCB40" />
              {/* Rotating Scalloped Vermilion Sunburst */}
              <path
                ref={sunRef}
                d="M1975.71 1122.87C1958.24 1129.58 1946.19 1144.27 1942.12 1161.18C1934.11 1147.71 1920.39 1137.76 1903.69 1135.11C1885.21 1132.18 1867.41 1138.88 1855.44 1151.5C1855.24 1135.84 1848.34 1120.36 1835.2 1109.72C1820.66 1097.94 1801.9 1094.86 1785.21 1099.8C1792.88 1086.13 1794.63 1069.29 1788.59 1053.51C1781.88 1036.04 1767.18 1023.99 1750.26 1019.93C1763.74 1011.93 1773.69 998.208 1776.34 981.522C1779.28 963.048 1772.57 945.265 1759.94 933.299C1775.62 933.096 1791.1 926.202 1801.75 913.071C1813.54 898.536 1816.62 879.79 1811.67 863.105C1825.35 870.768 1842.2 872.523 1857.99 866.478C1875.47 859.777 1887.52 845.083 1891.58 828.171C1899.59 841.642 1913.32 851.592 1930.01 854.241C1948.5 857.173 1966.29 850.472 1978.26 837.85C1978.47 853.517 1985.36 868.991 1998.5 879.632C2013.04 891.416 2031.8 894.495 2048.49 889.548C2040.83 903.222 2039.07 920.066 2045.12 935.846C2051.82 953.313 2066.53 965.357 2083.45 969.421C2069.97 977.424 2060.01 991.144 2057.36 1007.83C2054.43 1026.3 2061.13 1044.09 2073.76 1056.05C2058.09 1056.26 2042.6 1063.15 2031.96 1076.28C2020.17 1090.82 2017.09 1109.56 2022.04 1126.25C2008.35 1118.58 1991.5 1116.83 1975.71 1122.87Z"
                fill="#FF2700"
              />
              {/* Cobalt Blue Arch Character */}
              <path
                d="M1558.42 692.48C1512.53 574.186 1345.12 573.983 1298.96 692.163L1298.51 693.351C1246.7 825.93 1146.16 933.718 1017.42 994.642L769.167 1100.98C772.746 1118.96 769.167 1314.91 769.167 1314.91H2219.48C2219.48 1314.91 2219.48 1155.25 2219.48 1115.14C2219.48 1115.14 1958.37 1048.6 1839.96 994.982C1721.56 941.371 1610.05 825.59 1558.4 692.468H1558.43L1558.42 692.48Z"
                fill="#006CFF"
              />
              {/* Pale Blush Circle */}
              <path
                d="M1651.55 1643.4C1859.07 1643.4 2027.29 1475.27 2027.29 1267.87C2027.29 1060.47 1859.07 892.333 1651.55 892.333C1444.04 892.333 1275.8 1060.47 1275.8 1267.87C1275.8 1475.27 1444.03 1643.4 1651.55 1643.4Z"
                fill="#FFC4C9"
              />
              {/* Geometric Study Blocks on Left */}
              <g>
                <path
                  d="M1047.13 860.104H1275.32V1014.63H1213.31V964.225C1213.31 938.212 1192.2 917.134 1166.2 917.134C1140.17 917.134 1119.08 938.235 1119.08 964.225V1014.63H1047.15V860.104H1047.12H1047.13Z"
                  fill="#FFC4C9"
                />
                <path d="M1231.96 713.546H1084.32V861.09H1231.96V713.546Z" fill="#FF2700" />
                <path d="M1242.54 1014.62H1047.05V1189.07H1242.54V1014.62Z" fill="#00D7D2" />
                <path d="M996.06 714.655H1186.63L1091.35 580.458L996.06 714.655Z" fill="#573DDE" />
              </g>
              {/* Directional Drifting White Clouds */}
              <g className={active ? (dir === -1 ? 'cloud-accross-animation-reverse' : 'cloud-accross-animation') : ''}>
                <path
                  d="M1995.17 771.979C2012.03 771.979 2025.71 752.35 2025.71 728.126C2025.71 703.901 2012.03 684.272 1995.17 684.272C1978.32 684.272 1964.65 703.901 1964.65 728.126C1964.65 752.339 1978.32 771.979 1995.17 771.979Z"
                  fill="#ffffff"
                />
                <path
                  d="M2046.31 771.979C2063.16 771.979 2076.83 752.35 2076.83 728.126C2076.83 703.901 2063.16 684.272 2046.31 684.272C2029.45 684.272 2015.78 703.901 2015.78 728.126C2015.78 752.339 2029.45 771.979 2046.31 771.979Z"
                  fill="#ffffff"
                />
              </g>
              {/* Birds */}
              <path
                d="M1847.16 683.514C1846.26 681.295 1841.06 670.077 1827.01 665.957C1817.84 663.263 1809.63 664.961 1805.53 666.217L1804.51 662.923C1808.95 661.565 1817.93 659.686 1827.99 662.64C1843.53 667.213 1849.33 679.744 1850.32 682.178L1847.14 683.48L1847.17 683.514H1847.16Z"
                fill="#006CFF"
              />
              <path
                d="M1850.34 683.514L1847.16 682.212C1848.16 679.744 1853.98 667.247 1869.5 662.674C1879.57 659.719 1888.55 661.565 1892.98 662.957L1891.96 666.251C1887.86 665.006 1879.68 663.274 1870.47 665.991C1856.46 670.111 1851.23 681.329 1850.32 683.548L1850.36 683.514H1850.34Z"
                fill="#006CFF"
              />
              <path
                d="M1922.09 634.691C1921.64 633.638 1918.97 628.329 1911.75 626.371C1906.95 625.069 1902.69 625.884 1900.55 626.518L1899.59 623.19C1902.06 622.477 1907.04 621.514 1912.63 623.043C1921.32 625.431 1924.62 631.985 1925.22 633.298L1922.06 634.691H1922.09Z"
                fill="#006CFF"
              />
              <path
                d="M1925.27 634.691L1922.12 633.298C1922.68 632.019 1925.96 625.431 1934.7 623.043C1940.3 621.514 1945.27 622.477 1947.74 623.19L1946.78 626.518C1944.65 625.895 1940.39 625.069 1935.57 626.371C1928.36 628.329 1925.72 633.638 1925.23 634.691H1925.26H1925.27Z"
                fill="#006CFF"
              />
            </g>
            {/* Pointer-tracking eyes + smile */}
            <g ref={faceRef} className="will-change-transform">
              <path
                d="M1396.027 680.8717C1401.711 680.8717 1406.3187 676.2642 1406.3187 670.5804C1406.3187 664.89666 1401.711 660.289062 1396.027 660.289062C1390.34309 660.289062 1385.735352 664.89666 1385.735352 670.5804C1385.735352 676.2642 1390.34309 680.8717 1396.027 680.8717Z"
                fill="#050505"
              />
              <path
                d="M1460.485 680.8717C1466.169 680.8717 1470.7767 676.2642 1470.7767 670.5804C1470.7767 664.89666 1466.169 660.289062 1460.485 660.289062C1454.8011 660.289062 1450.1934 664.89666 1450.1934 670.5804C1450.1934 676.2642 1454.8011 680.8717 1460.485 680.8717Z"
                fill="#050505"
              />
              <path
                d="M1428.3461 725.1965C1417.3924 725.1965 1407.6725 718.6365 1403.5498 708.4956L1406.1679 707.4424C1409.8392 716.5 1418.566 722.3678 1428.3461 722.3678C1438.1262 722.3678 1446.8231 716.5 1450.5245 707.4424L1453.1425 708.4956C1449.0198 718.6365 1439.2999 725.1965 1428.3461 725.1965Z"
                fill="#050505"
              />
            </g>
          </g>
        </svg>

        {/* Yellow Center Circle Anchor */}
        <svg
          className="w-full h-auto absolute top-0 left-0 z-12 pointer-events-none"
          width="2979"
          height="1495"
          viewBox="0 0 2979 1495"
          fill="none"
        >
          <g clipPath="url(#q0ClipTriangle)">
            <path
              d="M1486.07 1938.2C1731.01 1938.2 1929.57 1739.75 1929.57 1494.94C1929.57 1250.13 1731.01 1051.67 1486.07 1051.67C1241.13 1051.67 1042.56 1250.13 1042.56 1494.94C1042.56 1739.75 1241.13 1938.2 1486.07 1938.2Z"
              fill="#FDCB40"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};

/**
 * Quadrant 1 (`z1` + `O1`): Emerald Green `#00B351` + Interactive Wavy-Striped Hot-Air Balloon + Cycling SVG
 */
const QuadrantOneArtwork: React.FC<{ active: boolean; dir: number; onSelect: () => void }> = ({
  active,
  dir,
  onSelect,
}) => {
  const balloonPatternRef = useRef<SVGGElement>(null);
  const balloonSwingRef = useRef<SVGSVGElement>(null);

  // Scroll parallax inside wavy balloon pattern + gentle pendulum swing
  useEffect(() => {
    const onScroll = () => {
      if (active && balloonPatternRef.current) {
        gsap.set(balloonPatternRef.current, { y: 0.5 * window.scrollY });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [active]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !balloonSwingRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(balloonSwingRef.current, {
        rotation: 4,
        y: -14,
        transformOrigin: '50% 100%',
        duration: 3.2,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
    });

    return () => ctx.revert();
  }, []);

  const handleBalloonHover = () => {
    if (!balloonSwingRef.current) return;
    gsap.killTweensOf(balloonSwingRef.current);
    gsap.fromTo(
      balloonSwingRef.current,
      { rotation: -12, y: -20 },
      {
        rotation: 4,
        y: 0,
        duration: 2.2,
        ease: 'elastic.out(1.2, 0.5)',
      }
    );
  };

  return (
    <div
      onClick={onSelect}
      className="w-full h-[50%] absolute top-0 left-0 cursor-pointer"
      style={{ transform: 'rotate(90deg)', transformOrigin: 'bottom center' }}
    >
      <div className="relative w-full h-full will-change-transform">
        {/* Exact Reference Floating Hero Character Lottie (`top-[33%] left-[49.5%] w-[12.1%]`) */}
        <LottieAnimation
          path="/assets/lottie/program-3-to-18/program2-hero.json"
          renderer="svg"
          loop
          active={active}
          className="absolute top-[33%] left-[49.5%] w-[12.1%] h-auto z-10 pointer-events-none"
        />

        {/* Exact Reference Cycling Lottie (`top-[53.6%] left-[25.2%] w-[34%]`) */}
        <LottieAnimation
          path="/assets/lottie/0Program2/bike.json"
          renderer="svg"
          loop
          active={active}
          className="absolute top-[53.6%] left-[25.2%] w-[34%] h-auto z-10 pointer-events-none"
        />

        {/* Main Green Landscape SVG matching exact reference `z1` */}
        <svg className="w-full h-auto" width="2979" height="1495" viewBox="0 0 2979 1495" fill="none">
          <defs>
            <clipPath id="q1ClipOuter">
              <rect width="2979" height="1495" />
            </clipPath>
            <clipPath id="q1ClipTri" clipPathUnits="userSpaceOnUse">
              <path d="M-76.0089 -68.0076L1489.44 1498.27L3056.34 -68.0077L-76.0089 -68.0076Z" />
            </clipPath>
            <clipPath id="q1ClipStage" clipPathUnits="userSpaceOnUse">
              <path d="M772.75 249.972L2205.49 249.972L2199.69 1282.29L772.75 1282.29L772.75 249.972Z" />
            </clipPath>
          </defs>
          <g clipPath="url(#q1ClipOuter)">
            <g clipPath="url(#q1ClipTri)">
              <path d="M-237.36 -66.6743L3216.36 -66.6745L3202.38 1282.81L-237.36 1282.81L-237.36 -66.6743Z" fill="#00B351" />
              <path fillRule="evenodd" clipRule="evenodd" d="M1613.9 1066.24L841.873 1066.24L815.523 847.01L1613.9 847.01L1613.9 1066.24Z" fill="#C3F0EF" />
              <path
                className={active ? (dir === -1 ? 'cloud-accross-animation-25-reverse' : 'cloud-accross-animation-25') : ''}
                d="M1631.78 553.656C1628.76 534.923 1613.65 520.674 1595.46 520.674C1588.91 520.674 1582.77 522.532 1577.44 525.76C1575.61 505.6 1559.87 489.845 1540.73 489.845C1526.55 489.845 1514.25 498.498 1508.08 511.172C1503.45 508.907 1498.31 507.638 1492.9 507.638C1472.53 507.638 1456.01 525.488 1456.01 547.506C1456.01 549.601 1456.16 551.651 1456.45 553.656L1631.79 553.656L1631.78 553.656Z"
                fill="#ffffff"
              />
              <path
                className={active ? (dir === -1 ? 'cloud-accross-animation-35-reverse' : 'cloud-accross-animation-35') : ''}
                d="M2153.97 675.334C2154.11 673.544 2154.19 671.755 2154.19 669.931C2154.19 633.02 2126.5 603.097 2092.34 603.097C2077.12 603.097 2063.18 609.054 2052.41 618.908C2040.01 592.53 2014.68 574.453 1985.44 574.453C1950.18 574.453 1920.6 600.718 1912.53 636.135C1910.37 635.761 1908.16 635.557 1905.91 635.557C1884.57 635.557 1867.01 652.954 1864.67 675.334L2153.96 675.334L2153.97 675.334Z"
                fill="#ffffff"
              />
              <path d="M1301.39 531.74C1301.39 502.747 1259 479.244 1206.71 479.244C1154.42 479.244 1112.03 502.747 1112.03 531.74C1112.03 560.733 1154.42 584.236 1206.71 584.236C1259 584.236 1301.39 560.733 1301.39 531.74Z" fill="#004200" />
              <path d="M1319.57 621.114C1319.57 586.554 1269.04 558.538 1206.71 558.538C1144.38 558.538 1093.85 586.554 1093.85 621.114C1093.85 655.674 1144.38 683.69 1206.71 683.69C1269.04 683.69 1319.57 655.674 1319.57 621.114Z" fill="#004200" />
              <path d="M1291.35 708.992C1291.35 683.077 1253.45 662.068 1206.71 662.068C1159.96 662.068 1122.07 683.077 1122.07 708.992C1122.07 734.907 1159.96 755.916 1206.71 755.916C1253.45 755.916 1291.35 734.907 1291.35 708.992Z" fill="#004200" />
              <path d="M1177.53 678.911L1177.53 931.662L1235.86 931.662L1235.86 678.911L1177.53 678.911Z" fill="#FDCB40" />
              <path d="M1206.71 629.314L1177.53 678.911L1235.88 678.911L1206.71 629.314Z" fill="#E1DAC0" />
              <path d="M1206.71 629.315L1195.51 648.342L1217.89 648.342" fill="#FF2700" />
              <path d="M1269.11 797.482L1224.55 818.956L1217.76 804.221L1262.32 782.747L1269.11 797.482Z" fill="#FDCB40" />
              <g clipPath="url(#q1ClipStage)">
                <path
                  d="M876.281 952.703C938.579 961.708 988.653 927.424 1050.69 930.346C1224.28 938.523 1398.54 918.601 1583.05 846.647C1622.96 831.867 1662.7 816.565 1703.45 804.514L1703.87 804.39C1759.51 787.797 1817.56 778.204 1875.87 782.304C2018.55 792.384 2158.21 878.7 2229.17 1002.81C2251.68 1042.16 2266.39 1083.71 2277.08 1126.43L2208.61 1460.8L810.712 1174.18L876.293 952.703H876.281Z"
                  fill="#004100"
                />
                <path
                  d="M1117.41 1008.62C1124.11 1026.1 1138.81 1038.15 1155.72 1042.21C1142.25 1050.22 1132.3 1063.95 1129.65 1080.64C1126.72 1099.13 1133.42 1116.92 1146.04 1128.89C1130.37 1129.1 1114.9 1135.99 1104.26 1149.13C1092.48 1163.67 1089.4 1182.43 1094.35 1199.12C1080.67 1191.46 1063.83 1189.7 1048.05 1195.75C1030.59 1202.45 1018.55 1217.15 1014.48 1234.08C1006.48 1220.6 992.761 1210.64 976.078 1207.99C957.605 1205.06 939.824 1211.76 927.86 1224.39C927.656 1208.72 920.763 1193.23 907.634 1182.59C893.1 1170.8 874.357 1167.72 857.673 1172.67C865.336 1158.98 867.09 1142.13 861.046 1126.34C854.345 1108.87 839.654 1096.82 822.744 1092.75C836.213 1084.74 846.162 1071.02 848.81 1054.32C851.742 1035.84 845.041 1018.04 832.421 1006.07C848.086 1005.87 863.559 998.971 874.198 985.833C885.981 971.29 889.06 952.534 884.113 935.84C897.786 943.507 914.629 945.263 930.407 939.215C947.871 932.51 959.914 917.809 963.978 900.888C971.98 914.366 985.698 924.321 1002.38 926.971C1020.85 929.905 1038.64 923.2 1050.6 910.571C1050.8 926.247 1057.7 941.729 1070.83 952.376C1085.36 964.166 1104.1 967.247 1120.79 962.297C1113.12 975.979 1111.37 992.832 1117.41 1008.62Z"
                  fill="#004100"
                />
              </g>
              <g>
                <path d="M1053.72 915.068L1053.72 1074.96L1090.63 1074.96L1090.63 915.068L1053.72 915.068Z" fill="#FF2700" />
                <path d="M1072.17 883.706L1053.72 915.079L1090.63 915.079L1072.17 883.706Z" fill="#00FF5F" />
                <path d="M1127.08 826.487C1127.08 809.673 1102.5 796.043 1072.17 796.043C1041.85 796.043 1017.27 809.673 1017.27 826.487C1017.27 843.301 1041.85 856.932 1072.17 856.932C1102.5 856.932 1127.08 843.301 1127.08 826.487Z" fill="#A7FD94" />
                <path d="M1137.62 878.327C1137.62 858.285 1108.32 842.038 1072.17 842.038C1036.03 842.038 1006.73 858.285 1006.73 878.327C1006.73 898.368 1036.03 914.615 1072.17 914.615C1108.32 914.615 1137.62 898.368 1137.62 878.327Z" fill="#A7FD94" />
                <path d="M1121.26 929.294C1121.26 914.263 1099.29 902.078 1072.17 902.078C1045.06 902.078 1023.08 914.263 1023.08 929.294C1023.08 944.326 1045.06 956.511 1072.17 956.511C1099.29 956.511 1121.26 944.326 1121.26 929.294Z" fill="#A7FD94" />
              </g>
              <path d="M1364.4 1091.97C1364.4 1077.32 1352.53 1065.44 1337.89 1065.44C1323.25 1065.44 1311.38 1077.32 1311.38 1091.97C1311.38 1106.62 1323.25 1118.5 1337.89 1118.5C1352.53 1118.5 1364.4 1106.62 1364.4 1091.97Z" fill="#FFF6ED" />
              <path d="M1340.2 1089.83C1340.2 1080.61 1333.75 1073.13 1325.79 1073.13C1317.83 1073.13 1311.38 1080.61 1311.38 1089.83C1311.38 1099.05 1317.83 1106.52 1325.79 1106.52C1333.75 1106.52 1340.2 1099.05 1340.2 1089.83Z" fill="#050505" />
              <path d="M1448.76 1091.97C1448.76 1077.32 1436.89 1065.44 1422.25 1065.44C1407.61 1065.44 1395.74 1077.32 1395.74 1091.97C1395.74 1106.62 1407.61 1118.5 1422.25 1118.5C1436.89 1118.5 1448.76 1106.62 1448.76 1091.97Z" fill="#FFF6ED" />
              <path d="M1424.55 1089.83C1424.55 1080.61 1418.1 1073.13 1410.14 1073.13C1402.18 1073.13 1395.73 1080.61 1395.73 1089.83C1395.73 1099.05 1402.18 1106.52 1410.14 1106.52C1418.1 1106.52 1424.55 1099.05 1424.55 1089.83Z" fill="#050505" />
              <path d="M1637.88 1332.78C1637.88 1125.27 1469.78 957.042 1262.4 957.042C1055.01 957.042 886.899 1125.27 886.899 1332.78C886.899 1540.3 1055.01 1708.53 1262.4 1708.53C1469.78 1708.53 1637.88 1540.31 1637.88 1332.78Z" fill="#00B351" />
              <path d="M1932.65 1498.27C1932.65 1253.33 1734.22 1054.76 1489.44 1054.76C1244.66 1054.76 1046.22 1253.33 1046.22 1498.27C1046.22 1743.21 1244.66 1941.77 1489.44 1941.77C1734.22 1941.77 1932.65 1743.21 1932.65 1498.27Z" fill="#A7FD94" />
            </g>
          </g>
        </svg>

        {/* Exact Reference Wavy-Striped Hot-Air Balloon SVG (`O1`) with Hover Pendulum & Tether */}
        <svg
          ref={balloonSwingRef}
          onMouseEnter={handleBalloonHover}
          aria-hidden="true"
          className="absolute w-[18%] h-auto top-[14%] left-[58%] z-20 pointer-events-auto will-change-transform"
          width="297"
          height="460"
          viewBox="0 0 297 460"
          fill="none"
        >
          <defs>
            <pattern id="balloonPattern" x="0" y="0" width="151" height="72" patternUnits="userSpaceOnUse">
              <rect width="151" height="72" fill="#FF2700" />
              <path
                d="M75.2002 62.875C99.649 62.875 112.445 51.5572 122.727 42.4623C131.651 34.5742 137.541 29.3662 150.958 29.3662C164.389 29.3662 170.279 34.5742 179.19 42.4623C189.472 51.5572 202.255 62.875 226.717 62.875C251.178 62.875 263.961 51.5572 274.243 42.4623C283.154 34.5742 289.057 29.3662 302.475 29.3662C315.893 29.3662 321.795 34.5742 330.707 42.4623C340.989 51.5572 353.772 62.875 378.233 62.875C402.682 62.875 415.478 51.5572 425.76 42.4623C434.671 34.5742 440.574 29.3662 453.991 29.3662L453.991 0.227184C429.543 0.227185 416.747 11.545 406.465 20.6399C397.553 28.528 391.651 33.7357 378.233 33.7357C364.815 33.7357 358.913 28.528 350.001 20.6399C339.719 11.545 326.936 0.227189 302.475 0.22719C278.013 0.227191 265.23 11.545 254.948 20.6399C246.037 28.528 240.134 33.7357 226.717 33.7357C213.299 33.7357 207.396 28.528 198.485 20.6399C188.203 11.545 175.42 0.227196 150.958 0.227197C126.497 0.227198 113.714 11.545 103.432 20.6399C94.5079 28.528 88.6178 33.7357 75.2002 33.7357C61.7826 33.7357 55.8798 28.528 46.9686 20.6399C36.6864 11.545 23.8907 0.227202 -0.558108 0.227203L-0.558107 29.3662C12.8722 29.3662 18.7623 34.5742 27.6862 42.4623C37.9684 51.5572 50.7641 62.875 75.2129 62.875L75.2002 62.875Z"
                fill="#FF6CDB"
              />
            </pattern>
            <clipPath id="balloonClip" clipPathUnits="userSpaceOnUse">
              <path d="M4.66513 184.915L4.70325 184.915C1.61859 172.734 -0.120436 160.044 0.00650383 146.91C0.831615 64.9548 67.8944 -0.817744 149.809 0.00790165C231.711 0.833547 297.441 67.9398 296.616 149.895C296.476 163.182 294.445 175.96 291.056 188.167L291.094 188.167C291.094 188.167 290.663 252.174 150.482 367.079L160.066 399.686L130.73 399.393L141.406 367.257C120.042 350.769 29.6344 276.842 6.8993 193.045C6.20113 190.822 5.62993 188.573 5.03331 186.312C4.93176 185.842 4.74127 185.385 4.63972 184.915L4.66513 184.915Z" />
            </clipPath>
          </defs>
          <path d="M145 399 Q158 430 144 460" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M4.66513 184.915L4.70325 184.915C1.61859 172.733 -0.120436 160.044 0.00650383 146.91C0.831615 64.9546 67.8944 -0.817958 149.809 0.00768803C231.711 0.833334 297.441 67.9396 296.616 149.895C296.476 163.181 294.445 175.96 291.056 188.167L291.094 188.167C291.094 188.167 290.663 252.174 150.482 367.079L160.066 399.685L130.73 399.393L141.406 367.256C120.042 350.769 29.6344 276.841 6.8993 193.044C6.20113 190.822 5.62993 188.573 5.03331 186.312C4.93176 185.842 4.74127 185.385 4.63972 184.915L4.66513 184.915Z"
            fill="#FF2700"
          />
          <g clipPath="url(#balloonClip)">
            <g ref={balloonPatternRef}>
              <rect x="0" width="1000" height="1000" y="-500" fill="url(#balloonPattern)" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
};

/**
 * Quadrant 2 (`B1`): Aqua Grid Sky + Pink Studio Stage + Pointer-Tilting Spotlight Cone + Aoede Voice Orb SVG
 */
const QuadrantTwoArtwork: React.FC<{ active: boolean; dir: number; onSelect: () => void }> = ({
  active,
  dir,
  onSelect,
}) => {
  const gridRef = useRef<SVGPathElement>(null);
  const rotGroup1Ref = useRef<SVGGElement>(null);
  const rotGroup2Ref = useRef<SVGGElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (active && gridRef.current) {
        gsap.set(gridRef.current, { y: 0.25 * window.scrollY });
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!active) return;
      const deg = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 3;
      const targets = [rotGroup1Ref.current, rotGroup2Ref.current].filter(Boolean);
      if (targets.length) {
        gsap.to(targets, { rotate: deg, duration: 0.45, ease: 'power2.out' });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, [active]);

  return (
    <div
      onClick={onSelect}
      className="w-full h-[50%] absolute top-0 left-0 cursor-pointer"
      style={{ transform: 'rotate(180deg)', transformOrigin: 'bottom center' }}
    >
      <div className="relative w-full h-full will-change-transform">
        {/* Exact Reference Foreground Character Lottie (`top-[50.8%] left-[47.9%] w-[11.3%] z-[14]`) */}
        <LottieAnimation
          path="/assets/lottie/program-18-to-65/program3-hero.json"
          renderer="svg"
          loop
          active={active}
          className="absolute top-[50.8%] left-[47.9%] w-[11.3%] h-auto z-[14] pointer-events-none"
        />

        {/* Exact Reference Stage Illustration Lottie (`top-[17.96%] left-[38.4%] w-[34.25%] z-10`) */}
        <LottieAnimation
          path="/assets/lottie/0Program3/illu.json"
          renderer="svg"
          loop
          active={active}
          className="absolute top-[17.96%] left-[38.4%] w-[34.25%] h-auto z-10 pointer-events-none"
        />

        <svg className="w-full h-auto relative z-[12] will-change-transform" width="2979" height="1495" viewBox="0 0 2979 1495" fill="none">
          <defs>
            <clipPath id="q2ClipOuter">
              <rect width="2979" height="1495" />
            </clipPath>
            <clipPath id="q2ClipTri" clipPathUnits="userSpaceOnUse">
              <path d="M1492.93 1494.9L3281.7 -302.701L-322.702 -302.701L1492.93 1494.9Z" />
            </clipPath>
          </defs>
          <g clipPath="url(#q2ClipOuter)">
            <g clipPath="url(#q2ClipTri)">
              {/* Aqua Sky + Parallax Purple Window Grid */}
              <rect fill="#04C6C5" width="2979" height="1495" />
              <path
                ref={gridRef}
                d="M1099.82 503.303V562.205H1048.59V566.325H1099.82V625.227H1048.59V629.347H1099.82V688.25H1048.59V692.37H1099.82V751.272H1048.59V755.392H1099.82V814.294H1048.59V818.426H1099.82V877.328H1048.59V881.448H1099.82V940.35H1048.59V944.47H1099.82V1003.37H1048.59V1007.49H1099.82V1064.99H1103.95V1007.49H1155.56V1064.99H1159.69V1007.49H1211.3V1064.99H1215.42V1007.49H1267.04V1064.99H1271.16V1007.49H1322.77V1064.99H1326.89V1007.49H1378.51V1064.99H1382.63V1007.49H1434.24V1064.99H1438.37V1007.49H1490V1064.99H1494.12V1007.49H1545.73V1064.99H1549.85V1007.49H1601.47V1064.99H1605.59V1007.49H1657.2V1064.99H1661.32V1007.49H1712.94V1064.99H1717.06V1007.49H1768.67V1064.99H1772.79V1007.49H1824.41V1064.99H1828.53V1007.49H1880.14V1064.99H1884.26V1007.49H1935.88V1064.99H1940V1007.49H1980V1003.37H1940V944.47H1980V940.35H1940V881.448H1980V877.328H1940V818.426H1980V814.294H1940V755.392H1980V751.272H1940V692.37H1980V688.25H1940V629.347H1980V625.227H1940V566.325H1980V562.205H1940V503.303H1935.88V562.205H1884.26V503.303H1880.14V562.205H1828.53V503.303H1824.41V562.205H1772.79V503.303H1768.67V562.205H1717.06V503.303H1712.94V562.205H1661.32V503.303H1657.2V562.205H1605.59V503.303H1601.47V562.205H1549.85V503.303H1545.73V562.205H1494.12V503.303H1490V562.205H1438.37V503.303H1434.24V562.205H1382.63V503.303H1378.51V562.205H1326.89V503.303H1322.77V562.205H1271.16V503.303H1267.04V562.205H1215.42V503.303H1211.3V562.205H1159.69V503.303H1155.56V562.205H1103.95V503.303H1099.82Z"
                fill="#A864FD"
              />
              {/* Pink Architectural Frame + Deep Purple Stage */}
              <path d="M3315.04 591.268L1493.5 1386.82L-328.037 591.268L-328.037 -229.359L3315.04 -229.359L3315.04 591.268Z" fill="#F780D4" />
              <path d="M2259.62 727.163L707.689 727.163L780.878 1538.54L2259.62 1538.54L2259.62 727.163Z" fill="#5D2B75" />
              <path d="M1232.75 1514.73L1729.04 1514.73L1729.04 1130.11L1232.75 1130.11L1232.75 1514.73Z" fill="#A864FD" />
              {/* Center Pink Circle */}
              <path d="M1492.93 1051.68C1247.99 1051.68 1049.43 1250.12 1049.43 1494.9C1049.43 1739.68 1247.99 1938.11 1492.93 1938.11C1737.87 1938.11 1936.43 1739.68 1936.43 1494.9C1936.43 1250.12 1737.87 1051.68 1492.93 1051.68Z" fill="#F780D4" />
              {/* Studio Character on Left */}
              <path
                d="M1048.35 771.295C1048.35 771.295 1132.52 766.462 1134.8 697.701C1137.09 628.94 1115.33 525.465 1115.33 525.465L950.734 516.772L904.773 652.155L932.148 737.384L929.713 833.547L1054.88 832.981L1048.35 771.295Z"
                fill="#FD4401"
              />
              <path
                d="M932.147 737.384L939.147 660.157L1008.46 644.775L998.699 573.728C995.437 549.981 1018.83 531.418 1041.23 539.975L1084.79 556.603C1108.41 565.624 1134.32 550.434 1137.96 525.42C1140.67 506.834 1129.96 488.747 1112.21 482.579C1065.67 466.393 975.469 445.34 914.66 496.308C829.557 567.638 885.439 703.711 932.147 737.395V737.384Z"
                fill="#5D2B75"
              />
              <path d="M948.75 629.766C932.687 629.766 919.665 642.78 919.665 658.833C919.665 674.885 932.687 687.899 948.75 687.899C964.814 687.899 977.835 674.885 977.835 658.833C977.835 642.78 964.814 629.766 948.75 629.766Z" fill="#FD4401" />
              <path d="M1087.41 604.095C1081.53 604.095 1076.76 608.859 1076.76 614.735C1076.76 620.611 1081.53 625.375 1087.41 625.375C1093.29 625.375 1098.05 620.611 1098.05 614.735C1098.05 608.859 1093.29 604.095 1087.41 604.095Z" fill="#050505" />
              {/* Drifting Pure White Stepped Cloud */}
              <g className={active ? (dir === -1 ? 'cloud-accross-animation-45-reverse' : 'cloud-accross-animation-45') : ''}>
                <path d="M1454.12 442.173H1519.57C1546.67 442.173 1568.64 420.215 1568.64 393.129C1568.64 366.043 1546.67 344.085 1519.57 344.085H1454.12C1427.02 344.085 1405.05 366.043 1405.05 393.129C1405.05 420.215 1427.02 442.173 1454.12 442.173Z" fill="#ffffff" />
                <path d="M1455.34 489.36H1577.66C1599.27 489.36 1616.79 471.852 1616.79 450.254C1616.79 428.646 1599.27 411.137 1577.66 411.137H1455.34C1433.72 411.137 1416.2 428.645 1416.2 450.243V450.254C1416.2 471.852 1433.72 489.36 1455.34 489.36Z" fill="#ffffff" />
                <path d="M1390.11 489.36H1442.3C1463.91 489.36 1481.43 471.852 1481.43 450.254C1481.43 428.646 1463.91 411.137 1442.3 411.137H1390.11C1368.5 411.137 1350.98 428.645 1350.98 450.243V450.254C1350.98 471.852 1368.5 489.36 1390.11 489.36Z" fill="#ffffff" />
              </g>
              {/* Pointer-Tilting Acoustic Megaphone & Spotlight Beam */}
              <g ref={rotGroup1Ref} style={{ transformOrigin: '1310px 615px' }}>
                <path d="M1124.11 581.073C1113.2 581.073 1104.35 596.235 1104.35 614.939C1104.35 633.642 1113.2 648.804 1124.11 648.804C1135.03 648.804 1143.88 633.642 1143.88 614.939C1143.88 596.235 1135.03 581.073 1124.11 581.073Z" fill="#7B000D" />
                <path d="M1124.11 633.762V648.804L1310.62 661.481V568.385L1124.11 581.062V633.762Z" fill="#7B000D" />
                <path
                  d="M1262.32 769.971C1262.32 769.971 1271.16 709.97 1262.32 659.534C1253.49 609.099 1243.68 573.445 1266.24 571.702C1288.8 569.959 1275.42 543.643 1252.4 551.068C1252.4 551.068 1242.84 528.272 1213.25 553.184C1213.25 553.184 1206.97 536.75 1186.34 555.833C1186.34 555.833 1156.82 536.75 1159.25 586.586C1161.67 636.422 1189.93 769.982 1189.93 769.982H1262.32V769.971Z"
                  fill="#FD4401"
                />
              </g>
              <g ref={rotGroup2Ref} style={{ transformOrigin: '1310px 615px' }}>
                <path d="M1310.62 657.791L1364.96 661.481V568.385L1309.11 572.188L1310.62 657.791Z" fill="#CC52FF" />
                <path d="M1364.96 568.396C1349.95 568.396 1337.79 589.234 1337.79 614.939C1337.79 640.643 1349.95 661.481 1364.96 661.481C1379.97 661.481 1392.13 640.643 1392.13 614.939C1392.13 589.234 1379.97 568.396 1364.96 568.396Z" fill="#ffffff" />
                <path d="M1310.62 568.396C1295.61 568.396 1283.45 589.234 1283.45 614.939C1283.45 640.643 1295.61 661.481 1310.62 661.481C1325.62 661.481 1337.79 640.643 1337.79 614.939C1337.79 589.234 1325.62 568.396 1310.62 568.396Z" fill="#ffffff" />
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
};

/**
 * Quadrant 3 (`E1`): Teal Ocean `#14A8B3` + Striped Lighthouse Beam + Interactive 50-Point SVG Sea Wave (`sea2`)
 */
const QuadrantThreeArtwork: React.FC<{ active: boolean; dir: number; onSelect: () => void }> = ({
  active,
  dir,
  onSelect,
}) => {
  const seaPathRef = useRef<SVGPathElement>(null);
  const svgContainerRef = useRef<HTMLDivElement>(null);
  const waveStateRef = useRef({ value: 0 });
  const pointerSpeedYRef = useRef(0);
  const lastYRef = useRef(0);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerSpeedYRef.current = Math.max(-40, Math.min(40, e.clientY - lastYRef.current));
      lastYRef.current = e.clientY;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const triggerSeaRipple = useCallback(
    (clientX?: number) => {
      if (!active || !seaPathRef.current || !svgContainerRef.current) return;
      const rect = svgContainerRef.current.getBoundingClientRect();
      const rawX = clientX !== undefined ? ((clientX - rect.left) / Math.max(1, rect.width)) * 2979 : (277.223 + 2705.13) / 2;
      const center = Math.max(277.223, Math.min(2705.13, rawX));
      const amp = -pointerSpeedYRef.current * 0.8 || 18;

      gsap.killTweensOf(waveStateRef.current);
      waveStateRef.current.value = 0;
      gsap.to(waveStateRef.current, {
        value: 1,
        duration: 2.6,
        ease: 'power2.out',
        onUpdate: () => {
          if (!seaPathRef.current) return;
          const v = waveStateRef.current.value;
          const decay = 1 - v;
          const maxSpan = Math.max(center - 277.223, 2705.13 - center);
          const spread = v * maxSpan * 1.5;
          const pts: { x: number; y: number }[] = [];

          for (let k = 0; k <= 50; k++) {
            const x = 277.223 + 2427.907 * (k / 50);
            const dist = Math.abs(x - center);
            let yOffset = 0;
            if (dist <= spread) {
              const phase = (spread - dist) / (maxSpan * 0.3);
              yOffset = Math.sin(phase * Math.PI) * amp * decay;
            }
            pts.push({ x, y: 703.836 + yOffset });
          }

          let d = `M277.223 703.836`;
          for (let k = 0; k < pts.length - 1; k++) {
            const p0 = pts[k];
            const p1 = pts[k + 1];
            d += ` Q ${p0.x} ${p0.y} ${(p0.x + p1.x) / 2} ${(p0.y + p1.y) / 2}`;
          }
          const last = pts[pts.length - 1];
          d += ` L ${last.x} ${last.y} L 2705.13 703.836 L 2705.13 1491.4 L 277.223 1491.4 L 277.223 703.836 Z`;
          seaPathRef.current.setAttribute('d', d);
        },
        onComplete: () => {
          seaPathRef.current?.setAttribute(
            'd',
            'M277.223 703.836 C 1200 703.836 1800 703.836 2705.13 703.836 C 2705.13 703.836 2705.13 1491.4 2705.13 1491.4 C 2705.13 1491.4 277.223 1491.4 277.223 1491.4 C 277.223 1491.4 277.223 703.836 277.223 703.836 Z'
          );
        },
      });
    },
    [active]
  );

  return (
    <div
      onClick={onSelect}
      className="w-full h-[50%] absolute top-0 left-0 cursor-pointer"
      style={{ transform: 'rotate(270deg)', transformOrigin: 'bottom center' }}
    >
      <div ref={svgContainerRef} className="relative w-full h-full will-change-transform">
        {/* Exact Reference Lighthouse Sweeping Beam Lottie (`top-[26.8%] left-[23.65%] w-[23.3%]`) */}
        <LottieAnimation
          path="/assets/lottie/0Program4/lighthouse.json"
          renderer="svg"
          loop
          active={active}
          className="absolute top-[26.8%] left-[23.65%] w-[23.3%] h-auto z-[14] pointer-events-none"
        />

        {/* Exact Reference Guy & Lady-Face Lotties (`z-[14]`) */}
        <LottieAnimation
          path="/assets/lottie/0Program4/guy.json"
          renderer="svg"
          loop
          active={active}
          className="absolute top-[45%] left-[37.8%] w-[12.1%] h-auto z-[14] pointer-events-none"
        />
        <LottieAnimation
          path="/assets/lottie/0Program4/lady-face.json"
          renderer="svg"
          loop
          active={active}
          className="absolute top-[29.6%] left-[41.5%] w-[32%] h-auto z-[14] pointer-events-none"
        />

        <svg className="w-full h-auto relative z-[12]" width="2979" height="1495" viewBox="0 0 2979 1495" fill="none">
          <defs>
            <clipPath id="q3ClipOuter">
              <rect width="2979" height="1495" />
            </clipPath>
            <clipPath id="q3ClipTri" clipPathUnits="userSpaceOnUse">
              <path d="M1489.56 1491.4L3217.69 -220.023L-302.7 -268.029L1489.56 1491.4Z" />
            </clipPath>
            <clipPath id="q3LighthouseClip" clipPathUnits="userSpaceOnUse">
              <path d="M1010.44 814.31H1094.22L1081.93 569.759H1022.72L1010.44 814.31Z" />
            </clipPath>
          </defs>
          <g clipPath="url(#q3ClipOuter)">
            <g clipPath="url(#q3ClipTri)">
              <path d="M3437.72 1274.81V-538.728H-453.384V1274.81H3437.72Z" fill="#14A8B3" />
              <path d="M1216.47 696.18C1216.47 756.537 1265.36 805.465 1325.68 805.465C1386 805.465 1434.89 756.537 1434.89 696.18C1434.89 635.824 1386 586.896 1325.68 586.896C1265.36 586.896 1216.47 635.824 1216.47 696.18Z" fill="#FF2700" />
              {/* Drifting White Clouds */}
              <path
                className={active ? (dir === -1 ? 'cloud-accross-animation-25-reverse' : 'cloud-accross-animation-25') : ''}
                d="M1924.26 443.849C1920.57 443.577 1916.81 443.747 1913.22 442.784C1904.01 440.032 1898.8 432.342 1887.63 434.256C1883.16 434.879 1878.77 436.997 1874.19 436.306C1869.78 435.728 1865.96 432.081 1861.66 429.703C1854.67 425.558 1845.67 425.512 1838.64 429.612C1834.26 431.991 1830.42 435.717 1825.95 436.306C1822.85 436.793 1819.76 435.932 1816.75 435.162C1807.58 432.342 1800.89 434.958 1793.22 440.044C1791.36 441.12 1789.46 442.06 1787.41 442.66C1782.09 444.279 1775.91 443.204 1770.29 444.789C1764.13 446.239 1758.1 451.698 1758.43 458.278C1758.65 465.323 1765.26 470.114 1771.74 471.258C1777.12 472.391 1782.91 471.575 1787.89 473.217C1793.2 474.848 1797.62 479.164 1803.1 480.783C1809.28 482.992 1815.63 480.783 1821.61 479.039C1828.86 476.751 1834.59 482.414 1840.76 485.2C1846.8 487.93 1853.85 487.839 1859.8 485.019C1864.17 483.116 1867.99 479.515 1872.77 478.733C1876.14 478.133 1879.55 479.288 1882.81 480.285C1887.29 481.735 1892.16 482.346 1896.71 480.862C1901.89 479.288 1906.27 475.551 1910.89 473.568C1916.25 471.337 1922.26 472.447 1927.92 471.303C1930.37 470.862 1932.62 470.137 1934.59 468.981C1938.46 466.784 1941.31 462.854 1941.7 458.743C1942.73 450.056 1932.56 444.053 1924.43 443.872H1924.23L1924.26 443.849Z"
                fill="#ffffff"
              />
              <path
                className={active ? (dir === -1 ? 'cloud-accross-animation-35-reverse' : 'cloud-accross-animation-35') : ''}
                d="M1751.17 563.712C1746.16 563.338 1741.05 563.576 1736.17 562.262C1723.66 558.525 1716.57 548.071 1701.4 550.676C1695.34 551.514 1689.37 554.402 1683.16 553.462C1677.16 552.68 1671.99 547.72 1666.13 544.492C1656.63 538.863 1644.4 538.795 1634.85 544.356C1628.9 547.584 1623.69 552.646 1617.61 553.45C1613.39 554.107 1609.2 552.941 1605.11 551.887C1592.65 548.059 1583.56 551.616 1573.14 558.513C1570.63 559.974 1568.04 561.254 1565.25 562.07C1558.02 564.267 1549.62 562.806 1541.99 564.969C1533.63 566.94 1525.43 574.358 1525.87 583.306C1526.18 592.888 1535.17 599.4 1543.96 600.952C1551.28 602.492 1559.14 601.382 1565.91 603.625C1573.12 605.833 1579.14 611.7 1586.58 613.897C1594.97 616.899 1603.6 613.897 1611.73 611.53C1621.57 608.416 1629.37 616.117 1637.75 619.9C1645.95 623.615 1655.54 623.49 1663.62 619.651C1669.55 617.057 1674.76 612.176 1681.24 611.1C1685.82 610.284 1690.46 611.847 1694.88 613.206C1700.97 615.177 1707.58 616.004 1713.77 613.988C1720.81 611.847 1726.77 606.773 1733.05 604.078C1740.34 601.054 1748.51 602.549 1756.2 600.997C1759.51 600.397 1762.58 599.411 1765.26 597.848C1770.51 594.87 1774.4 589.512 1774.93 583.929C1776.33 572.127 1762.52 563.972 1751.45 563.723L1751.19 563.7L1751.17 563.712Z"
                fill="#ffffff"
              />
              {/* Interactive Rippling Sea Surface (`sea2`) */}
              <path
                ref={seaPathRef}
                className="sea2"
                d="M277.223 703.836 C 1200 703.836 1800 703.836 2705.13 703.836 C 2705.13 703.836 2705.13 1491.4 2705.13 1491.4 C 2705.13 1491.4 277.223 1491.4 277.223 1491.4 C 277.223 1491.4 277.223 703.836 277.223 703.836 Z"
                fill="#56D3D2"
              />
              {/* Purple Coastal Cliffs + Striped Red/White Lighthouse */}
              <path
                d="M862.17 882.73H1172.89C1172.89 882.73 1166.88 814.525 1081.67 812.52C996.477 810.516 1035.36 726.25 942.351 741.314C847.071 756.74 822.804 654.783 722.045 724.71V882.73H862.17Z"
                fill="#5C25EE"
              />
              <path d="M1010.44 814.31H1094.22L1081.93 569.759H1022.72L1010.44 814.31Z" fill="#ffffff" />
              <g clipPath="url(#q3LighthouseClip)">
                {[380.4, 426.77, 473.13, 519.48, 565.33, 611.92, 658.29, 704.65, 751.01, 796.86].map((yPos) => (
                  <path key={yPos} d={`M1124.82 ${yPos}V${yPos - 23.3}H952.616V${yPos}H1124.82Z`} fill="#FF2700" />
                ))}
              </g>
              {/* Invisible Pointer Hit Surface over Sea */}
              <path
                d="M2705.13 1491.4V703.836H277.223V1491.4H2705.13Z"
                fill="rgba(0,0,0,0)"
                onMouseEnter={(e) => triggerSeaRipple(e.clientX)}
                onMouseLeave={(e) => triggerSeaRipple(e.clientX)}
              />
              {/* Light Turquoise Center Circle */}
              <circle cx="1489" cy="1494" r="443" fill="#B9ECEA" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
};

export const HeroWheel: React.FC<HeroWheelProps> = ({
  activeIndex,
  onChangeIndex,
  onScrollToServices,
  heroCardFlipRef,
  heroCardVerticalRef,
  heroCardStickyRef,
  isCurtainComplete = true,
}) => {
  const activeTrack: ProgramTrack = PROGRAM_TRACKS[activeIndex];
  const heroSectionRef = useRef<HTMLElement>(null);
  const wheelOffsetRef = useRef<HTMLDivElement>(null);
  const wheelRotatorRef = useRef<HTMLDivElement>(null);
  const wheelHoverNudgeRef = useRef<HTMLDivElement>(null);
  const controlsWrapRef = useRef<HTMLDivElement>(null);

  const cardTitleRef = useRef<HTMLHeadingElement>(null);
  const cardTagRef = useRef<HTMLSpanElement>(null);
  const cardDescRef = useRef<HTMLParagraphElement>(null);
  const cardBtnRef = useRef<HTMLButtonElement>(null);

  const [spinDir, setSpinDir] = useState<number>(1);
  const cumulativeAngleRef = useRef(0);
  const prevIndexRef = useRef(activeIndex);
  const isFirstRender = useRef(true);
  const userInteractedRef = useRef(false);
  const controlsHiddenRef = useRef(false);
  const dragState = useRef<{ active: boolean; startX: number; moved: boolean }>({
    active: false,
    startX: 0,
    moved: false,
  });

  // Match reference wheel offset: x: '-50%', y: '-8.95%' (desktop) / '-10.95%' (<=1024px)
  useEffect(() => {
    const updateOffset = () => {
      if (!wheelOffsetRef.current) return;
      const isMobile = window.innerWidth <= 1024;
      gsap.set(wheelOffsetRef.current, {
        x: '-50%',
        y: isMobile ? '-10.95%' : '-8.95%',
      });
    };
    updateOffset();
    window.addEventListener('resize', updateOffset);
    return () => window.removeEventListener('resize', updateOffset);
  }, []);

  // Subtle idle auto-advance every 10s until user interacts
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (userInteractedRef.current) return;
      if (window.scrollY > window.innerHeight * 0.5) return;
      onChangeIndex((activeIndex + 1) % PROGRAM_TRACKS.length);
    }, 10000);
    return () => window.clearInterval(timer);
  }, [activeIndex, onChangeIndex]);

  // Elastic bounce-in on HeroCard (`c` starts at translate-y-[15vw]) when Curtain completes
  useEffect(() => {
    const el = heroCardVerticalRef.current;
    if (!el || !isCurtainComplete) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.killTweensOf(el);
    gsap.to(el, {
      y: 0,
      duration: prefersReduced ? 0.01 : 0.9,
      ease: 'elastic.out(1, 0.8)',
    });
  }, [isCurtainComplete, heroCardVerticalRef]);

  // Entrance & scroll hide/show for CarouselControls (`I1`)
  useEffect(() => {
    const wrap = controlsWrapRef.current;
    if (!wrap || !isCurtainComplete) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const btns = wrap.querySelectorAll('button');

    if (prefersReduced) {
      gsap.set(btns, { y: '0%', autoAlpha: 1 });
      return;
    }

    gsap.fromTo(
      btns,
      { y: '100%', autoAlpha: 0 },
      { y: '0%', autoAlpha: 1, ease: 'elastic.out(2, 0.8)', duration: 1, stagger: 0.1, delay: 0.15 }
    );

    const onScroll = () => {
      const shouldHide = window.scrollY > 10;
      if (shouldHide && !controlsHiddenRef.current) {
        controlsHiddenRef.current = true;
        gsap.to(btns, { y: '100%', autoAlpha: 0, duration: 0.35, stagger: 0.05, ease: 'power2.in' });
      } else if (!shouldHide && controlsHiddenRef.current) {
        controlsHiddenRef.current = false;
        gsap.to(btns, { y: '0%', autoAlpha: 1, duration: 0.9, stagger: 0.08, ease: 'elastic.out(1.6, 0.8)' });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isCurtainComplete]);

  // Rotate GSAP wheel cleanly along shortest path + stagger card contents
  useEffect(() => {
    const prev = prevIndexRef.current;
    let delta = activeIndex - prev;
    if (delta > 2) delta -= 4;
    if (delta < -2) delta += 4;

    if (!isFirstRender.current && delta !== 0) {
      setSpinDir(Math.sign(delta) || 1);
      cumulativeAngleRef.current -= delta * 90;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (wheelRotatorRef.current) {
        gsap.killTweensOf(wheelRotatorRef.current);
        gsap.to(wheelRotatorRef.current, {
          rotation: cumulativeAngleRef.current,
          duration: prefersReduced ? 0.01 : 0.95,
          ease: 'back.out(1.2)',
        });
      }

      const dir = Math.sign(delta);
      const targets = [
        cardTitleRef.current,
        cardTagRef.current,
        cardDescRef.current,
        cardBtnRef.current,
      ].filter(Boolean);

      if (!prefersReduced && targets.length) {
        gsap.killTweensOf(targets);
        gsap.fromTo(
          targets,
          { x: dir * 240, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'elastic.out(1, 0.9)',
            stagger: 0.06,
          }
        );
      }
    }

    isFirstRender.current = false;
    prevIndexRef.current = activeIndex;
  }, [activeIndex]);

  const rotateBy = (step: number) => {
    userInteractedRef.current = true;
    const nextIdx = (activeIndex + step + PROGRAM_TRACKS.length) % PROGRAM_TRACKS.length;
    onChangeIndex(nextIdx);
  };

  const handleControlHover = (dir: -1 | 0 | 1) => {
    if (!wheelHoverNudgeRef.current) return;
    if (dir === 0) {
      gsap.to(wheelHoverNudgeRef.current, {
        rotation: 0,
        duration: 0.9,
        ease: 'elastic.out(1.1, 0.9)',
      });
    } else {
      gsap.to(wheelHoverNudgeRef.current, {
        rotation: dir * -5,
        duration: 0.45,
        ease: 'expo.out',
      });
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragState.current = { active: true, startX: e.clientX, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragState.current.active || !wheelHoverNudgeRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 8) dragState.current.moved = true;
    const clampedTilt = Math.max(-6, Math.min(6, dx * 0.04));
    gsap.to(wheelHoverNudgeRef.current, {
      rotation: clampedTilt,
      duration: 0.16,
      ease: 'power2.out',
    });
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent) => {
    if (!dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    dragState.current.active = false;

    if (wheelHoverNudgeRef.current) {
      gsap.to(wheelHoverNudgeRef.current, {
        rotation: 0,
        duration: 0.85,
        ease: 'elastic.out(1.1, 0.9)',
      });
    }

    if (Math.abs(dx) > 48) {
      rotateBy(dx < 0 ? 1 : -1);
    }
  };

  const handleSelectQuadrant = (idx: number) => {
    if (!dragState.current.moved) {
      userInteractedRef.current = true;
      onChangeIndex(idx);
    }
  };

  return (
    <>
      {/* Hero Wheel Background Section (`h-[110svh]` matching reference) */}
      <section
        ref={heroSectionRef}
        id="top"
        aria-label="YadaLearn Programs Wheel"
        style={{ backgroundColor: activeTrack.primaryColor }}
        className="h-[110svh] w-full overflow-hidden absolute z-10 top-0 left-0 transition-colors duration-700 ease-in-out select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
      >
        {/* Reference Diagonal Split Canvas Backdrop (`D1`) */}
        <DiagonalBackdropCanvas secondaryColor={activeTrack.secondaryColor} />

        {/* Exact Reference Oversized Wheel (`aspect-[3341/3352] h-[calc(3352/982*70svh)] lg:h-[calc(3352/982*100svh)]`) */}
        <div
          ref={wheelOffsetRef}
          aria-hidden="true"
          style={{ touchAction: 'none' }}
          className="aspect-[3341/3352] h-[calc(3352/982*70svh)] lg:h-[calc(3352/982*100svh)] absolute left-[50%] origin-center cursor-grab active:cursor-grabbing"
        >
          <div ref={wheelHoverNudgeRef} className="w-full h-full relative will-change-transform">
            <div ref={wheelRotatorRef} className="w-full h-full relative will-change-transform">
              <QuadrantZeroArtwork
                active={activeIndex === 0}
                dir={spinDir}
                onSelect={() => handleSelectQuadrant(0)}
              />
              <QuadrantOneArtwork
                active={activeIndex === 1}
                dir={spinDir}
                onSelect={() => handleSelectQuadrant(1)}
              />
              <QuadrantTwoArtwork
                active={activeIndex === 2}
                dir={spinDir}
                onSelect={() => handleSelectQuadrant(2)}
              />
              <QuadrantThreeArtwork
                active={activeIndex === 3}
                dir={spinDir}
                onSelect={() => handleSelectQuadrant(3)}
              />
            </div>
          </div>
        </div>

        {/* Exact Reference CarouselControls (`I1`) anchored inside Hero section */}
        <div
          ref={controlsWrapRef}
          className="flex justify-between items-center absolute left-[50%] -translate-x-1/2 bottom-[calc(10svh+11.5625rem)] lg:bottom-[calc(10svh+3.5625rem)] w-[8.1875rem] lg:w-[59rem] z-30 pointer-events-none"
        >
          <RoundIconButton
            aria-label="left"
            onClick={() => rotateBy(-1)}
            onEnterCallback={() => handleControlHover(-1)}
            onLeaveCallback={() => handleControlHover(0)}
            className="pointer-events-auto w-[3.5625rem] h-[3.5625rem] lg:w-15 lg:h-15 shadow-sm"
          >
            <FullArrowIcon className="rotate-180 w-6 lg:w-7 h-auto" />
          </RoundIconButton>

          <RoundIconButton
            aria-label="right"
            onClick={() => rotateBy(1)}
            onEnterCallback={() => handleControlHover(1)}
            onLeaveCallback={() => handleControlHover(0)}
            className="pointer-events-auto w-[3.5625rem] h-[3.5625rem] lg:w-15 lg:h-15 shadow-sm"
          >
            <FullArrowIcon className="w-6 lg:w-7 h-auto" />
          </RoundIconButton>
        </div>

        {/* Pure White Drifting Cloud Foreground matching reference hero-carousel */}
        <svg
          aria-hidden="true"
          className="h-auto w-[9.875rem] lg:w-[22.8125rem] hero-cloud-drift absolute bottom-[18svh] left-0 z-10 pointer-events-none opacity-90"
          viewBox="0 0 365 180"
          fill="none"
        >
          <path
            d="M132.565 179.442C167.036 179.442 194.98 139.272 194.98 89.7208C194.98 40.1694 167.036 0 132.565 0C98.0934 0 70.1489 40.1694 70.1489 89.7208C70.1489 139.272 98.0934 179.442 132.565 179.442Z"
            fill="#ffffff"
          />
          <path
            d="M237.12 179.442C271.591 179.442 299.536 139.272 299.536 89.7208C299.536 40.1694 271.591 0 237.12 0C202.649 0 174.704 40.1694 174.704 89.7208C174.704 139.272 202.649 179.442 237.12 179.442Z"
            fill="#ffffff"
          />
          <path
            d="M321.334 152.398C345.414 152.398 364.934 124.336 364.934 89.721C364.934 55.1056 345.414 27.0443 321.334 27.0443C297.255 27.0443 277.734 55.1056 277.734 89.721C277.734 124.336 297.255 152.398 321.334 152.398Z"
            fill="#ffffff"
          />
          <path
            d="M43.5997 152.398C67.6791 152.398 87.1994 124.336 87.1994 89.721C87.1994 55.1056 67.6791 27.0443 43.5997 27.0443C19.5203 27.0443 0 55.1056 0 89.721C0 124.336 19.5203 152.398 43.5997 152.398Z"
            fill="#ffffff"
          />
        </svg>
      </section>

      {/* Exact Reference Sticky 3D Flip Hero Card (`wt`: pt-[100svh] h-[300svh] z-50, sticky starts y:-50% so card peeks below illustration) */}
      <div className="absolute top-[0svh] left-0 w-full pt-[100svh] h-[300svh] z-50 pointer-events-none">
        <div
          ref={heroCardStickyRef}
          className="sticky top-0 h-[100svh] w-full flex justify-center items-center px-[1.25rem]"
        >
          <div
            ref={heroCardVerticalRef}
            className="translate-y-[15vw] perspective-[1200px] will-change-transform z-30"
          >
            <div ref={heroCardFlipRef} className="backface-hidden will-change-transform">
              <div
                style={{ backgroundColor: activeTrack.cardBg }}
                className="pointer-events-auto card h-[20.9375rem] lg:h-[26.375rem] px-[1.875rem] lg:px-[3.125rem] py-[1.875rem] lg:py-[2.625rem] flex flex-col items-center justify-start text-center overflow-hidden transition-colors duration-500 shadow-lg"
              >
                <h1
                  ref={cardTitleRef}
                  style={{ color: activeTrack.cardTitleColor }}
                  className="title-3 mb-4 lg:mb-5"
                >
                  {activeTrack.title}
                </h1>

                <span ref={cardTagRef} className="tag-inverse mb-5 lg:mb-6">
                  {activeTrack.tag}
                </span>

                <p ref={cardDescRef} className="text-body text-white max-w-[27ch]">
                  {activeTrack.summary}
                </p>

                <div className="mt-auto">
                  <button
                    ref={cardBtnRef}
                    type="button"
                    onClick={onScrollToServices}
                    aria-label="Scroll to YadaLearn core features"
                    className="btn-round w-[3.125rem] h-[3.125rem] !bg-transparent border-2 border-white flex items-center justify-center hover:scale-110 transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <OrganicChevronIcon className="w-3 h-auto" fill="#ffffff" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
