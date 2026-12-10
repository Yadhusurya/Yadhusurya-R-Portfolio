import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/resumeData';
import {
  computeIntroMorphSlots,
  computeIntroTimeline,
  computeIntroUnfoldState,
  generateIntroParticles,
  samplePortraitParticlesFromRgba,
  type IntroParticle,
  type IntroTimelineState,
} from '../utils/portfolioLogic';

interface IntroLoaderProps {
  onComplete: () => void;
}

const SOURCE_NAME = 'YADHUSURYA';
const TARGET_WORD = 'PORTFOLIO';
const PORTRAIT_IMAGE_SRC = '/assets/aistudio/IMG_20260810_142932__1__b821bab2.png';

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

interface DecodedPortraitBuffer {
  rgba: Uint8ClampedArray;
  width: number;
  height: number;
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<IntroParticle[]>([]);
  const portraitBufferRef = useRef<DecodedPortraitBuffer | null>(null);
  const renderRef = useRef<((state: IntroTimelineState, nowSec: number) => void) | null>(
    null
  );
  const timelineRef = useRef<IntroTimelineState>(computeIntroTimeline(0));
  const [timeline, setTimeline] = useState<IntroTimelineState>(() =>
    computeIntroTimeline(0)
  );
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  // Lock body scroll while cinematic intro is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Decode uploaded portrait image once into an offscreen RGBA buffer and build crisp dot particles
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';

    const rebuildParticles = (w: number, h: number) => {
      const buf = portraitBufferRef.current;
      if (buf) {
        particlesRef.current = samplePortraitParticlesFromRgba(
          buf.rgba,
          buf.width,
          buf.height,
          w,
          h
        );
      } else {
        particlesRef.current = generateIntroParticles(w, h);
      }
    };

    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      setViewportWidth(w);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      rebuildParticles(w, h);
      if (renderRef.current) {
        renderRef.current(timelineRef.current, timelineRef.current.elapsedMs * 0.001);
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    img.onload = () => {
      if (cancelled) return;
      // Downsample cleanly into a crisp 230px-wide offscreen canvas for fast flood-fill & fine halftone sampling
      const sampleW = 230;
      const aspect = img.naturalHeight / Math.max(1, img.naturalWidth);
      const sampleH = Math.max(1, Math.round(sampleW * aspect));
      const offscreen = document.createElement('canvas');
      offscreen.width = sampleW;
      offscreen.height = sampleH;
      const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!offCtx) return;
      offCtx.drawImage(img, 0, 0, sampleW, sampleH);
      const imageData = offCtx.getImageData(0, 0, sampleW, sampleH);
      portraitBufferRef.current = {
        rgba: imageData.data,
        width: sampleW,
        height: sampleH,
      };
      rebuildParticles(window.innerWidth, window.innerHeight);
      if (renderRef.current) {
        renderRef.current(timelineRef.current, timelineRef.current.elapsedMs * 0.001);
      }
    };

    img.src = PORTRAIT_IMAGE_SRC;

