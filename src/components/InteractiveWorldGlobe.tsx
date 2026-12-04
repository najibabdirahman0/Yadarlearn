import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCw } from 'lucide-react';

export type ContinentId =
  | 'north-america'
  | 'south-america'
  | 'europe'
  | 'africa'
  | 'asia'
  | 'oceania';

export interface WorldContinent {
  id: ContinentId;
  numericId: number;
  name: string;
  tagline: string;
  centerLonDeg: number;
  centerLatDeg: number;
  accentHex: string;
}

export const WORLD_CONTINENTS: Record<ContinentId, WorldContinent> = {
  'north-america': {
    id: 'north-america',
    numericId: 1,
    name: 'NORTH AMERICA',
    tagline: 'Pacific & East Coast study hubs',
    centerLonDeg: -82,
    centerLatDeg: 36,
    accentHex: '#14b8a6',
  },
  'south-america': {
    id: 'south-america',
    numericId: 2,
    name: 'SOUTH AMERICA',
    tagline: 'Spanish, Portuguese & IGCSE circles',
    centerLonDeg: -44,
    centerLatDeg: -14,
    accentHex: '#22c55e',
  },
  europe: {
    id: 'europe',
    numericId: 3,
    name: 'EUROPE',
    tagline: 'UK, France & European live rooms',
    centerLonDeg: 6,
    centerLatDeg: 22,
    accentHex: '#f59e0b',
  },
  africa: {
    id: 'africa',
    numericId: 4,
    name: 'AFRICA',
    tagline: 'MENA & East Africa community hubs',
    centerLonDeg: 5,
    centerLatDeg: 1,
    accentHex: '#fbbf24',
  },
  asia: {
    id: 'asia',
    numericId: 5,
    name: 'ASIA',
    tagline: 'South & East Asia study squads',
    centerLonDeg: 62,
    centerLatDeg: 28,
    accentHex: '#3b82f6',
  },
  oceania: {
    id: 'oceania',
    numericId: 6,
    name: 'AUSTRALIA & OCEANIA',
    tagline: 'Southern hemisphere weekend clubs',
    centerLonDeg: 92,
    centerLatDeg: -33,
    accentHex: '#fef3c7',
  },
};

const CONTINENT_BY_NUMERIC_ID: Record<number, WorldContinent> = {
  1: WORLD_CONTINENTS['north-america'],
  2: WORLD_CONTINENTS['south-america'],
  3: WORLD_CONTINENTS.europe,
  4: WORLD_CONTINENTS.africa,
  5: WORLD_CONTINENTS.asia,
  6: WORLD_CONTINENTS.oceania,
};

export interface WorldLandmark {
  id: string;
  name: string;
  continentId: ContinentId;
  regionTag: string;
  vibeNote: string;
  /** Exact calibrated spherical coordinates on the 4-view stitched 360° globe */
  lonDeg: number;
  latDeg: number;
  accentHex: string;
}

const GLOBE_FRONT_URL =
  '/assets/aistudio/3568151f-6158-46a6-a824-30c26c689c79_removalai_preview_e00b2bb4.png';
const GLOBE_EAST_URL = '/assets/aistudio/Screenshot_2026-12-04_165822_ad8facd9.png';
const GLOBE_BACK_URL =
  '/assets/aistudio/0ef886d2-07cc-438d-9619-0a91937c9fe0_removalai_preview_6f86a861.png';
const GLOBE_WEST_URL = '/assets/aistudio/Screenshot_2026-12-04_165841_3d7caa3e.png';
const CUTOUT_SHEET_URL = '/assets/img/global-hubs-world.png';
const EXACT_CLOUD_FALLBACK_URL =
  'https://res.cloudinary.com/qttvx9qg/image/upload/v1796321648/content.png';

export const WORLD_LANDMARKS: WorldLandmark[] = [
  {
    id: 'pacific-pines',
    name: 'PACIFIC CASCADES',
    continentId: 'north-america',
    regionTag: 'West Coast • North America',
    vibeNote: 'Cozy Pacific timezone study squads',
    lonDeg: -95.9,
    latDeg: 44.6,
    accentHex: '#22c55e',
  },
  {
    id: 'statue-of-liberty',
    name: 'STATUE OF LIBERTY',
    continentId: 'north-america',
    regionTag: 'New York • East Coast',
    vibeNote: 'Late-night essay sprints & live language jams',
    lonDeg: -70.6,
    latDeg: 30.4,
    accentHex: '#14b8a6',
  },
  {
    id: 'andes-peaks',
    name: 'ANDES PEAKS',
    continentId: 'south-america',
    regionTag: 'South America • West',
    vibeNote: 'Spanish fluency & IGCSE math circles',
    lonDeg: -49.5,
    latDeg: -22.4,
    accentHex: '#2668fd',
  },
  {
    id: 'amazon-canopy',
    name: 'AMAZON BASIN',
    continentId: 'south-america',
    regionTag: 'Brazil • Latin America',
    vibeNote: 'Portuguese + global culture exchange',
    lonDeg: -38.3,
    latDeg: -16.5,
    accentHex: '#00b351',
  },
  {
    id: 'eiffel-tower',
    name: 'EIFFEL TOWER',
    continentId: 'europe',
    regionTag: 'Paris • Europe',
    vibeNote: 'Live French sessions straight from Europe',
    lonDeg: -2.2,
    latDeg: 19.6,
    accentHex: '#f59e0b',
  },
  {
    id: 'big-ben',
    name: 'BIG BEN',
    continentId: 'europe',
    regionTag: 'London • UK',
    vibeNote: 'IGCSE exam prep HQ & British English',
    lonDeg: 14.8,
    latDeg: 25.7,
    accentHex: '#d97706',
  },
  {
    id: 'pyramids-giza',
    name: 'PYRAMIDS OF GIZA',
    continentId: 'africa',
    regionTag: 'Cairo • MENA',
    vibeNote: 'Arabic tracks, Aoede drills & study hubs',
    lonDeg: 10.7,
    latDeg: 7.2,
    accentHex: '#fbbf24',
  },
  {
    id: 'acacia-savanna',
    name: 'GREAT RIFT SAVANNA',
    continentId: 'africa',
    regionTag: 'East Africa',
    vibeNote: 'Swahili roots & live peer study rooms',
    lonDeg: 15.0,
    latDeg: -6.4,
    accentHex: '#10b981',
  },
  {
    id: 'taj-mahal',
    name: 'TAJ MAHAL',
    continentId: 'asia',
    regionTag: 'Agra • South Asia',
    vibeNote: 'STEM, coding & IGCSE Olympiad prep',
    lonDeg: 44.3,
    latDeg: 11.4,
    accentHex: '#f8fafc',
  },
  {
    id: 'mount-fuji',
    name: 'MOUNT FUJI',
    continentId: 'asia',
    regionTag: 'Tokyo • East Asia',
    vibeNote: 'Japanese fluency & late-evening Aoede chats',
    lonDeg: 64.1,
    latDeg: 19.3,
    accentHex: '#3b82f6',
  },
  {
    id: 'sydney-opera',
    name: 'SYDNEY OPERA HOUSE',
    continentId: 'oceania',
    regionTag: 'Sydney • Oceania',
    vibeNote: 'Southern hemisphere weekend study club',
    lonDeg: 91.0,
    latDeg: -35.8,
    accentHex: '#fef3c7',
  },
];

interface CameraViewData {
  data: Uint8ClampedArray;
  w: number;
  h: number;
  cx: number;
  cy: number;
  r: number;
  camLonDeg: number;
  hScale: number;
  pitchRad: number;
  gain: [number, number, number];
}

interface SampledPixel {
  r: number;
  g: number;
  b: number;
  a: number;
}

function latLonToUnitVector(lat: number, lon: number): THREE.Vector3 {
  const cosLat = Math.cos(lat);
  return new THREE.Vector3(
    cosLat * Math.sin(lon),
    Math.sin(lat),
    cosLat * Math.cos(lon)
  ).normalize();
}

function detectSoftwareWebGL(renderer: THREE.WebGLRenderer): boolean {
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const info = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|Software Rasterizer|Microsoft Basic Render/i.test(info);
  } catch {
    return false;
  }
}

function wrapDegSigned(deg: number): number {
  let d = ((deg + 180) % 360 + 360) % 360 - 180;
  if (d < -180) d += 360;
  return d;
}

function smoothstep01(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Computes cyclic weight on the circle (degrees) inside [minDeg, maxDeg]
 * with smooth feather widths (fadeIn, fadeOut).
 */
function cyclicIntervalWeight(
  lonDeg: number,
  startDeg: number,
  endDeg: number,
  fadeInDeg: number,
  fadeOutDeg: number
): number {
  // Normalize lon relative to startDeg into [0, 360)
  const rel = ((lonDeg - startDeg) % 360 + 360) % 360;
  const span = ((endDeg - startDeg) % 360 + 360) % 360;
  if (rel > span) return 0;
  const wIn = fadeInDeg > 0 ? smoothstep01(0, fadeInDeg, rel) : 1;
  const wOut = fadeOutDeg > 0 ? smoothstep01(0, fadeOutDeg, span - rel) : 1;
  return Math.min(wIn, wOut);
}

function extractImagePixels(img: HTMLImageElement): {
  data: Uint8ClampedArray;
  w: number;
  h: number;
} {
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, w, h);
  return { data: ctx.getImageData(0, 0, w, h).data, w, h };
}

