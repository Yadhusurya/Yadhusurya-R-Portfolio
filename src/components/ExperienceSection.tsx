import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  Briefcase,
  ChevronDown,
  Cpu,
  PieChart,
  Sparkles,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  EXPERIENCE_AND_WORKSHOPS,
  type ExperienceItem,
} from '../data/resumeData';
import {
  computeCylinderToGridTransform,
  computeFitCardHeight,
  computeScrollTrackProgress,
  type CylinderGridLayout,
} from '../utils/portfolioLogic';

function getNotificationIcon(id: string) {
  switch (id) {
    case 'technocovai':
      return BarChart3;
    case 'placemantra':
      return Briefcase;
    case 'workshop-powerbi':
      return PieChart;
    case 'workshop-ros':
      return Cpu;
    case 'workshop-genai':
    default:
      return Sparkles;
  }
}

interface CylinderExperienceCardProps {
  item: ExperienceItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  layout: CylinderGridLayout;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

function CylinderExperienceCard({
  item,
  index,
  total,
  progress,
  layout,
  isOpen,
  onToggle,
}: CylinderExperienceCardProps) {
  const Icon = getNotificationIcon(item.id);

  const transform = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    const orbitBoost = 1 + 0.18 * (1 - s.unfoldProgress);
    const finalScale = s.scale * orbitBoost;
    return `perspective(1760px) translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, ${s.z.toFixed(1)}px) rotateY(${s.rotateY.toFixed(2)}deg) scale(${finalScale.toFixed(3)})`;
  });

  const opacity = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    return s.opacity;
  });

  const zIndex = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    return isOpen ? s.zIndex + 200 : s.zIndex;
  });

  const pointerEvents = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    return s.opacity > 0.12 ? 'auto' : 'none';
  });

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        marginLeft: -layout.cardWidth / 2,
        marginTop: -layout.cardHeight / 2,
        width: layout.cardWidth,
        height: layout.cardHeight,
        transform,
        opacity,
        zIndex,
        pointerEvents,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
      }}
      className={`overflow-hidden rounded-[30px] transition-colors duration-300 will-change-transform ${
        isOpen ? 'ios-notification-glass-active' : 'ios-notification-glass'
      }`}
    >
      {/* Subtle smoked-glass top specular edge */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent ${
          isOpen ? 'via-[#EF233C]/55' : 'via-white/20'
        } to-transparent`}
      />

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`experience-card-details-${item.id}`}
        onClick={() => onToggle(item.id)}
        className={`relative z-10 flex h-full w-full flex-col justify-between text-left focus-visible:outline-none ${
          layout.cardHeight < 250 ? 'p-4 lg:p-5' : 'p-6 lg:p-7'
        }`}
      >
        {/* Top bar: iOS glossy icon + index/kind + chevron */}
        <div className="flex w-full items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className={`ios-gloss-icon flex shrink-0 items-center justify-center text-[#FF4D63] ${
                layout.cardHeight < 250
                  ? 'h-11 w-11 rounded-[14px]'
                  : 'h-13 w-13 rounded-[16px]'
              } ${isOpen ? 'border-[#EF233C]/50' : ''}`}
            >
              <Icon
                className={layout.cardHeight < 250 ? 'h-5 w-5' : 'h-6 w-6'}
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0">
              <span className="block font-mono text-xs font-semibold tracking-wider text-zinc-400 tabular-nums">
                {item.index} · {item.kind}
              </span>
              <p className="truncate text-sm font-medium text-zinc-200">
                {item.organization}
                <span aria-hidden="true" className="text-zinc-600">
                  {' '}
                  ·{' '}
                </span>
                <span className="text-zinc-400">{item.location}</span>
              </p>
            </div>
          </div>

          <span
            className={`ios-gloss-chevron inline-flex shrink-0 items-center justify-center rounded-full text-zinc-300 transition-transform duration-300 ${
              layout.cardHeight < 250 ? 'h-9 w-9' : 'h-10 w-10'
            } ${isOpen ? 'rotate-180 border-[#EF233C]/55 text-white' : ''}`}
          >
            <ChevronDown className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />
          </span>
        </div>

        {/* Body: toggles smoothly in-place between clean summary and full bullets */}
        <div
          id={`experience-card-details-${item.id}`}
          className={`flex-1 overflow-hidden ${
            layout.cardHeight < 250 ? 'mt-2.5' : 'mt-3.5'
          }`}
        >
          <h3
            className={`font-display font-bold leading-snug tracking-tight text-white ${
              layout.cardHeight < 250
                ? 'text-lg lg:text-xl'
                : 'text-xl lg:text-2xl'
            }`}
          >
            {item.role}
          </h3>

          {isOpen ? (
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-zinc-200/95 lg:text-sm">
              {item.details.map((bullet) => (
                <li key={bullet} className="line-clamp-3">
                  {bullet}
                </li>
              ))}
            </ul>
          ) : (
            <>
              <p
                className={`font-semibold tracking-wide text-[#FF6B7F] ${
                  layout.cardHeight < 250
                    ? 'mt-1.5 line-clamp-1 text-xs lg:text-sm'
                    : 'mt-2 line-clamp-2 text-sm lg:text-base'
                }`}
              >
                {item.highlight}
              </p>
              <p
                className={`line-clamp-2 text-xs leading-relaxed text-zinc-300/90 lg:text-sm ${
                  layout.cardHeight < 250 ? 'mt-1.5' : 'mt-2'
                }`}
              >
                {item.details[0]}
              </p>
            </>
          )}
        </div>
      </button>
    </motion.div>
  );
}

export default function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState<number>(1380);
  const [stickyHeight, setStickyHeight] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.max(460, window.innerHeight - 80) : 820
  );
  const [headerHeight, setHeaderHeight] = useState<number>(152);

  useEffect(() => {
    if (typeof ResizeObserver === 'undefined') return;

    const updateDimensions = () => {
      if (stageRef.current && stageRef.current.clientWidth > 0) {
        setStageWidth(stageRef.current.clientWidth);
      }
      if (stickyRef.current && stickyRef.current.clientHeight > 0) {
        setStickyHeight(stickyRef.current.clientHeight);
      }
      if (headerRef.current && headerRef.current.offsetHeight > 0) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };

    updateDimensions();
    const observer = new ResizeObserver(updateDimensions);
    if (stageRef.current) observer.observe(stageRef.current);
    if (stickyRef.current) observer.observe(stickyRef.current);
    if (headerRef.current) observer.observe(headerRef.current);
    window.addEventListener('resize', updateDimensions, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  const scrollYProgress = useMotionValue(0);

  useEffect(() => {
    const updateProgress = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      scrollYProgress.set(
        computeScrollTrackProgress(rect.top, el.offsetHeight, window.innerHeight)
      );
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    const bodyObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateProgress)
        : null;
    if (bodyObserver && document.body) {
      bodyObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      bodyObserver?.disconnect();
    };
  }, [scrollYProgress]);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  });

  const layout = useMemo<CylinderGridLayout>(() => {
    const cols = stageWidth >= 1024 ? 3 : 2;
    const rows = Math.ceil(EXPERIENCE_AND_WORKSHOPS.length / cols);
    const gapX = stageWidth >= 1536 ? 26 : stageWidth >= 1280 ? 22 : 18;
    const gapY =
      stickyHeight < 640
        ? 12
        : stickyHeight < 740
          ? 16
          : stageWidth >= 1536
            ? 24
            : 20;
    const maxCardWidth = cols === 3 ? 780 : 620;
    const cardWidth = Math.min(
      maxCardWidth,
      Math.max(320, Math.floor((stageWidth - gapX * (cols - 1)) / cols))
    );
    const desiredCardHeight =
      stageWidth >= 1700 ? 312 : stageWidth >= 1280 ? 282 : 256;
    const cardHeight = computeFitCardHeight(
      desiredCardHeight,
      stickyHeight,
      headerHeight,
      rows,
      gapY,
      152,
      64
    );
    const radius = Math.min(820, Math.max(340, Math.round(stageWidth * 0.4)));

    return {
      cols,
      cardWidth,
      cardHeight,
      gapX,
      gapY,
      radius,
    };
  }, [stageWidth, stickyHeight, headerHeight]);

  const stageHeight =
    layout.cols === 3
      ? layout.cardHeight * 2 + layout.gapY + 16
      : layout.cardHeight * 3 + layout.gapY * 2 + 16;

  const toggleRow = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section id="experience" className="relative z-10 scroll-mt-20 py-20 sm:py-28">
      {/* Desktop: Scroll-driven 3D Cylindrical Carousel -> Unfolding Centered 3+2 Grid */}
      <div
        ref={trackRef}
        data-testid="experience-cylinder-track"
        className="relative hidden md:block md:h-[235vh]"
      >
        <div
          ref={stickyRef}
          className="sticky top-20 flex h-[calc(100vh-5rem)] flex-col justify-center overflow-x-clip py-3"
        >
          <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div ref={headerRef} className="text-center">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase lg:text-sm">
                Industry Internships &amp; Intensive Training
              </p>
              <h2 className="mt-2 font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                EXPERIENC<span className="text-[#EF233C]">E</span>
              </h2>
              <p className="mx-auto mt-2.5 max-w-4xl text-sm leading-relaxed text-zinc-400 lg:text-base">
                Two hands-on Data Analytics internships and three intensive
                engineering workshops spanning Power BI, ROS robotics, and
                Generative AI.
              </p>
            </div>

            {/* 3D Cylindrical Stage (flat compositing + per-card perspective prevents Z-buffer slicing) */}
            <div
              ref={stageRef}
              data-testid="experience-cylinder-stage"
              style={{
                height: stageHeight,
              }}
              className="relative mt-5 w-full select-none"
            >
              <div className="relative h-full w-full">
                {EXPERIENCE_AND_WORKSHOPS.map((item, idx) => (
                  <CylinderExperienceCard
                    key={item.id}
                    item={item}
                    index={idx}
                    total={EXPERIENCE_AND_WORKSHOPS.length}
                    progress={smoothProgress}
                    layout={layout}
                    isOpen={expandedId === item.id}
                    onToggle={toggleRow}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile fallback: Smoked-black glossy notification accordion */}
      <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 md:hidden">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase">
            Industry Internships &amp; Intensive Training
          </p>
          <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white">
            EXPERIENC<span className="text-[#EF233C]">E</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Two hands-on Data Analytics internships and three intensive engineering
            workshops spanning Power BI, ROS robotics, and Generative AI.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {EXPERIENCE_AND_WORKSHOPS.map((item) => {
            const isOpen = expandedId === item.id;
            const Icon = getNotificationIcon(item.id);
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-[28px] transition-all duration-300 ${
                  isOpen
                    ? 'ios-notification-glass-active'
                    : 'ios-notification-glass'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent ${
                    isOpen ? 'via-[#EF233C]/50' : 'via-white/20'
                  } to-transparent`}
                />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`experience-mobile-panel-${item.id}`}
                  onClick={() => toggleRow(item.id)}
                  className="relative z-10 flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="ios-gloss-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] text-[#FF4D63]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold tracking-tight text-white">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-400">
                        <span className="font-semibold text-zinc-200">
                          {item.organization}
                        </span>
                        <span aria-hidden="true" className="text-zinc-600">
                          {' '}
                          ·{' '}
                        </span>
                        <span>{item.location}</span>
                      </p>
                    </div>
                  </div>

                  <span
                    className={`ios-gloss-chevron inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-300 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 border-[#EF233C]/50 text-white' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`experience-mobile-panel-${item.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="relative z-10 overflow-hidden"
                    >
                      <div className="mx-5 border-t border-white/15 pb-6 pt-4">
                        <p className="text-xs font-semibold tracking-wide text-[#FF8596]">
                          {item.highlight}
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {item.details.map((bullet) => (
                            <li
                              key={bullet}
                              className="text-sm leading-relaxed text-zinc-100/90"
                            >
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
