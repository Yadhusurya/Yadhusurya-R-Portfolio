import { useEffect, useRef } from 'react';
import {
  assignParticleTone,
  projectParticle,
  stepWarpParticle,
  type WarpParticle,
} from '../utils/portfolioLogic';

const MAX_DEPTH = 1100;
const PARTICLE_COUNT = 175;
const BOKEH_COUNT = 27;

function createParticles(spreadX: number, spreadY: number): WarpParticle[] {
  const list: WarpParticle[] = [];
  for (let i = 0; i < PARTICLE_COUNT; i += 1) {
    const z = Math.random() * MAX_DEPTH + 40;
    const isBokeh = i < BOKEH_COUNT;
    const tone = assignParticleTone(i, isBokeh);
    list.push({
      x: (Math.random() - 0.5) * spreadX,
      y: (Math.random() - 0.5) * spreadY,
      z,
      prevZ: z,
      radius: isBokeh ? 5 + Math.random() * 14 : 0.9 + Math.random() * 2.2,
      brightness: isBokeh ? 0.28 + Math.random() * 0.45 : 0.5 + Math.random() * 0.5,
      isBokeh,
      tone,
    });
  }
  return list;
}

function createGlowSprite(
  size: number,
  stops: Array<[number, string]>
): HTMLCanvasElement {
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (sctx) {
    const half = size / 2;
    const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, size, size);
  }
  return sprite;
}