    return () => {
      cancelled = true;
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Unified RAF loop driving timeline choreography & high-density yellow/red/white halftone portrait canvas
  useEffect(() => {
    const startTime = performance.now();
    let rafId = 0;
    let finished = false;
    const pinnedMsRaw = new URLSearchParams(window.location.search).get('introAt');
    const pinnedMs =
      pinnedMsRaw !== null && Number.isFinite(Number(pinnedMsRaw))
        ? Math.max(0, Number(pinnedMsRaw))
        : null;

    const renderCanvas = (state: IntroTimelineState, nowSec: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      if (state.particleAlpha <= 0.004) return;

      const particles = particlesRef.current;
      const cx = w * 0.5;
      const cy = h * 0.44;

      // Subtle crimson & warm-amber aura behind the coalescing portrait
      if (state.convergeProgress > 0.02) {
        const auraRadius = Math.min(w, h) * 0.48;
        const auraGrad = ctx.createRadialGradient(
          cx,
          cy,
          auraRadius * 0.04,
          cx,
          cy,
          auraRadius
        );
        const auraAlpha =
          0.22 * state.convergeProgress * state.particleAlpha * (1 - state.exitProgress * 0.6);
        auraGrad.addColorStop(0, `rgba(239, 35, 60, ${auraAlpha.toFixed(3)})`);
        auraGrad.addColorStop(
          0.52,
          `rgba(128, 22, 32, ${(auraAlpha * 0.44).toFixed(3)})`
        );
        auraGrad.addColorStop(1, 'rgba(5, 5, 7, 0)');
        ctx.fillStyle = auraGrad;
        ctx.fillRect(0, 0, w, h);
      }

      const dissolve = state.exitProgress;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let px: number;
        let py: number;
        let alpha: number;

        if (p.isSilhouette) {
          const localC = Math.max(
            0,
            Math.min(1, (state.convergeProgress - p.delay) / (1 - p.delay))
          );

          if (localC <= 0.44) {
            // Stage A: Implode inward from full-screen starfield into dense swirling core
            const t1 = easeInOutCubic(localC / 0.44);
            const swirl = Math.sin(t1 * Math.PI) * 38 * p.swirlSign;
            px = p.startX + (p.vortexX - p.startX) * t1 + swirl;
            py =
              p.startY +
              (p.vortexY - p.startY) * t1 +
              Math.cos(t1 * Math.PI) * 14 * p.swirlSign;
            alpha = state.particleAlpha * p.brightness * (0.34 + 0.52 * t1);
          } else {
            // Stage B: Crystallize into the crisp uploaded portrait made of yellow, red & white dots
            const t2 = easeOutCubic((localC - 0.44) / 0.56);
            const microFloat =
              t2 > 0.9 ? Math.sin(nowSec * 2.0 + i * 0.41) * 0.32 : 0;
            px = p.vortexX + (p.targetX - p.vortexX) * t2;
            py = p.vortexY + (p.targetY - p.vortexY) * t2 + microFloat;
            alpha = state.particleAlpha * p.brightness * (0.76 + 0.24 * t2);
          }

          // Stage C: Upward particle dispersion as intro stage glides upward
          if (dissolve > 0.01) {
            const scatter = dissolve * dissolve;
            px += (p.vortexX - p.targetX) * scatter * 0.65 + p.swirlSign * scatter * 18;
            py -= scatter * (42 + (i % 17) * 5);
            alpha *= 1 - scatter * 0.82;
          }
        } else {
          // Ultra-fine ambient starfield drifting softly across the entire obsidian backdrop
          const drift = state.convergeProgress;
          px =
            p.startX +
            (p.targetX - p.startX) * drift +
            Math.sin(nowSec * 0.7 + i) * 2.2;
          py =
            p.startY +
            (p.targetY - p.startY) * drift +
            Math.cos(nowSec * 0.65 + i) * 2.2;
          alpha =
            state.particleAlpha *
            p.brightness *
            (0.72 - drift * 0.16) *
            (1 - dissolve * 0.6);
        }

        if (alpha <= 0.025) continue;

        if (p.tone === 'crimson') {
          ctx.fillStyle = `rgba(255, 52, 78, ${alpha.toFixed(3)})`;
        } else if (p.tone === 'yellow') {
          ctx.fillStyle = `rgba(255, 208, 72, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(250, 248, 250, ${alpha.toFixed(3)})`;
        }

        const d = p.size * 1.48;
        ctx.fillRect(px - d * 0.5, py - d * 0.5, d, d);
      }
    };

    renderRef.current = renderCanvas;

    if (pinnedMs !== null) {
      const pinnedState = computeIntroTimeline(pinnedMs);
      timelineRef.current = pinnedState;
      setTimeline(pinnedState);
      rafId = window.requestAnimationFrame(() => {
        renderCanvas(pinnedState, pinnedMs * 0.001);
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const next = computeIntroTimeline(elapsed);
      timelineRef.current = next;
      setTimeline(next);
      renderCanvas(next, now * 0.001);

      if (next.isDone) {
        if (!finished) {
          finished = true;
          onComplete();
        }
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [onComplete]);

  const {
    phase,
    dotYVh,
    dotScale,
    dotOpacity,
    stemProgress,
    unfoldProgress,
    morphProgress,
    titleDropProgress,
    subtitleOpacity,
    navOpacity,
    exitProgress,
  } = timeline;

  const spreadWidthPx = Math.min(viewportWidth * 0.62, 620);
  const unfoldState = computeIntroUnfoldState(
    SOURCE_NAME,
    unfoldProgress,
    spreadWidthPx
  );
  const morphSlots = computeIntroMorphSlots(
    SOURCE_NAME,
    TARGET_WORD,
    morphProgress
  );

  const showDotOrExclamation =
    phase === 'drop' ||
    phase === 'exclamation' ||
    (phase === 'unfold' && dotOpacity > 0.01);

  const showUnfoldLetters = phase === 'unfold';
  const showMorphWord =
    phase === 'morph' ||
    phase === 'dropTitle' ||
    phase === 'starfield' ||
    phase === 'portrait' ||
    phase === 'exit';

  const exclaimX = phase === 'unfold' ? unfoldState.exclamation.xOffsetPx : 0;
  const exclaimRotate = phase === 'unfold' ? unfoldState.exclamation.rotateDeg : 0;
  const exclaimStemOpacity =
    phase === 'drop'
      ? 0
      : phase === 'exclamation'
        ? Math.min(1, stemProgress * 1.4)
        : unfoldState.exclamation.stemOpacity;
  const dotFollowX = phase === 'unfold' ? unfoldState.exclamation.dotOffsetX : 0;

  // PORTFOLIO glides smoothly downward into the lower-third hero position (00:04–00:06)
  const titleOffsetVh = titleDropProgress * 16.5;
  const spotlightY = 50 - titleDropProgress * 6;

  return (
    <motion.div
      data-testid="intro-loader"
      data-phase={phase}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{
        transform: `translateY(${(-exitProgress * 100).toFixed(2)}%)`,
      }}
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#050507] select-none"
    >
      {/* Crimson-tinted deep studio radial spotlight matching the site's obsidian & crimson theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% ${spotlightY.toFixed(1)}%, rgba(239, 35, 60, 0.22) 0%, rgba(110, 14, 30, 0.16) 24%, rgba(14, 7, 10, 0.90) 56%, #050507 100%)`,
        }}
      />

      {/* Fullscreen ultra-fine starfield & real uploaded dot portrait canvas (behind PORTFOLIO) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
      />

      {/* Minimal top bar mirroring 00:05 of the uploaded video + always-accessible Skip Intro */}
      <div className="relative z-30 mx-auto flex w-full max-w-[2400px] items-center justify-between px-6 py-6 sm:px-10 lg:px-12">
        <span
          style={{
            opacity: navOpacity,
            transform: `translateY(${((1 - navOpacity) * -8).toFixed(1)}px)`,
          }}
          className="font-display text-xs font-black tracking-[0.2em] text-white uppercase sm:text-sm"
        >
          YADHUSURYA <span className="text-[#EF233C]">R</span>
        </span>

        <button
          type="button"
          onClick={onComplete}
          className="rounded-full border border-white/10 bg-black/50 px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-zinc-300 backdrop-blur-md transition-colors hover:border-[#EF233C]/55 hover:text-white whitespace-nowrap shrink-0"
        >
          Skip Intro
        </button>
      </div>

      {/* Center Stage: Falling Dot -> `!` -> Unfolding YADHUSURYA -> Morph PORTFOLIO -> Lowered Hero */}
      <div className="relative z-20 flex flex-1 flex-col items-center justify-center px-4">
        {/* Beats 1 & 2 (00:00–00:01): Falling Dot + Extruding Metallic `!` Stem */}
        {showDotOrExclamation && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex flex-col items-center justify-center"
            style={{
              transform: `translate3d(${dotFollowX.toFixed(1)}px, ${dotYVh.toFixed(2)}vh, 0)`,
            }}
          >
            {exclaimStemOpacity > 0.01 && (
              <div
                style={{
                  opacity: exclaimStemOpacity,
                  transform: `translate3d(${(exclaimX - dotFollowX).toFixed(1)}px, -18px, 0) rotate(${exclaimRotate.toFixed(1)}deg) scaleY(${Math.max(0, stemProgress).toFixed(3)})`,
                  transformOrigin: 'bottom center',
                  boxShadow:
                    '0 0 24px rgba(239, 35, 60, 0.35), 0 8px 24px rgba(0, 0, 0, 0.85)',
                }}
                className="mb-3 h-20 w-3.5 rounded-[3px] bg-gradient-to-b from-white via-zinc-200 to-zinc-500 sm:h-28 sm:w-4"
              />
            )}

            {dotOpacity > 0.01 && (
              <div
                style={{
                  opacity: dotOpacity,
                  transform: `scale(${dotScale.toFixed(3)})`,
                  boxShadow:
                    '0 0 18px 4px rgba(255, 255, 255, 0.88), 0 0 46px 12px rgba(239, 35, 60, 0.65), 0 0 100px 26px rgba(239, 35, 60, 0.28)',
                }}
                className="h-4 w-4 rounded-full bg-white sm:h-5 sm:w-5"
              />
            )}
          </div>
        )}

        {/* Beat 2 (00:01–00:02): Sequential `!`-Driven Unfold into YADHUSURYA */}
        {showUnfoldLetters && (
          <div
            aria-label={PROFILE.fullName}
            className="pointer-events-none absolute flex items-center justify-center"
          >
            <div
              className="flex items-center justify-center font-display text-5xl font-black tracking-[-0.03em] sm:text-7xl md:text-8xl lg:text-[7.2rem] xl:text-[8.6rem]"
              style={{ lineHeight: 0.94 }}
            >
              {unfoldState.letters.map((letter, idx) => {
                const isLast = idx === unfoldState.letters.length - 1;
                return (
                  <span
                    key={`unfold-${letter.char}-${idx}`}
                    style={{
                      display: 'inline-block',
                      opacity: letter.opacity,
                      transform: `perspective(900px) translate3d(${letter.dx.toFixed(1)}px, ${letter.dy.toFixed(1)}px, 0) rotateZ(${letter.rotZ.toFixed(1)}deg) rotateY(${letter.rotY.toFixed(1)}deg) scale(${letter.scale.toFixed(3)})`,
                      textShadow: isLast
                        ? '0 0 28px rgba(239, 35, 60, 0.72)'
                        : undefined,
                    }}
                    className={
                      isLast
                        ? 'text-[#EF233C]'
                        : 'bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent'
                    }
                  >
                    {letter.char}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Beats 3–6 (00:02–00:06): Left-to-Right Slot Morph YADHUSURYA -> PORTFOLIO + Lowered Hero */}
        {showMorphWord && (
          <div
            style={{
              transform: `translate3d(0, ${titleOffsetVh.toFixed(2)}vh, 0)`,
            }}
            className="relative flex flex-col items-center"
          >
            <h1
              aria-label="Yadhusurya R Portfolio"
              className="flex items-center justify-center font-display text-5xl font-black tracking-[-0.035em] sm:text-7xl md:text-8xl lg:text-[7.6rem] xl:text-[9.4rem]"
              style={{ lineHeight: 0.92 }}
            >
              {morphSlots.map((slot, idx) => {
                if (slot.widthFactor <= 0.01) return null;
                const scaleY = 1 - slot.flipPulse * 0.42;
                const translateY = -slot.flipPulse * 8;
                return (
                  <span
                    key={`slot-${idx}`}
                    style={{
                      display: 'inline-block',
                      maxWidth:
                        slot.widthFactor < 0.99
                          ? `${(slot.widthFactor * 1.1).toFixed(3)}em`
                          : undefined,
                      overflow: slot.widthFactor < 0.99 ? 'hidden' : 'visible',
                      opacity: slot.widthFactor,
                      transform: `translateY(${translateY.toFixed(1)}px) scaleY(${scaleY.toFixed(3)})`,
                      textShadow: slot.isFinalAccent
                        ? '0 0 32px rgba(239, 35, 60, 0.72)'
                        : undefined,
                    }}
                    className={
                      slot.isFinalAccent
                        ? 'text-[#EF233C]'
                        : 'bg-gradient-to-b from-white via-zinc-100 to-zinc-500 bg-clip-text text-transparent'
                    }
                  >
                    {slot.char}
                  </span>
                );
              })}
            </h1>

            {/* Subtitle row tucked cleanly below PORTFOLIO, mirroring 00:04–00:06 */}
            <div
              style={{
                opacity: subtitleOpacity,
                transform: `translateY(${((1 - subtitleOpacity) * 10).toFixed(1)}px)`,
              }}
              className="mt-3 flex w-full items-center justify-between gap-6 px-1.5 sm:mt-4"
            >
              <p className="font-sans text-sm tracking-wide text-zinc-200 sm:text-lg lg:text-xl">
                <span className="font-bold text-white">Computer Science</span>{' '}
                <span className="font-light italic text-[#FF4D63]">Engineer</span>
              </p>

              <p className="hidden items-center gap-2 font-sans text-xs tracking-wider text-zinc-400 sm:flex">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#EF233C]" />
                <span>Contact</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
