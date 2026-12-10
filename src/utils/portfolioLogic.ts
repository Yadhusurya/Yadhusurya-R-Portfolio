import type {
  CertificationCategory,
  CertificationItem,
  ProjectCategory,
  ProjectItem,
} from '../data/resumeData';

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export type SparkTone = 'crimson' | 'yellow' | 'white';

export interface WarpParticle {
  x: number;
  y: number;
  z: number;
  prevZ: number;
  radius: number;
  brightness: number;
  isBokeh: boolean;
  tone?: SparkTone;
}

export function assignParticleTone(index: number, isBokeh: boolean): SparkTone {
  if (isBokeh) {
    return index % 3 === 0 ? 'yellow' : 'crimson';
  }
  const bucket = index % 10;
  if (bucket === 1 || bucket === 4 || bucket === 7) {
    return 'yellow';
  }
  if (bucket === 9) {
    return 'white';
  }
  return 'crimson';
}

export function filterProjects(
  projects: readonly ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function filterCertifications(
  certifications: readonly CertificationItem[],
  category: CertificationCategory,
  showAll: boolean,
  previewLimit = 6
): { items: CertificationItem[]; totalMatching: number; hasMore: boolean } {
  const matching =
    category === 'all'
      ? [...certifications]
      : certifications.filter((cert) => cert.category === category);

  const items = showAll ? matching : matching.slice(0, previewLimit);
  return {
    items,
    totalMatching: matching.length,
    hasMore: matching.length > items.length,
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues
): { isValid: boolean; errors: ContactValidationErrors } {
  const errors: ContactValidationErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function stepWarpParticle(
  particle: WarpParticle,
  speed: number,
  maxDepth: number,
  spreadX: number,
  spreadY: number,
  randomFn: () => number = Math.random
): WarpParticle {
  const nextPrevZ = particle.z;
  const nextZ = particle.z - speed;

  if (nextZ <= 8) {
    const resetZ = maxDepth * (0.78 + randomFn() * 0.22);
    return {
      ...particle,
      x: (randomFn() - 0.5) * spreadX,
      y: (randomFn() - 0.5) * spreadY,
      z: resetZ,
      prevZ: resetZ,
    };
  }

  return {
    ...particle,
    prevZ: nextPrevZ,
    z: nextZ,
  };
}

export function projectParticle(
  particle: WarpParticle,
  width: number,
  height: number,
  focalLength: number,
  offsetX = 0,
  offsetY = 0
): { screenX: number; screenY: number; scale: number } {
  const safeZ = Math.max(particle.z, 1);
  const scale = focalLength / safeZ;
  const screenX = width / 2 + offsetX + particle.x * scale;
  const screenY = height / 2 + offsetY + particle.y * scale;
  return { screenX, screenY, scale };
}

export interface CylinderGridLayout {
  cols: number;
  cardWidth: number;
  cardHeight: number;
  gapX: number;
  gapY: number;
  radius: number;
}

export interface CylinderCardTransform {
  x: number;
  y: number;
  z: number;
  rotateY: number;
  scale: number;
  opacity: number;
  zIndex: number;
  unfoldProgress: number;
}

export function normalizeAngleDeg(deg: number): number {
  let wrapped = ((deg + 180) % 360 + 360) % 360 - 180;
  if (Object.is(wrapped, -0)) wrapped = 0;
  return wrapped;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function lerp(a: number, b: number, t: number): number {
  if (t <= 0) return a;
  if (t >= 1) return b;
  return a + (b - a) * t;
}

export function computeScrollTrackProgress(
  rectTop: number,
  trackHeight: number,
  viewportHeight: number
): number {
  const scrollable = trackHeight - viewportHeight;
  if (scrollable <= 0) return 0;
  return clamp01(-rectTop / scrollable);
}

export function computeFitCardHeight(
  desiredHeight: number,
  stickyHeight: number,
  headerHeight: number,
  rows: number,
  gapY: number,
  minHeight = 168,
  chromeReserve = 52
): number {
  if (stickyHeight <= 0 || rows <= 0) return desiredHeight;
  const availableForStage = stickyHeight - headerHeight - chromeReserve;
  const maxCardHeight = Math.floor(
    (availableForStage - gapY * (rows - 1) - 16) / rows
  );
  return Math.max(minHeight, Math.min(desiredHeight, maxCardHeight));
}

/**
 * Computes a card's 3D transform as the user scrolls through the Technical Skills track:
 * - progress [0.00 .. 0.54]: cards orbit smoothly along a horizontal 3D cylinder
 * - progress [0.54 .. 0.90]: cards peel off the cylinder in staggered order into a flat 3x2 grid
 * - progress [0.90 .. 1.00]: cards rest flat in the grid before scrolling to My Arsenal
 */
export function computeCylinderToGridTransform(
  index: number,
  total: number,
  progress: number,
  layout: CylinderGridLayout
): CylinderCardTransform {
  const p = clamp01(progress);
  const safeTotal = Math.max(1, total);
  const safeCols = Math.max(1, layout.cols);

  // Phase 1: Cylindrical rotation around the vertical Y axis
  const orbitPhase = clamp01(p / 0.56);
  const spinDeg = orbitPhase * 265;
  const baseAngleDeg = (index / safeTotal) * 360 - 32;
  const cylAngleDeg = normalizeAngleDeg(baseAngleDeg - spinDeg);
  const rad = (cylAngleDeg * Math.PI) / 180;

  const xCyl = Math.sin(rad) * layout.radius;
  const zCyl = Math.cos(rad) * layout.radius - layout.radius;
  const yCyl = Math.sin(rad) * 12;
  const frontFacing = Math.max(0, Math.cos(rad)); // 1 = dead center front, 0 = 90deg edge & rear
  const depthFactor = (Math.cos(rad) + 1) / 2; // 1 = frontmost, 0 = rearmost
  const scaleCyl = 0.84 + 0.16 * depthFactor;
  // Fade cards smoothly to 0 before reaching edge-on 90deg so rear cards never bleed behind front cards
  const opacityCyl = Math.pow(frontFacing, 0.72);

  // Phase 2: Tight, cohesive staggered unfold from cylinder into flat grid coordinates
  const staggerStart = 0.54 + (index / Math.max(1, safeTotal - 1)) * 0.08;
  const unfoldDuration = 0.24;
  const rawT = clamp01((p - staggerStart) / unfoldDuration);
  const t = 1 - Math.pow(1 - rawT, 3); // easeOutCubic

  const col = index % safeCols;
  const row = Math.floor(index / safeCols);
  const rows = Math.ceil(safeTotal / safeCols);
  const itemsInRow = Math.min(safeCols, safeTotal - row * safeCols);

  const xGrid = (col - (itemsInRow - 1) / 2) * (layout.cardWidth + layout.gapX);
  const yGrid = (row - (rows - 1) / 2) * (layout.cardHeight + layout.gapY);

  const x = lerp(xCyl, xGrid, t);
  const y = lerp(yCyl, yGrid, t);
  const z = lerp(zCyl, 0, t);
  const rotateY = lerp(cylAngleDeg, 0, t);
  const scale = lerp(scaleCyl, 1, t);
  const opacity = lerp(opacityCyl, 1, t);
  // Strict painter's-order depth sorting so closer cards always composite cleanly above farther cards
  const zIndex = Math.max(10, Math.round(2000 + z) + index);

  return {
    x,
    y,
    z,
    rotateY,
    scale,
    opacity,
    zIndex,
    unfoldProgress: t,
  };
}

export type IntroPhase =
  | 'drop'
  | 'exclamation'
  | 'unfold'
  | 'morph'
  | 'dropTitle'
  | 'starfield'
  | 'portrait'
  | 'exit';

export const INTRO_TOTAL_DURATION_MS = 7100;

export interface IntroTimelineState {
  phase: IntroPhase;
  elapsedMs: number;
  overallProgress: number;
  /** Vertical position of the falling dot in vh offset from center (-45 = top edge, 0 = center) */
  dotYVh: number;
  dotScale: number;
  dotOpacity: number;
  /** 0..1 extrusion of the vertical metallic exclamation bar above the dot */
  stemProgress: number;
  /** 0..1 progress of the tilted `!` sweeping rightward and unfolding YADHUSURYA */
  unfoldProgress: number;
  /** 0..1 left-to-right character morph from YADHUSURYA into PORTFOLIO */
  morphProgress: number;
  /** 0..1 glide of PORTFOLIO downward from center into lower-third hero baseline */
  titleDropProgress: number;
  /** 0..1 fade-in of the full-screen ultra-fine starfield dust */
  particleAlpha: number;
  /** 0..1 particle convergence: 0..0.42 vortex implosion -> 0.42..1.0 halftone portrait lock */
  convergeProgress: number;
  /** 0..1 fade-in of subtitle beneath PORTFOLIO */
  subtitleOpacity: number;
  /** 0..1 fade-in of the minimal top navigation bar */
  navOpacity: number;
  /** 0..1 upward curtain slide-out & portrait dispersion at the end */
  exitProgress: number;
  isDone: boolean;
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutBack(t: number): number {
  const c = clamp01(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

function easeInQuad(t: number): number {
  const c = clamp01(t);
  return c * c;
}

/**
 * Pure frame-accurate timeline state machine matching the uploaded reference video:
 * - [0 .. 600ms]     drop: luminous dot drops from top edge and bounces near center
 * - [600 .. 1080ms]  exclamation: metallic vertical stem shoots up above dot forming `!`
 * - [1080 .. 2250ms] unfold: `!` tilts diagonally & sweeps right, unfolding YADHUSURYA sequentially
 * - [2250 .. 3350ms] morph: left-to-right letter-by-letter morph YADHUSURYA -> PORTFOLIO
 * - [3350 .. 3950ms] dropTitle: PORTFOLIO slides down to lower-third + subtitle reveals
 * - [3950 .. 4850ms] starfield: thousands of pinpoint dust grains shimmer + top nav reveals
 * - [4850 .. 6400ms] portrait: particles implode into central vortex & resolve into halftone portrait
 * - [6400 .. 7100ms] exit: portrait disperses as stage glides cleanly upward into live site
 */
export function computeIntroTimeline(elapsedMs: number): IntroTimelineState {
  const ms = Math.max(0, elapsedMs);
  const overallProgress = clamp01(ms / INTRO_TOTAL_DURATION_MS);

  let phase: IntroPhase = 'drop';
  if (ms >= 6400) {
    phase = 'exit';
  } else if (ms >= 4850) {
    phase = 'portrait';
  } else if (ms >= 3950) {
    phase = 'starfield';
  } else if (ms >= 3350) {
    phase = 'dropTitle';
  } else if (ms >= 2250) {
    phase = 'morph';
  } else if (ms >= 1080) {
    phase = 'unfold';
  } else if (ms >= 600) {
    phase = 'exclamation';
  }

  // 1. Falling dot from top (-45vh) -> center (+5.5vh) with crisp gravity drop + bounce settle
  let dotYVh = 3;
  if (ms < 360) {
    const fallT = easeInQuad(ms / 360);
    dotYVh = lerp(-45, 5.5, fallT);
  } else if (ms < 600) {
    const bounceT = (ms - 360) / 240;
    dotYVh = 5.5 - Math.sin(bounceT * Math.PI) * 3.8 + bounceT * 0.5;
  } else if (ms < 1080) {
    const settleT = easeOutCubic((ms - 600) / 260);
    dotYVh = lerp(6, 7.2, settleT);
  } else {
    dotYVh = 7.2;
  }

  const dotAppear = easeOutCubic(ms / 140);
  const dotFadeOut = clamp01((ms - 1960) / 220);
  const dotOpacity = ms < 1960 ? dotAppear : 1 - dotFadeOut;
  const dotScale =
    ms < 600
      ? 0.85 + 0.15 * dotAppear
      : ms < 1080
        ? 1
        : lerp(1, 0.35, dotFadeOut);

  // 2. Vertical bar extrudes cleanly up out of the dot to form `!`
  const stemProgress =
    ms < 600
      ? 0
      : ms < 1080
        ? easeOutBack((ms - 600) / 340)
        : 1;

  // 3. Tilted `!` unfolds YADHUSURYA left-to-right
  const unfoldProgress = clamp01((ms - 1080) / 1120);

  // 4. Left-to-right letter-by-letter morph into PORTFOLIO (after brief hold on full name)
  const morphProgress = clamp01((ms - 2380) / 920);

  // 5. PORTFOLIO glides downward to lower-third hero anchor
  const titleDropProgress = easeInOutCubic((ms - 3400) / 560);

  // 6. Subtitle beneath PORTFOLIO fades in right as PORTFOLIO reaches lower-third
  const subtitleOpacity = easeOutCubic((ms - 3720) / 420);

  // 7. Ultra-fine starfield fades in across full screen
  const particleAlpha = easeOutCubic((ms - 3980) / 520);

  // 8. Top navigation bar fades in as particles start swirling toward the core
  const navOpacity = easeOutCubic((ms - 4700) / 480);

  // 9. Particle convergence: 0..0.42 vortex implosion -> 0.42..1.0 halftone portrait resolution
  const convergeProgress = clamp01((ms - 4600) / 1450);

  // 10. Exit upward curtain slide
  const exitProgress = easeInOutCubic((ms - 6400) / 700);

  return {
    phase,
    elapsedMs: ms,
    overallProgress,
    dotYVh,
    dotScale,
    dotOpacity,
    stemProgress,
    unfoldProgress,
    morphProgress,
    titleDropProgress,
    particleAlpha,
    convergeProgress,
    subtitleOpacity,
    navOpacity,
    exitProgress,
    isDone: ms >= INTRO_TOTAL_DURATION_MS,
  };
}

export interface IntroMorphSlot {
  char: string;
  isMorphed: boolean;
  /** 0..1 kinetic vertical flip pulse while a slot transitions between letters */
  flipPulse: number;
  /** 1 -> 0 width collapse for trailing source characters longer than targetWord */
  widthFactor: number;
  isFinalAccent: boolean;
}

/**
 * Pure left-to-right character-by-character slot morph mirroring the video's
 * HASIBUL -> PASIBUL -> PORIBUL -> PORTFOL -> PORTFOLIO sequence.
 */
export function computeIntroMorphSlots(
  sourceWord: string,
  targetWord: string,
  morphProgress: number
): IntroMorphSlot[] {
  const p = clamp01(morphProgress);
  const maxLen = Math.max(sourceWord.length, targetWord.length);
  const slots: IntroMorphSlot[] = [];

  for (let i = 0; i < maxLen; i++) {
    const srcChar = sourceWord[i] ?? '';
    const tgtChar = targetWord[i] ?? '';
    const slotStart = (i / Math.max(1, maxLen - 1)) * 0.72;
    const slotWindow = 0.24;
    const localT = clamp01((p - slotStart) / slotWindow);

    const switched = localT >= 0.45;
    const flipPulse = localT > 0 && localT < 1 ? Math.sin(localT * Math.PI) : 0;

    if (!tgtChar) {
      const collapseT = easeInOutCubic(localT);
      slots.push({
        char: srcChar,
        isMorphed: switched,
        flipPulse,
        widthFactor: 1 - collapseT,
        isFinalAccent: !switched && i === sourceWord.length - 1,
      });
    } else if (!srcChar) {
      const expandT = easeOutCubic(localT);
      slots.push({
        char: tgtChar,
        isMorphed: switched,
        flipPulse,
        widthFactor: expandT,
        isFinalAccent: i === targetWord.length - 1,
      });
    } else {
      const isFinalTarget = switched && i === targetWord.length - 1;
      const isFinalSource = !switched && i === sourceWord.length - 1;
      slots.push({
        char: switched ? tgtChar : srcChar,
        isMorphed: switched,
        flipPulse,
        widthFactor: 1,
        isFinalAccent: isFinalTarget || isFinalSource,
      });
    }
  }

  return slots;
}

export interface IntroUnfoldLetterState {
  char: string;
  opacity: number;
  dx: number;
  dy: number;
  rotZ: number;
  rotY: number;
  scale: number;
}

export interface IntroExclamationState {
  xOffsetPx: number;
  rotateDeg: number;
  stemOpacity: number;
  dotOffsetX: number;
}

/**
 * Pure sequential left-to-right letter unfold driven by the tilting `!` bar,
 * matching 00:01–00:02 of the uploaded reference video.
 */
export function computeIntroUnfoldState(
  word: string,
  unfoldProgress: number,
  spreadWidthPx = 420
): { exclamation: IntroExclamationState; letters: IntroUnfoldLetterState[] } {
  const p = clamp01(unfoldProgress);
  const len = word.length;
  const halfSpread = spreadWidthPx * 0.46;

  const sweepT = easeInOutCubic(clamp01(p / 0.88));
  const xOffsetPx = lerp(-halfSpread * 0.25, halfSpread * 0.88, sweepT);
  const rotateDeg = lerp(-42, -16, sweepT);
  const stemOpacity = p < 0.04 ? 1 : clamp01(1 - (p - 0.14) / 0.56);
  const dotOffsetX = lerp(0, halfSpread * 0.72, sweepT);

  const letters: IntroUnfoldLetterState[] = [];
  for (let i = 0; i < len; i++) {
    const start = (i / Math.max(1, len - 1)) * 0.52;
    const localRaw = clamp01((p - start) / 0.38);
    const t = easeOutCubic(localRaw);
    const inv = 1 - t;

    const dirSign = i % 2 === 0 ? -1 : 1;
    const dx = ((-24 + dirSign * 14) * inv) || 0;
    const dy = ((dirSign * 26 - 18) * inv) || 0;
    const rotZ = ((dirSign * 38 - 18) * inv) || 0;
    const rotY = (dirSign * 58 * inv) || 0;
    const scale = 0.58 + 0.42 * t;
    const opacity = localRaw <= 0 ? 0 : Math.min(1, localRaw * 2.8);

    letters.push({
      char: word[i],
      opacity,
      dx,
      dy,
      rotZ,
      rotY,
      scale,
    });
  }

  return {
    exclamation: {
      xOffsetPx,
      rotateDeg,
      stemOpacity,
      dotOffsetX,
    },
    letters,
  };
}

export interface IntroParticle {
  startX: number;
  startY: number;
  vortexX: number;
  vortexY: number;
  targetX: number;
  targetY: number;
  size: number;
  brightness: number;
  tone: SparkTone;
  isSilhouette: boolean;
  swirlSign: number;
  delay: number;
}

function createSeededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Generates an instant fallback starfield + silhouette in white, crimson red, and golden yellow
 * before the real portrait image finishes decoding.
 */
export function generateIntroParticles(
  width: number,
  height: number
): IntroParticle[] {
  const safeW = Math.max(320, width);
  const safeH = Math.max(320, height);
  const rand = createSeededRandom(202607);
  const particles: IntroParticle[] = [];

  const ambientCount = 680;
  for (let i = 0; i < ambientCount; i++) {
    const x = rand() * safeW;
    const y = rand() * safeH;
    const roll = rand();
    const tone: SparkTone =
      roll < 0.38 ? 'crimson' : roll < 0.74 ? 'yellow' : 'white';
    particles.push({
      startX: x,
      startY: y,
      vortexX: x + (rand() - 0.5) * 18,
      vortexY: y + (rand() - 0.5) * 18,
      targetX: x + (rand() - 0.5) * 24,
      targetY: y + (rand() - 0.5) * 24,
      size: 0.6 + rand() * 0.95,
      brightness: 0.25 + rand() * 0.58,
      tone,
      isSilhouette: false,
      swirlSign: i % 2 === 0 ? 1 : -1,
      delay: rand() * 0.14,
    });
  }

  return particles;
}

/**
 * Converts a real portrait RGBA pixel buffer into a razor-sharp halftone dot cloud
 * positioned behind the PORTFOLIO headline:
 * - Flood-fills exterior near-white background from all 4 image borders so enclosed bright
 *   regions (such as a white dress shirt) are preserved 100% intact.
 * - Renders the person's exact likeness as structured dots colored in golden yellow,
 *   crimson red, and luminous white with faithful facial contrast.
 */
export function samplePortraitParticlesFromRgba(
  rgba: Uint8ClampedArray,
  imgWidth: number,
  imgHeight: number,
  viewportWidth: number,
  viewportHeight: number
): IntroParticle[] {
  const safeW = Math.max(320, viewportWidth);
  const safeH = Math.max(320, viewportHeight);
  const rand = createSeededRandom(202609);
  const particles: IntroParticle[] = [];

  // 1. Uniform pinpoint starfield across the full viewport (crimson red, golden yellow, white)
  const ambientCount = 680;
  for (let i = 0; i < ambientCount; i++) {
    const x = rand() * safeW;
    const y = rand() * safeH;
    const roll = rand();
    const tone: SparkTone =
      roll < 0.38 ? 'crimson' : roll < 0.74 ? 'yellow' : 'white';
    particles.push({
      startX: x,
      startY: y,
      vortexX: x + (rand() - 0.5) * 18,
      vortexY: y + (rand() - 0.5) * 18,
      targetX: x + (rand() - 0.5) * 24,
      targetY: y + (rand() - 0.5) * 24,
      size: 0.6 + rand() * 0.95,
      brightness: 0.25 + rand() * 0.58,
      tone,
      isSilhouette: false,
      swirlSign: i % 2 === 0 ? 1 : -1,
      delay: rand() * 0.14,
    });
  }

  if (imgWidth <= 0 || imgHeight <= 0 || rgba.length < imgWidth * imgHeight * 4) {
    return particles;
  }

  // 2. BFS flood-fill from image borders to remove exterior near-white backdrop cleanly
  const totalPx = imgWidth * imgHeight;
  const isBg = new Uint8Array(totalPx);
  const queue = new Int32Array(totalPx);
  let qHead = 0;
  let qTail = 0;

  const isNearWhiteBg = (idx: number): boolean => {
    const off = idx * 4;
    const a = rgba[off + 3];
    if (a < 24) return true;
    const r = rgba[off];
    const g = rgba[off + 1];
    const b = rgba[off + 2];
    const minC = Math.min(r, g, b);
    const maxC = Math.max(r, g, b);
    return minC >= 224 && maxC - minC <= 26;
  };

  const enqueueIfBg = (x: number, y: number) => {
    const idx = y * imgWidth + x;
    if (isBg[idx] === 1) return;
    if (!isNearWhiteBg(idx)) return;
    isBg[idx] = 1;
    queue[qTail++] = idx;
  };

  for (let x = 0; x < imgWidth; x++) {
    enqueueIfBg(x, 0);
    enqueueIfBg(x, imgHeight - 1);
  }
  for (let y = 0; y < imgHeight; y++) {
    enqueueIfBg(0, y);
    enqueueIfBg(imgWidth - 1, y);
  }

  while (qHead < qTail) {
    const cur = queue[qHead++];
    const cxPx = cur % imgWidth;
    const cyPx = (cur - cxPx) / imgWidth;
    if (cxPx > 0) enqueueIfBg(cxPx - 1, cyPx);
    if (cxPx + 1 < imgWidth) enqueueIfBg(cxPx + 1, cyPx);
    if (cyPx > 0) enqueueIfBg(cxPx, cyPx - 1);
    if (cyPx + 1 < imgHeight) enqueueIfBg(cxPx, cyPx + 1);
  }

  // Tight bounding box of foreground person
  let minX = imgWidth;
  let maxX = 0;
  let minY = imgHeight;
  let maxY = 0;
  for (let y = 0; y < imgHeight; y++) {
    for (let x = 0; x < imgWidth; x++) {
      if (isBg[y * imgWidth + x] === 0) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX <= minX || maxY <= minY) {
    return particles;
  }

  const fgW = maxX - minX + 1;
  const fgH = maxY - minY + 1;

  // Frame portrait heroically directly behind PORTFOLIO: head & face prominent above PORTFOLIO, collar & blazer behind it
  const targetH = Math.min(safeH * 0.88, safeW * 0.68 * (fgH / fgW));
  const targetW = targetH * (fgW / fgH);
  const originX = safeW * 0.5 - targetW * 0.5;
  const originY = safeH * 0.06;
  const vortexCx = safeW * 0.5;
  const vortexCy = safeH * 0.44;
  const vortexScale = Math.min(safeW, safeH) * 0.22;

  // High-resolution halftone stipple density (~8,200 fine dots on desktop) for razor-sharp facial likeness
  const approxFgPixels = fgW * fgH * 0.58;
  const step = Math.max(1, Math.round(Math.sqrt(approxFgPixels / 8200)));

  let added = 0;
  for (let y = minY; y <= maxY; y += step) {
    for (let x = minX; x <= maxX; x += step) {
      const idx = y * imgWidth + x;
      if (isBg[idx] === 1) continue;

      const off = idx * 4;
      const r = rgba[off];
      const g = rgba[off + 1];
      const b = rgba[off + 2];

      const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      const isEdge =
        (x > 0 && isBg[idx - 1] === 1) ||
        (x + 1 < imgWidth && isBg[idx + 1] === 1) ||
        (y > 0 && isBg[idx - imgWidth] === 1) ||
        (y + 1 < imgHeight && isBg[idx + imgWidth] === 1);

      // Keep dark areas (hair curls, pupils, eyebrows, blazer shadows) crisp & high-contrast
      if (!isEdge && luma < 0.1 && rand() > 0.3) {
        continue;
      }

      const warmth = (r - b) / 255;
      const isSkin = warmth > 0.075 && luma > 0.14 && luma < 0.78;
      const roll = rand();
      let tone: SparkTone;

      if (isEdge) {
        tone = roll < 0.54 ? 'crimson' : roll < 0.9 ? 'yellow' : 'white';
      } else if (luma > 0.72) {
        // Crisp white dress shirt & bright highlights accented with golden yellow & crimson red
        tone = roll < 0.5 ? 'white' : roll < 0.84 ? 'yellow' : 'crimson';
      } else if (isSkin) {
        // Warm facial skin & hands: vivid golden yellow + luminous white + crimson contour dots
        tone = roll < 0.48 ? 'yellow' : roll < 0.74 ? 'white' : 'crimson';
      } else if (luma > 0.15) {
        // Tailored dark blazer: vivid crimson red + golden yellow highlights
        tone = roll < 0.6 ? 'crimson' : roll < 0.9 ? 'yellow' : 'white';
      } else {
        // Deep hair curls, eyes, eyebrows & dark folds: subtle low-alpha red & yellow stipple
        tone = roll < 0.65 ? 'crimson' : 'yellow';
      }

      // Lift facial midtones so Yadhusurya's face shines as clearly as the reference video while keeping eyes/hair crisp
      const effectiveLuma = isSkin
        ? clamp01(Math.pow(luma, 0.54) * 1.18)
        : Math.pow(clamp01(luma), 0.7);
      const brightness = isEdge
        ? 0.8 + rand() * 0.2
        : 0.15 + effectiveLuma * 0.85;
      const dotSize = isEdge
        ? 0.95 + rand() * 0.45
        : 0.58 + effectiveLuma * 1.08;

      const u = (x - minX) / fgW;
      const v = (y - minY) / fgH;
      const jitterX = (rand() - 0.5) * 1.65;
      const jitterY = (rand() - 0.5) * 1.65;

      // Uniform full-screen start coordinates (zero border clamping)
      const startX = rand() * safeW;
      const startY = rand() * safeH;

      // Tight upper-center swirling vortex midpoint before resolving into portrait
      const vortexAngle = rand() * Math.PI * 2;
      const vortexRadius = Math.pow(rand(), 1.55) * vortexScale;
      const vortexX = vortexCx + Math.cos(vortexAngle) * vortexRadius;
      const vortexY = vortexCy + Math.sin(vortexAngle) * vortexRadius * 1.15;

      particles.push({
        startX,
        startY,
        vortexX,
        vortexY,
        targetX: originX + u * targetW + jitterX,
        targetY: originY + v * targetH + jitterY,
        size: dotSize,
        brightness,
        tone,
        isSilhouette: true,
        swirlSign: added % 2 === 0 ? 1 : -1,
        delay: rand() * 0.18,
      });
      added++;
    }
  }

  return particles;
}