export default function CrimsonWarpCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Pre-rendered glow sprites avoid allocating radial gradients per particle each frame
    const crimsonBokehSprite = createGlowSprite(64, [
      [0, 'rgba(255, 118, 72, 1)'],
      [0.42, 'rgba(239, 35, 60, 0.6)'],
      [1, 'rgba(239, 35, 60, 0)'],
    ]);
    const yellowBokehSprite = createGlowSprite(64, [
      [0, 'rgba(255, 236, 128, 1)'],
      [0.4, 'rgba(255, 196, 38, 0.58)'],
      [1, 'rgba(255, 170, 20, 0)'],
    ]);
    const yellowSparkHalo = createGlowSprite(32, [
      [0, 'rgba(255, 236, 120, 0.95)'],
      [0.45, 'rgba(255, 194, 34, 0.42)'],
      [1, 'rgba(255, 176, 20, 0)'],
    ]);
    const crimsonSparkHalo = createGlowSprite(32, [
      [0, 'rgba(255, 86, 104, 0.85)'],
      [0.45, 'rgba(239, 35, 60, 0.34)'],
      [1, 'rgba(239, 35, 60, 0)'],
    ]);
    const nebulaPrimarySprite = createGlowSprite(256, [
      [0, 'rgba(240, 24, 52, 0.44)'],
      [0.38, 'rgba(164, 14, 34, 0.24)'],
      [0.75, 'rgba(65, 8, 18, 0.08)'],
      [1, 'rgba(5, 5, 7, 0)'],
    ]);
    const nebulaSecondarySprite = createGlowSprite(256, [
      [0, 'rgba(255, 48, 72, 0.29)'],
      [0.45, 'rgba(128, 12, 30, 0.14)'],
      [1, 'rgba(5, 5, 7, 0)'],
    ]);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let particles = createParticles(width * 2.1, height * 2.1);

    let lastScrollY = window.scrollY;
    let warpVelocity = 0;
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let currentOffsetX = 0;
    let currentOffsetY = 0;
    let animationId = 0;
    let time = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleScroll = () => {
      const nextY = window.scrollY;
      const delta = Math.abs(nextY - lastScrollY);
      lastScrollY = nextY;
      warpVelocity = Math.min(46, warpVelocity + delta * 0.42);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const nx = event.clientX / Math.max(width, 1) - 0.5;
      const ny = event.clientY / Math.max(height, 1) - 0.5;
      targetOffsetX = -nx * 56;
      targetOffsetY = -ny * 38;
    };

    const drawFrame = (animate: boolean) => {
      const scrollRatio =
        window.scrollY /
        Math.max(1, document.documentElement.scrollHeight - height);

      ctx.globalAlpha = 1;
      // Deep obsidian base fill
      ctx.fillStyle = '#050507';
      ctx.fillRect(0, 0, width, height);

      // Volumetric breathing crimson nebulae shifting organically with scroll
      const nebula1X = width * (0.68 - Math.sin(scrollRatio * Math.PI * 1.4 + time * 0.18) * 0.24);
      const nebula1Y = height * (0.44 + Math.cos(scrollRatio * Math.PI * 1.2 + time * 0.14) * 0.16);
      const nebula1R = Math.max(width, height) * 0.58;
      ctx.drawImage(
        nebulaPrimarySprite,
        nebula1X - nebula1R,
        nebula1Y - nebula1R,
        nebula1R * 2,
        nebula1R * 2
      );

      const nebula2X = width * (0.24 + Math.cos(scrollRatio * Math.PI * 1.8 + time * 0.12) * 0.18);
      const nebula2Y = height * (0.72 - Math.sin(scrollRatio * Math.PI * 1.3) * 0.22);
      const nebula2R = Math.max(width, height) * 0.46;
      ctx.drawImage(
        nebulaSecondarySprite,
        nebula2X - nebula2R,
        nebula2Y - nebula2R,
        nebula2R * 2,
        nebula2R * 2
      );

      const baseSpeed = animate ? 2.1 + warpVelocity : 0;
      const focalLength = Math.min(width, height) * 0.62;

      currentOffsetX += (targetOffsetX - currentOffsetX) * 0.05;
      currentOffsetY += (targetOffsetY - currentOffsetY) * 0.05;

      for (let i = 0; i < particles.length; i += 1) {
        let p = particles[i];
        if (animate) {
          p = stepWarpParticle(
            p,
            p.isBokeh ? baseSpeed * 0.55 : baseSpeed,
            MAX_DEPTH,
            width * 2.1,
            height * 2.1
          );
          particles[i] = p;
        }

        const current = projectParticle(
          p,
          width,
          height,
          focalLength,
          currentOffsetX,
          currentOffsetY
        );

        if (
          current.screenX < -120 ||
          current.screenX > width + 120 ||
          current.screenY < -120 ||
          current.screenY > height + 120
        ) {
          continue;
        }

        const depthFade = Math.max(0, Math.min(1, 1 - p.z / MAX_DEPTH));
        const tone = p.tone ?? 'crimson';

        if (p.isBokeh) {
          const glowR = Math.max(3, p.radius * current.scale * 1.25);
          const alpha = depthFade * p.brightness * (tone === 'yellow' ? 0.68 : 0.72);
          ctx.globalAlpha = alpha;
          ctx.drawImage(
            tone === 'yellow' ? yellowBokehSprite : crimsonBokehSprite,
            current.screenX - glowR,
            current.screenY - glowR,
            glowR * 2,
            glowR * 2
          );
        } else {
          const prev = projectParticle(
            { ...p, z: p.prevZ },
            width,
            height,
            focalLength,
            currentOffsetX,
            currentOffsetY
          );
          const streakAlpha = depthFade * p.brightness;

          if (warpVelocity > 2.5) {
            ctx.globalAlpha = 1;
            ctx.strokeStyle =
              tone === 'yellow'
                ? `rgba(255, 218, 72, ${streakAlpha * 0.95})`
                : tone === 'white'
                  ? `rgba(255, 240, 218, ${streakAlpha * 0.9})`
                  : `rgba(255, 48, 74, ${streakAlpha * 0.88})`;
            ctx.lineWidth = Math.max(0.95, p.radius * current.scale * 0.72);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(prev.screenX, prev.screenY);
            ctx.lineTo(current.screenX, current.screenY);
            ctx.stroke();
          } else {
            const dotR = Math.max(
              tone === 'yellow' ? 1.1 : 0.85,
              p.radius * current.scale * (tone === 'yellow' ? 0.9 : 0.75)
            );

            if (depthFade > 0.2 && tone !== 'white') {
              const haloR = dotR * (tone === 'yellow' ? 4.2 : 2.6);
              ctx.globalAlpha = Math.min(1, streakAlpha * (tone === 'yellow' ? 0.95 : 0.58));
              ctx.drawImage(
                tone === 'yellow' ? yellowSparkHalo : crimsonSparkHalo,
                current.screenX - haloR,
                current.screenY - haloR,
                haloR * 2,
                haloR * 2
              );
            }

            ctx.globalAlpha = 1;

            // Short directional spark tail at cruise speed
            if (animate && depthFade > 0.28) {
              const tailX = current.screenX + (prev.screenX - current.screenX) * 2.8;
              const tailY = current.screenY + (prev.screenY - current.screenY) * 2.8;
              ctx.strokeStyle =
                tone === 'yellow'
                  ? `rgba(255, 218, 68, ${Math.min(1, streakAlpha * 0.82)})`
                  : tone === 'white'
                    ? `rgba(255, 240, 220, ${streakAlpha * 0.5})`
                    : `rgba(255, 56, 80, ${streakAlpha * 0.58})`;
              ctx.lineWidth = Math.max(0.7, dotR * 0.75);
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(tailX, tailY);
              ctx.lineTo(current.screenX, current.screenY);
              ctx.stroke();
            }

            ctx.fillStyle =
              tone === 'yellow'
                ? `rgba(255, 242, 138, ${Math.min(1, streakAlpha * 1.05)})`
                : tone === 'white'
                  ? `rgba(255, 244, 232, ${streakAlpha * 0.9})`
                  : `rgba(255, 64, 86, ${streakAlpha * 0.86})`;
            ctx.beginPath();
            ctx.arc(current.screenX, current.screenY, dotR, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.globalAlpha = 1;

      if (animate) {
        warpVelocity *= 0.91;
        if (warpVelocity < 0.05) warpVelocity = 0;
        time += 0.016;
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    if (prefersReducedMotion) {
      drawFrame(false);
    } else {
      const loop = () => {
        if (!document.hidden) {
          drawFrame(true);
        }
        animationId = window.requestAnimationFrame(loop);
      };
      animationId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      if (animationId) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="crimson-warp-canvas"
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none"
    />
  );
}