function sampleViewAtSpherePoint(
  view: CameraViewData,
  lonDeg: number,
  ny: number
): SampledPixel | null {
  const relLon = wrapDegSigned(lonDeg - view.camLonDeg);
  const localLon = THREE.MathUtils.degToRad(relLon * view.hScale);
  if (Math.abs(localLon) > Math.PI * 0.48) return null;

  const cosLat = Math.sqrt(Math.max(0.001, 1 - ny * ny));
  const wx = cosLat * Math.sin(localLon);
  const wy = ny;
  const wz = cosLat * Math.cos(localLon);

  // Tilt world vector into view camera frame: camY = wy*cos(pitch) + wz*sin(pitch)
  const sinP = Math.sin(view.pitchRad);
  const cosP = Math.cos(view.pitchRad);
  const cx = wx;
  const cy = wy * cosP + wz * sinP;
  const cz = -wy * sinP + wz * cosP;

  if (cz <= 0.04) return null;

  const radial = Math.hypot(cx, cy);
  if (radial > 0.962) return null;

  const pxF = view.cx + cx * view.r;
  const pyF = view.cy - cy * view.r;

  const x0 = Math.floor(pxF);
  const y0 = Math.floor(pyF);
  const x1 = Math.min(view.w - 1, x0 + 1);
  const y1 = Math.min(view.h - 1, y0 + 1);
  if (x0 < 0 || y0 < 0 || x0 >= view.w || y0 >= view.h) return null;

  const fx = pxF - x0;
  const fy = pyF - y0;

  const i00 = (y0 * view.w + x0) * 4;
  const i10 = (y0 * view.w + x1) * 4;
  const i01 = (y1 * view.w + x0) * 4;
  const i11 = (y1 * view.w + x1) * 4;

  const d = view.data;
  const w00 = (1 - fx) * (1 - fy);
  const w10 = fx * (1 - fy);
  const w01 = (1 - fx) * fy;
  const w11 = fx * fy;

  const a = (d[i00 + 3] * w00 + d[i10 + 3] * w10 + d[i01 + 3] * w01 + d[i11 + 3] * w11) / 255;
  if (a < 0.45) return null;

  let r = d[i00] * w00 + d[i10] * w10 + d[i01] * w01 + d[i11] * w11;
  let g = d[i00 + 1] * w00 + d[i10 + 1] * w10 + d[i01 + 1] * w01 + d[i11 + 1] * w11;
  let b = d[i00 + 2] * w00 + d[i10 + 2] * w10 + d[i01 + 2] * w01 + d[i11 + 2] * w11;

  // Strip white/orange background removal halo near outer sphere rim while keeping clay coastlines sharp
  if (radial > 0.895 && r > 175 && g > 55 && g < 175 && b < 95) return null;
  if (radial > 0.915 && r > 215 && g > 215 && b > 215) return null;

  r = Math.min(255, r * view.gain[0]);
  g = Math.min(255, g * view.gain[1]);
  b = Math.min(255, b * view.gain[2]);

  const edgeMask = radial <= 0.942 ? 1 : 1 - smoothstep01(0.942, 0.962, radial);
  return { r, g, b, a: a * edgeMask };
}

function classifyContinentAt(lonDeg: number, latDeg: number): number {
  if (latDeg < -55 || latDeg > 74) return 0;

  // 1: North America & Greenland (stops cleanly at Bering Strait & Panama)
  if ((lonDeg >= -175 && lonDeg <= -14 && latDeg >= 6.5) || (lonDeg >= 158 && latDeg >= 48)) {
    return 1;
  }
  // 2: South America
  if (lonDeg >= -98 && lonDeg <= -18 && latDeg < 6.5 && latDeg >= -54) {
    return 2;
  }
  // 3: Europe (UK, Western/Central/Southern Europe, Scandinavia)
  if (latDeg >= 15.8 && lonDeg >= -20 && lonDeg < (latDeg >= 28 ? 21.5 : 23.5)) {
    return 3;
  }
  // 4: Africa & Madagascar
  if (latDeg < 15.8 && latDeg >= -40 && lonDeg >= -20 && lonDeg <= 24.5) {
    return 4;
  }
  // 6: Australia & Oceania (clear of Indonesia/PNG north of -20.5°)
  if (latDeg <= -20.5 && latDeg >= -50 && lonDeg >= 65 && lonDeg <= 165) {
    return 6;
  }
  // 5: Asia (Middle East, India, Siberia, East & SE Asia)
  return 5;
}

interface BakedGlobeOutput {
  colorCanvas: HTMLCanvasElement;
  bumpCanvas: HTMLCanvasElement;
  regionIdData: Uint8Array;
  regionMaskData: Uint8Array;
  continentLookup: Uint8Array;
  maskW: number;
  maskH: number;
}

/**
 * Stitches the user's 4 exact swirling-wave globe images (FRONT, EAST, BACK, WEST)
 * into a seamless, zero-stretch 360° equirectangular sphere map, tactile clay bump map,
 * and pixel-accurate continent mask textures for unmistakable GPU hover highlighting.
 */
function bake4ViewGlobeMaps(
  frontImg: HTMLImageElement,
  eastImg: HTMLImageElement,
  backImg: HTMLImageElement,
  westImg: HTMLImageElement
): BakedGlobeOutput {
  const fPx = extractImagePixels(frontImg);
  const ePx = extractImagePixels(eastImg);
  const bPx = extractImagePixels(backImg);
  const wPx = extractImagePixels(westImg);

  const frontView: CameraViewData = {
    ...fPx,
    cx: 262.0,
    cy: 250.0,
    r: 208.0,
    camLonDeg: 0.0,
    hScale: 0.82,
    pitchRad: THREE.MathUtils.degToRad(2.0),
    gain: [1.0, 1.0, 1.0],
  };

  const eastView: CameraViewData = {
    ...ePx,
    cx: 259.0,
    cy: 319.5,
    r: 214.0,
    camLonDeg: 96.0,
    hScale: 0.86,
    pitchRad: THREE.MathUtils.degToRad(3.5),
    gain: [1.03, 1.04, 1.03],
  };

  const backView: CameraViewData = {
    ...bPx,
    cx: 250.0,
    cy: 256.5,
    r: 218.0,
    camLonDeg: -170.0, // +190° central Pacific
    hScale: 0.64,
    pitchRad: THREE.MathUtils.degToRad(4.0),
    gain: [1.05, 1.06, 1.05],
  };

  const westView: CameraViewData = {
    ...wPx,
    cx: 255.5,
    cy: 260.5,
    r: 218.5,
    camLonDeg: -60.0,
    hScale: 0.88,
    pitchRad: THREE.MathUtils.degToRad(5.0),
    gain: [1.01, 1.02, 1.02],
  };

  const outW = 2048;
  const outH = 1024;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = outW;
  colorCanvas.height = outH;
  const octx = colorCanvas.getContext('2d')!;
  const outImg = octx.createImageData(outW, outH);
  const od = outImg.data;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = outW;
  bumpCanvas.height = outH;
  const bctx = bumpCanvas.getContext('2d')!;
  const bumpImg = bctx.createImageData(outW, outH);
  const bd = bumpImg.data;

  // Polar ocean fill matching North Arctic cyan & South Sea deep wave blue
  const northOcean: [number, number, number] = [14, 148, 198];
  const southOcean: [number, number, number] = [16, 80, 138];

  for (let cy = 0; cy < outH; cy++) {
    const theta = (cy / outH) * Math.PI;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const ny = cosT;

    const polarT = smoothstep01(-1, 1, ny);
    const baseOceanR = northOcean[0] * polarT + southOcean[0] * (1 - polarT);
    const baseOceanG = northOcean[1] * polarT + southOcean[1] * (1 - polarT);
    const baseOceanB = northOcean[2] * polarT + southOcean[2] * (1 - polarT);

    for (let cx = 0; cx < outW; cx++) {
      const u = cx / outW;
      const phi = u * Math.PI * 2;
      const nx = -Math.cos(phi) * sinT;
      const nz = Math.sin(phi) * sinT;

      const lonDeg = THREE.MathUtils.radToDeg(Math.atan2(nx, nz)); // [-180, +180]
      const idx = (cy * outW + cx) * 4;

      // Overlapping sector weights covering full 360° with clean ocean-corridor transitions
      const wFront = cyclicIntervalWeight(lonDeg, -28, 42, 8, 10);
      const wEast = cyclicIntervalWeight(lonDeg, 32, 160, 10, 12);
      const wBack = cyclicIntervalWeight(lonDeg, 148, -106, 12, 12);
      const wWest = cyclicIntervalWeight(lonDeg, -118, -20, 12, 8);

      const candidates: Array<{ view: CameraViewData; weight: number }> = [
        { view: frontView, weight: wFront },
        { view: eastView, weight: wEast },
        { view: backView, weight: wBack },
        { view: westView, weight: wWest },
      ];

      let accR = 0;
      let accG = 0;
      let accB = 0;
      let accW = 0;

      for (const c of candidates) {
        if (c.weight <= 0.001) continue;
        const px = sampleViewAtSpherePoint(c.view, lonDeg, ny);
        if (!px) continue;
        const w = c.weight * px.a;
        accR += px.r * w;
        accG += px.g * w;
        accB += px.b * w;
        accW += w;
      }

      let r = baseOceanR;
      let g = baseOceanG;
      let b = baseOceanB;
      if (accW > 0.001) {
        const blend = Math.min(1, accW);
        const sr = accR / accW;
        const sg = accG / accW;
        const sb = accB / accW;
        r = baseOceanR * (1 - blend) + sr * blend;
        g = baseOceanG * (1 - blend) + sg * blend;
        b = baseOceanB * (1 - blend) + sb * blend;
      }

      od[idx] = Math.round(r);
      od[idx + 1] = Math.round(g);
      od[idx + 2] = Math.round(b);
      od[idx + 3] = 255;

      const isLand = r > 170 && g > 120 && b < 120;
      const isMonument = r > 180 && g > 180 && b > 175;
      const hVal = isMonument ? 240 : isLand ? 185 : 22;
      bd[idx] = hVal;
      bd[idx + 1] = hVal;
      bd[idx + 2] = hVal;
      bd[idx + 3] = 255;
    }
  }

  octx.putImageData(outImg, 0, 0);
  bctx.putImageData(bumpImg, 0, 0);

  // Build 512x256 morphological land & continent masks aligned 1:1 with sphere UVs
  const maskW = 512;
  const maskH = 256;
  const rawLand = new Uint8Array(maskW * maskH);
  const closedLand = new Uint8Array(maskW * maskH);
  const continentLookup = new Uint8Array(maskW * maskH);

  for (let my = 0; my < maskH; my++) {
    const baseY = my * 4;
    for (let mx = 0; mx < maskW; mx++) {
      const baseX = mx * 4;
      let landHits = 0;
      for (let dy = 0; dy < 4; dy += 2) {
        for (let dx = 0; dx < 4; dx += 2) {
          const pIdx = ((baseY + dy) * outW + (baseX + dx)) * 4;
          const pr = od[pIdx];
          const pg = od[pIdx + 1];
          const pb = od[pIdx + 2];
          if (pr > 168 && pg > 118 && pb < 120) {
            landHits++;
          }
        }
      }
      if (landHits >= 2) {
        rawLand[my * maskW + mx] = 1;
      }
    }
  }

  // Pass 1: close monument cutouts & border lines inside continents
  for (let my = 0; my < maskH; my++) {
    for (let mx = 0; mx < maskW; mx++) {
      const i = my * maskW + mx;
      if (rawLand[i]) {
        closedLand[i] = 1;
        continue;
      }
      let cnt = 0;
      for (let ky = -2; ky <= 2; ky++) {
        const ny = THREE.MathUtils.clamp(my + ky, 0, maskH - 1);
        for (let kx = -2; kx <= 2; kx++) {
          const nx = (mx + kx + maskW) % maskW;
          cnt += rawLand[ny * maskW + nx];
        }
      }
      if (cnt >= 11) {
        closedLand[i] = 1;
      }
    }
  }

  // Pass 2: prune tiny isolated ocean sails/specks & assign each land cell to a continent ID
  for (let my = 0; my < maskH; my++) {
    const theta = ((my + 0.5) / maskH) * Math.PI;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const latDeg = THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(cosT, -1, 1)));

    for (let mx = 0; mx < maskW; mx++) {
      const i = my * maskW + mx;
      if (!closedLand[i]) continue;
      let cnt = 0;
      for (let ky = -2; ky <= 2; ky++) {
        const ny = THREE.MathUtils.clamp(my + ky, 0, maskH - 1);
        for (let kx = -2; kx <= 2; kx++) {
          const nx = (mx + kx + maskW) % maskW;
          cnt += closedLand[ny * maskW + nx];
        }
      }
      if (cnt < 8) continue;

      const u = (mx + 0.5) / maskW;
      const phi = u * Math.PI * 2;
      const sx = -Math.cos(phi) * sinT;
      const sz = Math.sin(phi) * sinT;
      const lonDeg = THREE.MathUtils.radToDeg(Math.atan2(sx, sz));
      continentLookup[i] = classifyContinentAt(lonDeg, latDeg);
    }
  }

  // Pass 3: pack GPU textures with flipY=false row order (row 0 = bottom / South Pole v=0)
  // regionIdData (NearestFilter): R = continentId / 6 (including 5-cell coastal halo so glow stays crisp)
  // regionMaskData (LinearFilter): R = coastline outline glow, G = land interior fill, B = smooth vertex lift
  const regionIdData = new Uint8Array(maskW * maskH * 4);
  const regionMaskData = new Uint8Array(maskW * maskH * 4);

  for (let my = 0; my < maskH; my++) {
    const texRow = maskH - 1 - my;
    for (let mx = 0; mx < maskW; mx++) {
      const i = my * maskW + mx;
      const outIdx = (texRow * maskW + mx) * 4;
      const ownId = continentLookup[i];

      if (ownId > 0) {
        let diffCnt = 0;
        let interiorCnt = 0;
        for (let ky = -3; ky <= 3; ky++) {
          const ny = THREE.MathUtils.clamp(my + ky, 0, maskH - 1);
          for (let kx = -3; kx <= 3; kx++) {
            const nx = (mx + kx + maskW) % maskW;
            const nid = continentLookup[ny * maskW + nx];
            if (nid === ownId) {
              interiorCnt++;
            } else if (Math.abs(ky) <= 2 && Math.abs(kx) <= 2) {
              diffCnt++;
            }
          }
        }
        const edgeStrength = diffCnt > 0 ? Math.min(1, 0.55 + diffCnt * 0.065) : 0;
        const smoothLift = Math.min(1, interiorCnt / 32);

        regionIdData[outIdx] = Math.round((ownId / 6) * 255);
        regionIdData[outIdx + 3] = 255;

        regionMaskData[outIdx] = Math.round(edgeStrength * 255);
        regionMaskData[outIdx + 1] = 255;
        regionMaskData[outIdx + 2] = Math.round(smoothLift * 255);
        regionMaskData[outIdx + 3] = 255;
      } else {
        let bestDistSq = 999;
        let nearestId = 0;
        for (let ky = -4; ky <= 4; ky++) {
          const ny = THREE.MathUtils.clamp(my + ky, 0, maskH - 1);
          for (let kx = -4; kx <= 4; kx++) {
            const dSq = kx * kx + ky * ky;
            if (dSq > 18 || dSq >= bestDistSq) continue;
            const nx = (mx + kx + maskW) % maskW;
            const nid = continentLookup[ny * maskW + nx];
            if (nid > 0) {
              bestDistSq = dSq;
              nearestId = nid;
            }
          }
        }
        if (nearestId > 0) {
          const dist = Math.sqrt(bestDistSq);
          const edgeHalo = Math.pow(Math.max(0, 1 - dist / 4.6), 1.25) * 0.96;
          const landFeather = Math.max(0, 1 - dist / 2.0) * 0.35;
          const liftFeather = Math.max(0, 1 - dist / 4.0) * 0.55;

          regionIdData[outIdx] = Math.round((nearestId / 6) * 255);
          regionIdData[outIdx + 3] = 255;

          regionMaskData[outIdx] = Math.round(edgeHalo * 255);
          regionMaskData[outIdx + 1] = Math.round(landFeather * 255);
          regionMaskData[outIdx + 2] = Math.round(liftFeather * 255);
          regionMaskData[outIdx + 3] = 255;
        } else {
          regionIdData[outIdx + 3] = 255;
          regionMaskData[outIdx + 3] = 255;
        }
      }
    }
  }

  return { colorCanvas, bumpCanvas, regionIdData, regionMaskData, continentLookup, maskW, maskH };
}

interface CutoutSpec {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  excludeGlobeBlue?: boolean;
}

/**
 * Extracts exact undamaged floating elements (clouds, sun, boats, golden waves)
 * straight from the user's shared content.png asset without stretching or slicing.
 */
function extractCutoutTexture(
  srcImg: HTMLImageElement,
  spec: CutoutSpec,
  maxAnisotropy: number
): { texture: THREE.CanvasTexture; aspect: number; worldScaleBase: number } {
  const srcW = srcImg.naturalWidth || srcImg.width;
  const srcH = srcImg.naturalHeight || srcImg.height;
  const scale = srcW / 1254;

  const x1 = Math.max(0, Math.floor(spec.x1 * scale));
  const y1 = Math.max(0, Math.floor(spec.y1 * scale));
  const x2 = Math.min(srcW, Math.ceil(spec.x2 * scale));
  const y2 = Math.min(srcH, Math.ceil(spec.y2 * scale));
  const cw = Math.max(2, x2 - x1);
  const ch = Math.max(2, y2 - y1);

  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(srcImg, x1, y1, cw, ch, 0, 0, cw, ch);

  if (spec.excludeGlobeBlue) {
    const cx = 632.5 * scale;
    const cy = 626.5 * scale;
    const sphereR = 480.0 * scale;
    const imgData = ctx.getImageData(0, 0, cw, ch);
    const d = imgData.data;
    for (let py = 0; py < ch; py++) {
      for (let px = 0; px < cw; px++) {
        const gx = x1 + px;
        const gy = y1 + py;
        const dist = Math.hypot(gx - cx, gy - cy);
        const i = (py * cw + px) * 4;
        if (dist <= sphereR + 3 * scale) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          // Preserve white cloud/shadow while masking out blue ocean & brown globe edge
          const isCloudWhite = r > 188 && g > 182 && b > 175;
          if (!isCloudWhite) {
            d[i + 3] = 0;
          }
        }
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;

  // Size proportional to original globe radius (480px on 1254px)
  const worldScaleBase = (ch / (480 * scale)) * 1.15;
  return { texture: tex, aspect: cw / ch, worldScaleBase };
}

interface OrbitSprite {
  sprite: THREE.Sprite;
  normal: THREE.Vector3;
  baseAlt: number;
  phase: number;
  bobAmp: number;
}

interface LandmarkRuntime {
  landmark: WorldLandmark;
  continentNumericId: number;
  normal: THREE.Vector3;
  root: THREE.Group;
  dotMesh: THREE.Mesh;
  focusRing: THREE.Mesh;
  outerRing: THREE.Mesh;
  beaconGroup: THREE.Group;
  pinStem: THREE.Mesh;
  pinHead: THREE.Mesh;
  pinHaloRing: THREE.Mesh;
  hitMesh: THREE.Mesh;
  dotMat: THREE.MeshBasicMaterial;
  focusMat: THREE.MeshBasicMaterial;
  outerMat: THREE.MeshBasicMaterial;
  stemMat: THREE.MeshBasicMaterial;
  headMat: THREE.MeshBasicMaterial;
  haloMat: THREE.MeshBasicMaterial;
}

interface InteractiveWorldGlobeProps {
  selectedId: string | null;
  onSelectLandmark: (landmark: WorldLandmark | null) => void;
}

export const InteractiveWorldGlobe: React.FC<InteractiveWorldGlobeProps> = ({
  selectedId,
  onSelectLandmark,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  const selectedIdRef = useRef<string | null>(selectedId);
  selectedIdRef.current = selectedId;

  const onSelectRef = useRef(onSelectLandmark);
  onSelectRef.current = onSelectLandmark;

  const [hoveredLandmark, setHoveredLandmark] = useState<WorldLandmark | null>(null);
  const [hoveredContinent, setHoveredContinent] = useState<WorldContinent | null>(null);
  const [assetReady, setAssetReady] = useState(false);
  const hoveredIdRef = useRef<string | null>(null);
  const hoveredContinentRef = useRef<WorldContinent | null>(null);

  const controlsApiRef = useRef<{ focusLandmark: (id: string) => void; resetSpin: () => void } | null>(
    null
  );

  useEffect(() => {
    if (selectedId && controlsApiRef.current) {
      controlsApiRef.current.focusLandmark(selectedId);
    }
  }, [selectedId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = Math.max(300, container.clientWidth);
    const height = Math.max(300, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    const isSw = detectSoftwareWebGL(renderer);
    renderer.setPixelRatio(isSw ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 30);
    const updateCameraDistance = (w: number, h: number) => {
      const aspect = Math.max(0.55, w / h);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
      const minExtent = Math.min(1, aspect);
      // Frames the globe generously large while preserving orbiting clouds & boats inside container bounds
      camera.position.set(0, 0.04, 1.3 / (tanHalfFov * minExtent));
      camera.lookAt(0, 0, 0);
    };
    updateCameraDistance(width, height);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.94);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffdf7, 0.36);
    keyLight.position.set(-3.5, 4.0, 5.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbbe6ff, 0.14);
    rimLight.position.set(4.0, -2.0, -3.5);
    scene.add(rimLight);

    const highlightPoint = new THREE.PointLight(0xffe08a, 0, 1.5, 2);
    scene.add(highlightPoint);

    // Master rotating 3D globe group — contains Earth sphere, clickable hotspots, AND all
    // clouds, sun, boats & waves so dragging or spinning rotates EVERY element together in 3D space.
    const globeGroup = new THREE.Group();
    globeGroup.rotation.x = 0.06;
    scene.add(globeGroup);

    const fallbackTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1, THREE.RGBAFormat);
    fallbackTex.needsUpdate = true;

    const shaderUniforms = {
      uRegionIdTex: { value: fallbackTex as THREE.Texture },
      uRegionMaskTex: { value: fallbackTex as THREE.Texture },
      uHoverContinent: { value: 0 },
      uHoverStrength: { value: 0 },
      uSpotDir: { value: new THREE.Vector3(0, 0, 1) },
      uSpotStrength: { value: 0 },
      uTime: { value: 0 },
    };

    const sphereGeo = new THREE.SphereGeometry(1, isSw ? 64 : 96, isSw ? 48 : 64);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.92,
      metalness: 0.0,
      envMapIntensity: 0.07,
      bumpScale: 0.026,
    });
    sphereMat.customProgramCacheKey = () => 'yadalearn-clay-continent-highlight-v1';
    sphereMat.onBeforeCompile = (shader) => {
      shader.uniforms.uRegionIdTex = shaderUniforms.uRegionIdTex;
      shader.uniforms.uRegionMaskTex = shaderUniforms.uRegionMaskTex;
      shader.uniforms.uHoverContinent = shaderUniforms.uHoverContinent;
      shader.uniforms.uHoverStrength = shaderUniforms.uHoverStrength;
      shader.uniforms.uSpotDir = shaderUniforms.uSpotDir;
      shader.uniforms.uSpotStrength = shaderUniforms.uSpotStrength;
      shader.uniforms.uTime = shaderUniforms.uTime;

      shader.vertexShader =
        `
uniform sampler2D uRegionIdTex;
uniform sampler2D uRegionMaskTex;
uniform float uHoverContinent;
uniform float uHoverStrength;
varying vec2 vRegionUv;
varying vec3 vLocalDir;
` + shader.vertexShader;

      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
#include <begin_vertex>
#ifdef USE_UV
  vRegionUv = uv;
#else
  vRegionUv = vec2(0.0);
#endif
vLocalDir = normalize(position);
float vContinentId = floor(texture2D(uRegionIdTex, vRegionUv).r * 6.0 + 0.5);
float vMatch = 1.0 - step(0.35, abs(vContinentId - uHoverContinent));
float vLiftMask = texture2D(uRegionMaskTex, vRegionUv).b;
float vShouldLift = step(0.5, uHoverContinent) * vMatch * uHoverStrength * vLiftMask;
transformed += vLocalDir * (0.026 * vShouldLift);
`
      );

      shader.fragmentShader =
        `
uniform sampler2D uRegionIdTex;
uniform sampler2D uRegionMaskTex;
uniform float uHoverContinent;
uniform float uHoverStrength;
uniform vec3 uSpotDir;
uniform float uSpotStrength;
uniform float uTime;
varying vec2 vRegionUv;
varying vec3 vLocalDir;
` + shader.fragmentShader;

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
#include <color_fragment>
float hlContinentId = floor(texture2D(uRegionIdTex, vRegionUv).r * 6.0 + 0.5);
vec4 hlMask = texture2D(uRegionMaskTex, vRegionUv);
float hlEdgeGlow = hlMask.r;
float hlLandFill = hlMask.g;
float hlHasHover = step(0.5, uHoverContinent) * uHoverStrength;
float hlIsTarget = (1.0 - step(0.35, abs(hlContinentId - uHoverContinent))) * hlHasHover;
float hlPulse = 0.88 + 0.12 * sin(uTime * 3.8);

// Dim non-hovered oceans and other continents so the hovered continent pops boldly
float hlDim = mix(1.0, 0.68, hlHasHover * (1.0 - hlIsTarget * 0.94));
diffuseColor.rgb *= hlDim;

// Sunlit golden lift on hovered continent clay
vec3 hlLandColor = diffuseColor.rgb * vec3(1.16, 1.10, 0.92) + vec3(0.11, 0.075, 0.015) * hlLandFill;
diffuseColor.rgb = mix(diffuseColor.rgb, hlLandColor, clamp(hlIsTarget * hlLandFill * 0.9, 0.0, 0.92));

// Radiant shoreline outline tracing the hovered continent
vec3 hlRimColor = mix(vec3(1.0, 0.80, 0.18), vec3(1.0, 0.98, 0.82), hlEdgeGlow);
diffuseColor.rgb = mix(diffuseColor.rgb, hlRimColor, clamp(hlEdgeGlow * hlIsTarget * 0.96 * hlPulse, 0.0, 0.94));

// Geographic spotlight + animated radar ripple ring over hovered landmark / region point
float hlAngDist = acos(clamp(dot(normalize(vLocalDir), normalize(uSpotDir)), -1.0, 1.0));
float hlSpotCore = (1.0 - smoothstep(0.0, 0.175, hlAngDist)) * uSpotStrength;
float hlRipplePhase = fract(uTime * 0.72);
float hlRippleRadius = 0.055 + 0.095 * hlRipplePhase;
float hlRippleRing = exp(-pow((hlAngDist - hlRippleRadius) / 0.015, 2.0)) * (1.0 - hlRipplePhase) * uSpotStrength;
float hlOuterRing = exp(-pow((hlAngDist - 0.105) / 0.012, 2.0)) * uSpotStrength;

diffuseColor.rgb += vec3(0.26, 0.20, 0.06) * hlSpotCore;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.95, 0.56), clamp(hlOuterRing * 0.76 + hlRippleRing * 0.68, 0.0, 0.88));
`
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
#include <emissivemap_fragment>
totalEmissiveRadiance += hlRimColor * (hlEdgeGlow * hlIsTarget * 0.58 * hlPulse);
totalEmissiveRadiance += vec3(1.0, 0.88, 0.36) * (hlSpotCore * 0.26 + hlOuterRing * 0.55 + hlRippleRing * 0.45);
`
      );
    };

    const sphereGeoPick = sphereGeo;
    const globeMesh = new THREE.Mesh(sphereGeoPick, sphereMat);
    globeGroup.add(globeMesh);

    const atmosphereGeo = new THREE.SphereGeometry(1.024, 48, 36);
    const atmosphereMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.09,
      side: THREE.BackSide,
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    globeGroup.add(atmosphereMesh);

    // Interactive Clickable Landmark Hotspots & 3D Elevation Beacons
    const upVec = new THREE.Vector3(0, 1, 0);
    const sharedDotGeo = new THREE.CircleGeometry(0.017, 24);
    sharedDotGeo.rotateX(-Math.PI / 2);
    const sharedFocusGeo = new THREE.RingGeometry(0.034, 0.054, 36);
    sharedFocusGeo.rotateX(-Math.PI / 2);
    const sharedOuterGeo = new THREE.RingGeometry(0.066, 0.088, 36);
    sharedOuterGeo.rotateX(-Math.PI / 2);
    const sharedHaloGeo = new THREE.RingGeometry(0.022, 0.032, 28);
    sharedHaloGeo.rotateX(-Math.PI / 2);
    const sharedStemGeo = new THREE.CylinderGeometry(0.0045, 0.002, 0.044, 10);
    const sharedHeadGeo = new THREE.OctahedronGeometry(0.019, 0);
    const sharedHitGeo = new THREE.SphereGeometry(0.11, 12, 12);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });

    const runtimes: LandmarkRuntime[] = [];
    const hitMeshes: THREE.Object3D[] = [];

    for (const lm of WORLD_LANDMARKS) {
      const normal = latLonToUnitVector(
        THREE.MathUtils.degToRad(lm.latDeg),
        THREE.MathUtils.degToRad(lm.lonDeg)
      );
      const root = new THREE.Group();
      root.position.copy(normal).multiplyScalar(1.01);
      root.quaternion.setFromUnitVectors(upVec, normal);

      const dotMat = new THREE.MeshBasicMaterial({
        color: 0xfdcb40,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      });
      const dotMesh = new THREE.Mesh(sharedDotGeo, dotMat);
      dotMesh.position.y = 0.002;
      root.add(dotMesh);

      const focusMat = new THREE.MeshBasicMaterial({
        color: 0xfdcb40,
        transparent: true,
        opacity: 0.52,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const focusRing = new THREE.Mesh(sharedFocusGeo, focusMat);
      focusRing.position.y = 0.004;
      root.add(focusRing);

      const outerMat = new THREE.MeshBasicMaterial({
        color: 0xae0c36,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const outerRing = new THREE.Mesh(sharedOuterGeo, outerMat);
      outerRing.position.y = 0.006;
      root.add(outerRing);

      const beaconGroup = new THREE.Group();
      const stemMat = new THREE.MeshBasicMaterial({
        color: 0xae0c36,
        transparent: true,
        opacity: 0.88,
      });
      const pinStem = new THREE.Mesh(sharedStemGeo, stemMat);
      pinStem.position.y = 0.022;
      beaconGroup.add(pinStem);

      const headMat = new THREE.MeshBasicMaterial({
        color: 0xfdcb40,
        transparent: true,
        opacity: 0.96,
      });
      const pinHead = new THREE.Mesh(sharedHeadGeo, headMat);
      pinHead.position.y = 0.052;
      beaconGroup.add(pinHead);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const pinHaloRing = new THREE.Mesh(sharedHaloGeo, haloMat);
      pinHaloRing.position.y = 0.052;
      beaconGroup.add(pinHaloRing);

      root.add(beaconGroup);

      const hitMesh = new THREE.Mesh(sharedHitGeo, hitMat);
      hitMesh.position.y = 0.045;
      hitMesh.userData.landmarkId = lm.id;
      root.add(hitMesh);

      globeGroup.add(root);
      hitMeshes.push(hitMesh);

      runtimes.push({
        landmark: lm,
        continentNumericId: WORLD_CONTINENTS[lm.continentId].numericId,
        normal,
        root,
        dotMesh,
        focusRing,
        outerRing,
        beaconGroup,
        pinStem,
        pinHead,
        pinHaloRing,
        hitMesh,
        dotMat,
        focusMat,
        outerMat,
        stemMat,
        headMat,
        haloMat,
      });
    }

    let activeColorTex: THREE.CanvasTexture | null = null;
    let activeBumpTex: THREE.CanvasTexture | null = null;
    let activeRegionIdTex: THREE.DataTexture | null = null;
    let activeRegionMaskTex: THREE.DataTexture | null = null;
    let continentLookupGrid: Uint8Array | null = null;
    let regionMaskW = 512;
    let regionMaskH = 256;
    const cutoutTextures: THREE.CanvasTexture[] = [];
    const orbitSprites: OrbitSprite[] = [];
    let disposed = false;

    const loadImageSafe = (urls: string[]): Promise<HTMLImageElement> =>
      new Promise((resolve, reject) => {
        const tryNext = (idx: number) => {
          if (idx >= urls.length) {
            reject(new Error('Failed to load globe asset'));
            return;
          }
          const img = new Image();
          img.crossOrigin = 'anonymous';
          let settled = false;
          const timer = window.setTimeout(() => {
            if (!settled) {
              settled = true;
              tryNext(idx + 1);
            }
          }, 3500);
          img.onload = () => {
            if (settled) return;
            settled = true;
            window.clearTimeout(timer);
            // Probe canvas readability for external CORS URLs
            try {
              const probe = document.createElement('canvas');
              probe.width = 2;
              probe.height = 2;
              const pctx = probe.getContext('2d')!;
              pctx.drawImage(img, 0, 0, 2, 2);
              pctx.getImageData(0, 0, 1, 1);
              resolve(img);
            } catch {
              tryNext(idx + 1);
            }
          };
          img.onerror = () => {
            if (settled) return;
            settled = true;
            window.clearTimeout(timer);
            tryNext(idx + 1);
          };
          img.src = urls[idx];
        };
        tryNext(0);
      });

    Promise.all([
      loadImageSafe([GLOBE_FRONT_URL]),
      loadImageSafe([GLOBE_EAST_URL]),
      loadImageSafe([GLOBE_BACK_URL]),
      loadImageSafe([GLOBE_WEST_URL]),
      loadImageSafe([CUTOUT_SHEET_URL, EXACT_CLOUD_FALLBACK_URL, GLOBE_FRONT_URL]),
    ])
      .then(([frontImg, eastImg, backImg, westImg, cutoutImg]) => {
        if (disposed) return;

        const maxAniso = isSw ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
        const {
          colorCanvas,
          bumpCanvas,
          regionIdData,
          regionMaskData,
          continentLookup,
          maskW,
          maskH,
        } = bake4ViewGlobeMaps(frontImg, eastImg, backImg, westImg);

        continentLookupGrid = continentLookup;
        regionMaskW = maskW;
        regionMaskH = maskH;

        const colorTex = new THREE.CanvasTexture(colorCanvas);
        colorTex.colorSpace = THREE.SRGBColorSpace;
        colorTex.anisotropy = maxAniso;
        colorTex.wrapS = THREE.RepeatWrapping;
        colorTex.wrapT = THREE.ClampToEdgeWrapping;
        colorTex.needsUpdate = true;

        const bumpTex = new THREE.CanvasTexture(bumpCanvas);
        bumpTex.wrapS = THREE.RepeatWrapping;
        bumpTex.wrapT = THREE.ClampToEdgeWrapping;
        bumpTex.needsUpdate = true;

        const regionIdTex = new THREE.DataTexture(regionIdData, maskW, maskH, THREE.RGBAFormat);
        regionIdTex.minFilter = THREE.NearestFilter;
        regionIdTex.magFilter = THREE.NearestFilter;
        regionIdTex.wrapS = THREE.RepeatWrapping;
        regionIdTex.wrapT = THREE.ClampToEdgeWrapping;
        regionIdTex.flipY = false;
        regionIdTex.needsUpdate = true;

        const regionMaskTex = new THREE.DataTexture(regionMaskData, maskW, maskH, THREE.RGBAFormat);
        regionMaskTex.minFilter = THREE.LinearFilter;
        regionMaskTex.magFilter = THREE.LinearFilter;
        regionMaskTex.wrapS = THREE.RepeatWrapping;
        regionMaskTex.wrapT = THREE.ClampToEdgeWrapping;
        regionMaskTex.flipY = false;
        regionMaskTex.needsUpdate = true;

        activeColorTex?.dispose();
        activeBumpTex?.dispose();
        activeRegionIdTex?.dispose();
        activeRegionMaskTex?.dispose();
        activeColorTex = colorTex;
        activeBumpTex = bumpTex;
        activeRegionIdTex = regionIdTex;
        activeRegionMaskTex = regionMaskTex;

        shaderUniforms.uRegionIdTex.value = regionIdTex;
        shaderUniforms.uRegionMaskTex.value = regionMaskTex;

        sphereMat.map = colorTex;
        sphereMat.bumpMap = bumpTex;
        sphereMat.needsUpdate = true;

        // Extract crisp, distortion-free floating clouds, sun, boat & golden wave from the high-res sheet
        const cutoutDefs: CutoutSpec[] = [
          { id: 'sunCloud', x1: 202, y1: 126, x2: 289, y2: 180 },
          { id: 'twinCloud', x1: 933, y1: 89, x2: 1028, y2: 151 },
          { id: 'leftCloud', x1: 96, y1: 690, x2: 208, y2: 745, excludeGlobeBlue: true },
          { id: 'leftWave', x1: 52, y1: 792, x2: 198, y2: 838 },
          { id: 'rightBoat', x1: 1128, y1: 530, x2: 1226, y2: 598 },
          { id: 'wispLeft', x1: 182, y1: 268, x2: 229, y2: 294 },
          { id: 'wispRight', x1: 997, y1: 253, x2: 1056, y2: 289 },
        ];

        const extracted: Record<
          string,
          { texture: THREE.CanvasTexture; aspect: number; worldScaleBase: number }
        > = {};
        for (const def of cutoutDefs) {
          const item = extractCutoutTexture(cutoutImg, def, maxAniso);
          extracted[def.id] = item;
          cutoutTextures.push(item.texture);
        }

        // Orbit exact PNG sprite cutouts inside globeGroup around full 360° Earth
        const placements: Array<{
          key: string;
          latDeg: number;
          lonDeg: number;
          alt: number;
          bobAmp: number;
          phase: number;
          scaleMul: number;
        }> = [
          // Front / Americas / Europe / Atlantic sky
          { key: 'sunCloud', latDeg: 47, lonDeg: -38, alt: 1.24, bobAmp: 0.014, phase: 0.2, scaleMul: 1.45 },
          { key: 'twinCloud', latDeg: 49, lonDeg: 40, alt: 1.24, bobAmp: 0.015, phase: 1.4, scaleMul: 1.4 },
          { key: 'leftCloud', latDeg: -10, lonDeg: -82, alt: 1.16, bobAmp: 0.012, phase: 2.3, scaleMul: 1.35 },
          { key: 'leftWave', latDeg: -22, lonDeg: -84, alt: 1.17, bobAmp: 0.008, phase: 1.1, scaleMul: 1.3 },
          { key: 'rightBoat', latDeg: 8, lonDeg: 84, alt: 1.16, bobAmp: 0.01, phase: 0.9, scaleMul: 1.35 },
          { key: 'wispLeft', latDeg: 26, lonDeg: -68, alt: 1.2, bobAmp: 0.01, phase: 3.1, scaleMul: 1.25 },
          { key: 'wispRight', latDeg: 32, lonDeg: 64, alt: 1.2, bobAmp: 0.01, phase: 4.0, scaleMul: 1.2 },

          // East / Asia / Pacific / Back skies so orbiting clouds & boats frame Earth from every angle
          { key: 'twinCloud', latDeg: 44, lonDeg: 138, alt: 1.24, bobAmp: 0.014, phase: 2.8, scaleMul: 1.35 },
          { key: 'sunCloud', latDeg: 46, lonDeg: -136, alt: 1.24, bobAmp: 0.014, phase: 5.1, scaleMul: 1.4 },
          { key: 'leftCloud', latDeg: -12, lonDeg: 172, alt: 1.18, bobAmp: 0.012, phase: 3.7, scaleMul: 1.3 },
          { key: 'rightBoat', latDeg: 10, lonDeg: -118, alt: 1.16, bobAmp: 0.01, phase: 4.6, scaleMul: 1.28 },
          { key: 'leftWave', latDeg: -24, lonDeg: 152, alt: 1.17, bobAmp: 0.008, phase: 5.5, scaleMul: 1.25 },
        ];

        for (const p of placements) {
          const asset = extracted[p.key];
          if (!asset) continue;
          const mat = new THREE.SpriteMaterial({
            map: asset.texture,
            transparent: true,
            alphaTest: 0.04,
            depthTest: true,
            depthWrite: false,
          });
          const sprite = new THREE.Sprite(mat);
          const h = asset.worldScaleBase * p.scaleMul;
          sprite.scale.set(h * asset.aspect, h, 1);

          const normal = latLonToUnitVector(
            THREE.MathUtils.degToRad(p.latDeg),
            THREE.MathUtils.degToRad(p.lonDeg)
          );
          sprite.position.copy(normal).multiplyScalar(p.alt);
          globeGroup.add(sprite);

          orbitSprites.push({
            sprite,
            normal,
            baseAlt: p.alt,
            phase: p.phase,
            bobAmp: p.bobAmp,
          });
        }

        setAssetReady(true);
      })
      .catch(() => {
        setAssetReady(true);
      });

    // Rotational physics: angular velocity, inertia damping & smooth shortest-arc landmark focus
    let currentYaw = 0.08;
    let targetYaw = 0.08;
    let currentPitch = 0.06;
    let targetPitch = 0.06;
    let yawVelocity = 0;
    let pitchVelocity = 0;
    let isDragging = false;
    let autoSpinActive = !prefersReduced;
    let resumeSpinTimer: number | null = null;
    let pointerDownPos = { x: 0, y: 0 };
    let lastPointerPos = { x: 0, y: 0 };

    const focusLandmark = (id: string) => {
      const rt = runtimes.find((r) => r.landmark.id === id);
      if (!rt) return;
      const n = rt.normal;
      const desiredYaw = -Math.atan2(n.x, n.z);
      const deltaAngle = Math.atan2(
        Math.sin(desiredYaw - currentYaw),
        Math.cos(desiredYaw - currentYaw)
      );
      targetYaw = currentYaw + deltaAngle;
      targetPitch = THREE.MathUtils.clamp(
        Math.asin(THREE.MathUtils.clamp(n.y, -0.82, 0.82)) * 0.65,
        -0.55,
        0.58
      );
      yawVelocity = 0;
      pitchVelocity = 0;
      autoSpinActive = false;
      if (resumeSpinTimer) {
        window.clearTimeout(resumeSpinTimer);
        resumeSpinTimer = null;
      }
    };

    const resetSpin = () => {
      onSelectRef.current(null);
      autoSpinActive = !prefersReduced;
      targetPitch = 0.06;
    };

    controlsApiRef.current = { focusLandmark, resetSpin };

    const raycaster = new THREE.Raycaster();
    const ndcPointer = new THREE.Vector2();
    const scratchWorldPos = new THREE.Vector3();
    const scratchNormWorld = new THREE.Vector3();
    const scratchHitLocal = new THREE.Vector3();
    const hoverContinentCenterLocal = new THREE.Vector3(0, 0, 1);
    const pointerLocalNormal = new THREE.Vector3(0, 0, 1);
    const scratchGold = new THREE.Color(0xfdcb40);
    const scratchBurgundy = new THREE.Color(0xae0c36);
    const scratchWhite = new THREE.Color(0xffffff);
    const scratchOrange = new THREE.Color(0xfd4401);

    let smoothedHoverContinentStrength = 0;
    let smoothedSpotStrength = 0;
    let activeShaderContinentNum = 0;
    let isPointerHoveringLand = false;

    const lookupContinentAtUv = (uv: THREE.Vector2): WorldContinent | null => {
      if (!continentLookupGrid) return null;
      const mx = Math.floor(THREE.MathUtils.clamp(uv.x, 0, 0.9999) * regionMaskW);
      const my = Math.floor(THREE.MathUtils.clamp(1 - uv.y, 0, 0.9999) * regionMaskH);

      const direct = continentLookupGrid[my * regionMaskW + mx];
      if (direct > 0) return CONTINENT_BY_NUMERIC_ID[direct] ?? null;

      // Gentle 2-cell coastal tolerance so hovering along thin coastlines snaps effortlessly
      for (let ky = -2; ky <= 2; ky++) {
        const ny = THREE.MathUtils.clamp(my + ky, 0, regionMaskH - 1);
        for (let kx = -2; kx <= 2; kx++) {
          const nx = (mx + kx + regionMaskW) % regionMaskW;
          const nid = continentLookupGrid[ny * regionMaskW + nx];
          if (nid > 0) return CONTINENT_BY_NUMERIC_ID[nid] ?? null;
        }
      }
      return null;
    };

    const pickRegionAtEvent = (
      clientX: number,
      clientY: number
    ): {
      landmark: WorldLandmark | null;
      continent: WorldContinent | null;
      localDir: THREE.Vector3 | null;
    } => {
      const rect = renderer.domElement.getBoundingClientRect();
      ndcPointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      ndcPointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndcPointer, camera);

      // 1) Direct hit on any landmark beacon
      const lmHits = raycaster.intersectObjects(hitMeshes, false);
      for (const hit of lmHits) {
        const lmId = hit.object.userData.landmarkId as string | undefined;
        const rt = runtimes.find((r) => r.landmark.id === lmId);
        if (!rt) continue;
        rt.root.getWorldPosition(scratchNormWorld);
        if (scratchNormWorld.z > -0.08) {
          return {
            landmark: rt.landmark,
            continent: WORLD_CONTINENTS[rt.landmark.continentId],
            localDir: rt.normal,
          };
        }
      }

      // 2) Hit on globe sphere surface -> detect exact continent + nearby landmark
      const sphereHits = raycaster.intersectObject(globeMesh, false);
      if (sphereHits.length > 0) {
        const hit = sphereHits[0];
        scratchHitLocal.copy(hit.point);
        globeMesh.worldToLocal(scratchHitLocal).normalize();

        const continent = hit.uv ? lookupContinentAtUv(hit.uv) : null;
        if (continent) {
          // Check if cursor sits near a landmark on this continent (~10.2° cone)
          let closestLm: WorldLandmark | null = null;
          let bestDot = 0.984; // cos(~10.2 deg)
          for (const rt of runtimes) {
            if (rt.landmark.continentId !== continent.id) continue;
            const d = rt.normal.dot(scratchHitLocal);
            if (d > bestDot) {
              bestDot = d;
              closestLm = rt.landmark;
            }
          }
          return {
            landmark: closestLm,
            continent,
            localDir: scratchHitLocal,
          };
        }
      }

      return { landmark: null, continent: null, localDir: null };
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      autoSpinActive = false;
      yawVelocity = 0;
      pitchVelocity = 0;
      if (resumeSpinTimer) {
        window.clearTimeout(resumeSpinTimer);
        resumeSpinTimer = null;
      }
      pointerDownPos = { x: e.clientX, y: e.clientY };
      lastPointerPos = { x: e.clientX, y: e.clientY };
      renderer.domElement.setPointerCapture(e.pointerId);
      renderer.domElement.style.cursor = 'grabbing';
    };

    let lastHoverEval = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastPointerPos.x;
        const dy = e.clientY - lastPointerPos.y;
        lastPointerPos = { x: e.clientX, y: e.clientY };

        const rotDeltaY = dx * 0.0075;
        const rotDeltaX = dy * 0.0052;
        targetYaw += rotDeltaY;
        currentYaw += rotDeltaY;
        targetPitch = THREE.MathUtils.clamp(targetPitch + rotDeltaX, -0.78, 0.78);
        currentPitch = targetPitch;
        yawVelocity = rotDeltaY;
        pitchVelocity = rotDeltaX;
        return;
      }

      const now = performance.now();
      if (now - lastHoverEval < 16) return;
      lastHoverEval = now;

      const { landmark: hitLm, continent: hitContinent, localDir } = pickRegionAtEvent(
        e.clientX,
        e.clientY
      );

      if (localDir) {
        pointerLocalNormal.copy(localDir).normalize();
      }
      if (hitContinent) {
        hoverContinentCenterLocal.copy(
          latLonToUnitVector(
            THREE.MathUtils.degToRad(hitContinent.centerLatDeg),
            THREE.MathUtils.degToRad(hitContinent.centerLonDeg)
          )
        );
      }

      const nextLmId = hitLm ? hitLm.id : null;
      if (hoveredIdRef.current !== nextLmId) {
        hoveredIdRef.current = nextLmId;
        setHoveredLandmark(hitLm);
      }

      const prevContId = hoveredContinentRef.current?.id ?? null;
      const nextContId = hitContinent?.id ?? null;
      if (prevContId !== nextContId) {
        hoveredContinentRef.current = hitContinent;
        setHoveredContinent(hitContinent);
      }

      const hoveringAny = Boolean(hitLm || hitContinent);
      if (hoveringAny !== isPointerHoveringLand) {
        isPointerHoveringLand = hoveringAny;
        if (hoveringAny) {
          autoSpinActive = false;
          if (resumeSpinTimer) {
            window.clearTimeout(resumeSpinTimer);
            resumeSpinTimer = null;
          }
        } else if (!selectedIdRef.current && !prefersReduced) {
          if (resumeSpinTimer) window.clearTimeout(resumeSpinTimer);
          resumeSpinTimer = window.setTimeout(() => {
            if (!isPointerHoveringLand && !isDragging && !selectedIdRef.current) {
              autoSpinActive = true;
            }
          }, 900);
        }
      }

      renderer.domElement.style.cursor = hoveringAny ? 'pointer' : 'grab';
    };

    const onPointerLeave = () => {
      isPointerHoveringLand = false;
      if (hoveredIdRef.current !== null) {
        hoveredIdRef.current = null;
        setHoveredLandmark(null);
      }
      if (hoveredContinentRef.current !== null) {
        hoveredContinentRef.current = null;
        setHoveredContinent(null);
      }
      if (!selectedIdRef.current && !prefersReduced && !isDragging) {
        if (resumeSpinTimer) window.clearTimeout(resumeSpinTimer);
        resumeSpinTimer = window.setTimeout(() => {
          if (!isPointerHoveringLand && !isDragging && !selectedIdRef.current) {
            autoSpinActive = true;
          }
        }, 900);
      }
      renderer.domElement.style.cursor = 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if capture was released already
      }

      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved < 7) {
        const { landmark: hitLm, continent: hitContinent } = pickRegionAtEvent(e.clientX, e.clientY);
        if (hitLm) {
          onSelectRef.current(hitLm);
          focusLandmark(hitLm.id);
        } else if (hitContinent) {
          // Clicking anywhere on a highlighted continent focuses the nearest landmark on that continent
          const contLms = runtimes.filter((r) => r.landmark.continentId === hitContinent.id);
          let bestRt = contLms[0];
          let bestDot = -2;
          for (const rt of contLms) {
            const d = rt.normal.dot(pointerLocalNormal);
            if (d > bestDot) {
              bestDot = d;
              bestRt = rt;
            }
          }
          if (bestRt) {
            onSelectRef.current(bestRt.landmark);
            focusLandmark(bestRt.landmark.id);
          }
        } else if (selectedIdRef.current) {
          onSelectRef.current(null);
          autoSpinActive = !prefersReduced;
        } else {
          autoSpinActive = !prefersReduced;
        }
      } else if (!selectedIdRef.current && !prefersReduced && !isPointerHoveringLand) {
        resumeSpinTimer = window.setTimeout(() => {
          if (!isPointerHoveringLand && !isDragging && !selectedIdRef.current) {
            autoSpinActive = true;
          }
        }, 1400);
      }

      renderer.domElement.style.cursor =
        hoveredIdRef.current || hoveredContinentRef.current ? 'pointer' : 'grab';
    };

    const canvas = renderer.domElement;
    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!container || disposed) return;
      const nextW = Math.max(280, container.clientWidth);
      const nextH = Math.max(280, container.clientHeight);
      updateCameraDistance(nextW, nextH);
      renderer.setSize(nextW, nextH);
    });
    resizeObserver.observe(container);

    let inViewport = true;
    const io = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let rafId = 0;
    let prevTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (disposed || !inViewport) {
        prevTime = now;
        return;
      }

      const delta = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;
      elapsed += delta;

      if (!isDragging) {
        if (autoSpinActive && !selectedIdRef.current) {
          targetYaw += delta * 0.24;
        } else {
          if (Math.abs(yawVelocity) > 0.0001) {
            targetYaw += yawVelocity;
            yawVelocity *= Math.exp(-4.5 * delta);
          }
          if (Math.abs(pitchVelocity) > 0.0001) {
            targetPitch = THREE.MathUtils.clamp(targetPitch + pitchVelocity, -0.78, 0.78);
            pitchVelocity *= Math.exp(-5.0 * delta);
          }
        }
      }

      currentYaw = THREE.MathUtils.damp(currentYaw, targetYaw, 6.8, delta);
      currentPitch = THREE.MathUtils.damp(currentPitch, targetPitch, 6.8, delta);

      globeGroup.rotation.y = currentYaw;
      globeGroup.rotation.x = currentPitch;

      // Gentle radial hover breath on the PNG clouds, sun, boats & waves orbiting inside globeGroup
      for (const os of orbitSprites) {
        const alt = os.baseAlt + Math.sin(elapsed * 1.4 + os.phase) * os.bobAmp;
        os.sprite.position.copy(os.normal).multiplyScalar(alt);
      }

      const activeId = selectedIdRef.current;
      const hoverLmId = hoveredIdRef.current;
      const hoverCont = hoveredContinentRef.current;
      const selectedRt = activeId ? runtimes.find((r) => r.landmark.id === activeId) ?? null : null;
      const hoveredRt = hoverLmId ? runtimes.find((r) => r.landmark.id === hoverLmId) ?? null : null;

      // Live hover continent takes priority so exploring across the map highlights immediately;
      // falls back smoothly to the selected landmark's continent when pointer rests on ocean/off-globe.
      const effectiveContinentNum = hoverCont
        ? hoverCont.numericId
        : selectedRt
          ? selectedRt.continentNumericId
          : 0;

      if (effectiveContinentNum > 0) {
        activeShaderContinentNum = effectiveContinentNum;
      }

      smoothedHoverContinentStrength = THREE.MathUtils.damp(
        smoothedHoverContinentStrength,
        effectiveContinentNum > 0 ? 1.0 : 0.0,
        11,
        delta
      );

      const spotTargetRt = hoveredRt ?? (!hoverCont ? selectedRt : null);
      const wantSpot = spotTargetRt ? 1.0 : hoverCont ? 0.55 : 0.0;
      smoothedSpotStrength = THREE.MathUtils.damp(smoothedSpotStrength, wantSpot, 11, delta);

      if (spotTargetRt) {
        shaderUniforms.uSpotDir.value.copy(spotTargetRt.normal);
      } else if (hoverCont) {
        shaderUniforms.uSpotDir.value.copy(pointerLocalNormal);
      }

      shaderUniforms.uHoverContinent.value = activeShaderContinentNum;
      shaderUniforms.uHoverStrength.value = smoothedHoverContinentStrength;
      shaderUniforms.uSpotStrength.value = smoothedSpotStrength;
      shaderUniforms.uTime.value = elapsed;

      let pillTargetRt: LandmarkRuntime | null = null;

      for (const rt of runtimes) {
        const isSelected = activeId === rt.landmark.id;
        const isHoveredLm = hoverLmId === rt.landmark.id;
        const isContinentHighlighted =
          effectiveContinentNum > 0 && rt.continentNumericId === effectiveContinentNum;
        const elevateSurface = isContinentHighlighted ? 1.0 + 0.025 * smoothedHoverContinentStrength : 1.0;

        rt.root.position.copy(rt.normal).multiplyScalar(elevateSurface * 1.01);

        const targetScale = isHoveredLm
          ? 1.72
          : isSelected
            ? 1.62
            : isContinentHighlighted
              ? 1.24
              : 0.92;

        rt.root.scale.x = THREE.MathUtils.damp(rt.root.scale.x, targetScale, 11, delta);
        rt.root.scale.y = rt.root.scale.x;
        rt.root.scale.z = rt.root.scale.x;

        rt.beaconGroup.rotation.y = elapsed * (isHoveredLm || isSelected ? 2.2 : 0.9);
        const targetLiftY = isHoveredLm || isSelected ? 0.068 : isContinentHighlighted ? 0.056 : 0.044;
        rt.pinHead.position.y = THREE.MathUtils.damp(rt.pinHead.position.y, targetLiftY, 10, delta);
        rt.pinHaloRing.position.y = rt.pinHead.position.y;
        const ringPulse = 1 + 0.18 * Math.sin(elapsed * 4.5);
        rt.pinHaloRing.scale.setScalar(isHoveredLm || isSelected ? ringPulse : 0.85);

        rt.dotMat.opacity = THREE.MathUtils.damp(
          rt.dotMat.opacity,
          isHoveredLm || isSelected ? 1 : isContinentHighlighted ? 0.95 : 0.72,
          10,
          delta
        );
        rt.dotMat.color.lerp(
          isHoveredLm || isSelected ? scratchWhite : scratchGold,
          Math.min(1, delta * 12)
        );

        rt.focusMat.opacity = THREE.MathUtils.damp(
          rt.focusMat.opacity,
          isHoveredLm || isSelected ? 1 : isContinentHighlighted ? 0.9 : 0.44,
          10,
          delta
        );
        rt.focusMat.color.lerp(scratchGold, Math.min(1, delta * 12));

        rt.outerMat.opacity = THREE.MathUtils.damp(
          rt.outerMat.opacity,
          isHoveredLm ? 0.96 : isSelected ? 0.92 : isContinentHighlighted ? 0.65 : 0,
          10,
          delta
        );
        rt.outerMat.color.lerp(scratchBurgundy, Math.min(1, delta * 12));

        rt.stemMat.color.lerp(
          isHoveredLm || isSelected ? scratchWhite : scratchBurgundy,
          Math.min(1, delta * 12)
        );
        rt.headMat.color.lerp(
          isHoveredLm ? scratchOrange : isSelected ? scratchWhite : scratchGold,
          Math.min(1, delta * 12)
        );
        rt.haloMat.opacity = THREE.MathUtils.damp(
          rt.haloMat.opacity,
          isHoveredLm || isSelected ? 0.95 : isContinentHighlighted ? 0.7 : 0.25,
          10,
          delta
        );

        if (isHoveredLm) {
          pillTargetRt = rt;
        } else if (!hoverLmId && !hoverCont && isSelected) {
          pillTargetRt = rt;
        }
      }

      if (pillTargetRt || hoverCont) {
        if (pillTargetRt) {
          pillTargetRt.root.getWorldPosition(scratchWorldPos);
        } else {
          scratchWorldPos.copy(pointerLocalNormal).multiplyScalar(1.035);
          globeGroup.localToWorld(scratchWorldPos);
        }
        highlightPoint.position.copy(scratchWorldPos).multiplyScalar(1.26);
        highlightPoint.intensity = THREE.MathUtils.damp(
          highlightPoint.intensity,
          pillTargetRt ? 1.5 : 1.05,
          9,
          delta
        );
      } else {
        highlightPoint.intensity = THREE.MathUtils.damp(highlightPoint.intensity, 0, 9, delta);
      }

      renderer.render(scene, camera);

      const pillEl = pillRef.current;
      if (pillEl) {
        if (pillTargetRt || hoverCont) {
          if (pillTargetRt) {
            pillTargetRt.root.getWorldPosition(scratchWorldPos);
          } else {
            scratchWorldPos.copy(pointerLocalNormal).multiplyScalar(1.035);
            globeGroup.localToWorld(scratchWorldPos);
          }
          const facingCamera = scratchWorldPos.z > -0.14;
          scratchWorldPos.project(camera);
          const cw = container.clientWidth;
          const ch = container.clientHeight;
          const sx = THREE.MathUtils.clamp(((scratchWorldPos.x + 1) / 2) * cw, 118, cw - 118);
          const sy = THREE.MathUtils.clamp(((-scratchWorldPos.y + 1) / 2) * ch - 42, 52, ch - 44);
          pillEl.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -100%) rotate(-3.5deg)`;
          pillEl.style.opacity = facingCamera ? '1' : '0';
        } else {
          pillEl.style.opacity = '0';
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (resumeSpinTimer) window.clearTimeout(resumeSpinTimer);
      io.disconnect();
      resizeObserver.disconnect();

      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);

      sphereGeo.dispose();
      sphereMat.dispose();
      atmosphereGeo.dispose();
      atmosphereMat.dispose();
      fallbackTex.dispose();
      activeColorTex?.dispose();
      activeBumpTex?.dispose();
      activeRegionIdTex?.dispose();
      activeRegionMaskTex?.dispose();
      for (const ct of cutoutTextures) ct.dispose();
      for (const os of orbitSprites) os.sprite.material.dispose();

      sharedDotGeo.dispose();
      sharedFocusGeo.dispose();
      sharedOuterGeo.dispose();
      sharedHaloGeo.dispose();
      sharedStemGeo.dispose();
      sharedHeadGeo.dispose();
      sharedHitGeo.dispose();
      hitMat.dispose();
      for (const rt of runtimes) {
        rt.dotMat.dispose();
        rt.focusMat.dispose();
        rt.outerMat.dispose();
        rt.stemMat.dispose();
        rt.headMat.dispose();
        rt.haloMat.dispose();
      }

      envRT.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const selectedLandmark = WORLD_LANDMARKS.find((l) => l.id === selectedId) || null;
  const activeLandmark = hoveredLandmark || (!hoveredContinent ? selectedLandmark : null);
  const activeContinent = hoveredContinent || (activeLandmark ? WORLD_CONTINENTS[activeLandmark.continentId] : null);
  const continentHubCount = activeContinent
    ? WORLD_LANDMARKS.filter((l) => l.continentId === activeContinent.id).length
    : 0;

  return (
    <div className="relative w-full h-full select-none">
      <div
        ref={mountRef}
        role="img"
        aria-label="Interactive rotating 3D world map with hoverable continents and clickable landmarks"
        style={{ opacity: assetReady ? 1 : 0 }}
        className="w-full h-full transition-opacity duration-300"
      />

      {/* Tilted Burgundy & Gold Highlighter Pill over hovered/selected landmark or continent */}
      <div
        ref={pillRef}
        style={{ opacity: 0, left: 0, top: 0 }}
        className="pointer-events-none absolute z-30 transition-opacity duration-150 will-change-transform"
      >
        {(activeLandmark || activeContinent) && (
          <div className="inline-flex flex-col items-center">
            <div className="px-4 py-2 rounded-full bg-[#AE0C36] border-2 border-[#fdcb40] shadow-[0_14px_30px_rgba(0,0,0,0.36)] flex items-center gap-2.5 whitespace-nowrap">
              <span className="w-2.5 h-2.5 rounded-full bg-[#fdcb40] shrink-0" />
              <div className="flex flex-col leading-tight">
                {activeLandmark ? (
                  <>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#fdcb40]">
                      {WORLD_CONTINENTS[activeLandmark.continentId].name}
                    </span>
                    <span className="text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                      {activeLandmark.name}
                    </span>
                  </>
                ) : (
                  activeContinent && (
                    <>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#fdcb40]">
                        {continentHubCount} Global {continentHubCount === 1 ? 'Hub' : 'Hubs'}
                      </span>
                      <span className="text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                        {activeContinent.name}
                      </span>
                    </>
                  )
                )}
              </div>
            </div>
            <div className="w-2.5 h-2.5 bg-[#AE0C36] border-r-2 border-b-2 border-[#fdcb40] rotate-45 -mt-1.5" />
          </div>
        )}
      </div>

      {/* Spin reset pill when user locked onto a landmark */}
      {selectedId && (
        <button
          type="button"
          onClick={() => controlsApiRef.current?.resetSpin()}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#111111] text-xs font-bold shadow-lg hover:bg-[#fdcb40] transition-colors cursor-pointer"
        >
          <RotateCw className="w-3.5 h-3.5 text-[#2668fd]" />
          <span>Spin the globe</span>
        </button>
      )}
    </div>
  );
};
