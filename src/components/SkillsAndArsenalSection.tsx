import { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  ARSENAL_TOOLS,
  SKILL_GROUPS,
  type ArsenalTool,
  type SkillGroup,
} from '../data/resumeData';
import {
  computeCylinderToGridTransform,
  computeFitCardHeight,
  computeScrollTrackProgress,
  type CylinderGridLayout,
} from '../utils/portfolioLogic';

interface CylinderSkillCardProps {
  group: SkillGroup;
  index: number;
  total: number;
  progress: MotionValue<number>;
  layout: CylinderGridLayout;
}

function CylinderSkillCard({
  group,
  index,
  total,
  progress,
  layout,
}: CylinderSkillCardProps) {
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
    return s.zIndex;
  });

  const pointerEvents = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    return s.opacity > 0.12 ? 'auto' : 'none';
  });

  const isTight = layout.cardHeight < 205;
  const isCompact = layout.cardHeight < 236;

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
      className={`ios-notification-glass flex flex-col justify-between overflow-hidden rounded-[30px] will-change-transform ${
        isTight
          ? 'p-4 lg:p-5'
          : isCompact
            ? 'p-5 lg:p-6'
            : 'p-7 lg:p-8'
      }`}
    >
      {/* Subtle smoked-glass top specular edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <h3
            className={`font-display font-bold text-white ${
              isTight
                ? 'text-base lg:text-lg'
                : isCompact
                  ? 'text-lg lg:text-xl'
                  : 'text-xl lg:text-2xl'
            }`}
          >
            {group.title}
          </h3>

          <p
            className={`font-medium text-zinc-200 ${
              isTight
                ? 'mt-1.5 text-xs leading-snug lg:text-sm'
                : isCompact
                  ? 'mt-2 text-sm lg:text-base'
                  : 'mt-3 text-base lg:text-lg'
            }`}
          >
            {group.items.join(' · ')}
          </p>

          {/* Glowing crimson proficiency bar */}
          <div
            className={`w-full overflow-hidden rounded-full bg-white/[0.08] ${
              isTight
                ? 'mt-2.5 h-1.5'
                : isCompact
                  ? 'mt-3.5 h-1.5'
                  : 'mt-5 h-2'
            }`}
          >
            <div
              style={{ transform: `scaleX(${group.proficiency / 100})` }}
              className="h-full origin-left rounded-full bg-gradient-to-r from-[#EF233C] via-[#FF4D29] to-[#FF9B71]"
            />
          </div>
        </div>

        <p
          className={`text-zinc-400 ${
            isTight
              ? 'mt-2 line-clamp-2 text-xs leading-snug'
              : isCompact
                ? 'mt-2.5 text-xs leading-relaxed lg:text-sm'
                : 'mt-4 text-sm leading-relaxed lg:text-base'
          }`}
        >
          {group.focus}
        </p>
      </div>
    </motion.div>
  );
}

interface CylinderArsenalCardProps {
  tool: ArsenalTool;
  index: number;
  total: number;
  progress: MotionValue<number>;
  layout: CylinderGridLayout;
}

function CylinderArsenalCard({
  tool,
  index,
  total,
  progress,
  layout,
}: CylinderArsenalCardProps) {
  const transform = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    const orbitBoost = 1 + 0.22 * (1 - s.unfoldProgress);
    const finalScale = s.scale * orbitBoost;
    return `perspective(1760px) translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, ${s.z.toFixed(1)}px) rotateY(${s.rotateY.toFixed(2)}deg) scale(${finalScale.toFixed(3)})`;
  });

  const opacity = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    return s.opacity;
  });

  const zIndex = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    return s.zIndex;
  });

  const pointerEvents = useTransform(progress, (p) => {
    const s = computeCylinderToGridTransform(index, total, p, layout);
    return s.opacity > 0.12 ? 'auto' : 'none';
  });

  const isTight = layout.cardHeight < 205;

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
      className={`ios-notification-glass group flex flex-col items-center justify-center overflow-hidden rounded-[30px] text-center will-change-transform ${
        isTight ? 'px-4 py-4' : 'px-6 py-7'
      }`}
    >
      {/* Subtle smoked-glass top specular edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      <div className="relative z-10 flex flex-col items-center">
        <div
          className={`ios-gloss-icon flex items-center justify-center font-display font-black tracking-tight text-white transition-all duration-200 group-hover:border-[#EF233C]/60 group-hover:text-[#FF4D63] ${
            isTight
              ? 'h-12 w-12 rounded-[15px] text-base lg:h-14 lg:w-14 lg:text-lg'
              : 'h-[72px] w-[72px] rounded-[20px] text-xl lg:h-20 lg:w-20 lg:text-2xl'
          }`}
        >
          {tool.code}
        </div>
        <p
          className={`font-display font-bold text-white ${
            isTight ? 'mt-2.5 text-sm lg:text-base' : 'mt-4 text-lg lg:text-xl'
          }`}
        >
          {tool.name}
        </p>
        <p
          className={`leading-snug text-zinc-400 ${
            isTight ? 'mt-1 text-xs lg:text-sm' : 'mt-1.5 text-sm lg:text-base'
          }`}
        >
          {tool.role}
        </p>
      </div>
    </motion.div>
  );
}

export default function SkillsAndArsenalSection() {
  const skillsTrackRef = useRef<HTMLDivElement | null>(null);
  const skillsStickyRef = useRef<HTMLDivElement | null>(null);
  const skillsHeaderRef = useRef<HTMLDivElement | null>(null);
  const skillsStageRef = useRef<HTMLDivElement | null>(null);
  const [skillsStageWidth, setSkillsStageWidth] = useState<number>(1380);
  const [skillsStickyHeight, setSkillsStickyHeight] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.max(460, window.innerHeight - 80) : 820
  );
  const [skillsHeaderHeight, setSkillsHeaderHeight] = useState<number>(108);

  const arsenalTrackRef = useRef<HTMLDivElement | null>(null);
  const arsenalStickyRef = useRef<HTMLDivElement | null>(null);
  const arsenalHeaderRef = useRef<HTMLDivElement | null>(null);
  const arsenalStageRef = useRef<HTMLDivElement | null>(null);
  const [arsenalStageWidth, setArsenalStageWidth] = useState<number>(1380);
  const [arsenalStickyHeight, setArsenalStickyHeight] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.max(460, window.innerHeight - 80) : 820
  );
  const [arsenalHeaderHeight, setArsenalHeaderHeight] = useState<number>(100);

  useEffect(() => {
    if (typeof ResizeObserver === 'undefined') return;

    const updateDimensions = () => {
      if (skillsStageRef.current && skillsStageRef.current.clientWidth > 0) {
        setSkillsStageWidth(skillsStageRef.current.clientWidth);
      }
      if (skillsStickyRef.current && skillsStickyRef.current.clientHeight > 0) {
        setSkillsStickyHeight(skillsStickyRef.current.clientHeight);
      }
      if (skillsHeaderRef.current && skillsHeaderRef.current.offsetHeight > 0) {
        setSkillsHeaderHeight(skillsHeaderRef.current.offsetHeight);
      }
      if (arsenalStageRef.current && arsenalStageRef.current.clientWidth > 0) {
        setArsenalStageWidth(arsenalStageRef.current.clientWidth);
      }
      if (
        arsenalStickyRef.current &&
        arsenalStickyRef.current.clientHeight > 0
      ) {
        setArsenalStickyHeight(arsenalStickyRef.current.clientHeight);
      }
      if (
        arsenalHeaderRef.current &&
        arsenalHeaderRef.current.offsetHeight > 0
      ) {
        setArsenalHeaderHeight(arsenalHeaderRef.current.offsetHeight);
      }
    };

    updateDimensions();
    const observer = new ResizeObserver(updateDimensions);
    [
      skillsStageRef.current,
      skillsStickyRef.current,
      skillsHeaderRef.current,
      arsenalStageRef.current,
      arsenalStickyRef.current,
      arsenalHeaderRef.current,
    ].forEach((el) => {
      if (el) observer.observe(el);
    });
    window.addEventListener('resize', updateDimensions, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  // Live resize-proof scroll progress for both Technical Skills and My Arsenal tracks
  const skillsProgress = useMotionValue(0);
  const arsenalProgress = useMotionValue(0);

  useEffect(() => {
    const updateAll = () => {
      const vh = window.innerHeight;
      if (skillsTrackRef.current) {
        const rect = skillsTrackRef.current.getBoundingClientRect();
        skillsProgress.set(
          computeScrollTrackProgress(
            rect.top,
            skillsTrackRef.current.offsetHeight,
            vh
          )
        );
      }
      if (arsenalTrackRef.current) {
        const rect = arsenalTrackRef.current.getBoundingClientRect();
        arsenalProgress.set(
          computeScrollTrackProgress(
            rect.top,
            arsenalTrackRef.current.offsetHeight,
            vh
          )
        );
      }
    };

    updateAll();
    window.addEventListener('scroll', updateAll, { passive: true });
    window.addEventListener('resize', updateAll, { passive: true });

    const bodyObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateAll)
        : null;
    if (bodyObserver && document.body) {
      bodyObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', updateAll);
      window.removeEventListener('resize', updateAll);
      bodyObserver?.disconnect();
    };
  }, [skillsProgress, arsenalProgress]);

  const smoothSkillsProgress = useSpring(skillsProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  });

  const skillsLayout = useMemo<CylinderGridLayout>(() => {
    const cols = skillsStageWidth >= 1024 ? 3 : 2;
    const rows = Math.ceil(SKILL_GROUPS.length / cols);
    const gapX =
      skillsStageWidth >= 1536 ? 26 : skillsStageWidth >= 1280 ? 22 : 18;
    const gapY =
      skillsStickyHeight < 640
        ? 12
        : skillsStickyHeight < 740
          ? 16
          : skillsStageWidth >= 1536
            ? 24
            : 20;
    const maxCardWidth = cols === 3 ? 780 : 600;
    const cardWidth = Math.min(
      maxCardWidth,
      Math.max(310, Math.floor((skillsStageWidth - gapX * (cols - 1)) / cols))
    );
    const desiredCardHeight =
      skillsStageWidth >= 1700 ? 284 : skillsStageWidth >= 1280 ? 260 : 236;
    const cardHeight = computeFitCardHeight(
      desiredCardHeight,
      skillsStickyHeight,
      skillsHeaderHeight,
      rows,
      gapY,
      148,
      64
    );
    const radius = Math.min(
      780,
      Math.max(340, Math.round(skillsStageWidth * 0.38))
    );

    return {
      cols,
      cardWidth,
      cardHeight,
      gapX,
      gapY,
      radius,
    };
  }, [skillsStageWidth, skillsStickyHeight, skillsHeaderHeight]);

  const skillsStageHeight =
    skillsLayout.cols === 3
      ? skillsLayout.cardHeight * 2 + skillsLayout.gapY + 16
      : skillsLayout.cardHeight * 3 + skillsLayout.gapY * 2 + 16;

  const smoothArsenalProgress = useSpring(arsenalProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  });

  const arsenalLayout = useMemo<CylinderGridLayout>(() => {
    const cols = arsenalStageWidth >= 1024 ? 5 : 3;
    const rows = Math.ceil(ARSENAL_TOOLS.length / cols);
    const gapX =
      arsenalStageWidth >= 1536 ? 26 : arsenalStageWidth >= 1280 ? 22 : 18;
    const gapY =
      arsenalStickyHeight < 640
        ? 12
        : arsenalStickyHeight < 740
          ? 16
          : arsenalStageWidth >= 1536
            ? 24
            : 20;
    const maxCardWidth = cols === 5 ? 360 : 320;
    const cardWidth = Math.min(
      maxCardWidth,
      Math.max(210, Math.floor((arsenalStageWidth - gapX * (cols - 1)) / cols))
    );
    const desiredCardHeight =
      arsenalStageWidth >= 1700 ? 256 : arsenalStageWidth >= 1280 ? 236 : 216;
    const cardHeight = computeFitCardHeight(
      desiredCardHeight,
      arsenalStickyHeight,
      arsenalHeaderHeight,
      rows,
      gapY,
      148,
      64
    );
    const radius = Math.min(
      780,
      Math.max(330, Math.round(arsenalStageWidth * 0.39))
    );

    return {
      cols,
      cardWidth,
      cardHeight,
      gapX,
      gapY,
      radius,
    };
  }, [arsenalStageWidth, arsenalStickyHeight, arsenalHeaderHeight]);

  const arsenalRows = Math.ceil(ARSENAL_TOOLS.length / arsenalLayout.cols);
  const arsenalStageHeight =
    arsenalRows === 1
      ? arsenalLayout.cardHeight + 130
      : arsenalLayout.cardHeight * arsenalRows +
        arsenalLayout.gapY * (arsenalRows - 1) +
        16;

  return (
    <section id="skills" className="relative z-10 scroll-mt-20 py-20 sm:py-28">
      {/* Part 1 Desktop: Scroll-driven 3D Cylindrical Technical Skills -> 3x2 Grid */}
      <div
        ref={skillsTrackRef}
        data-testid="skills-cylinder-track"
        className="relative hidden md:block md:h-[235vh]"
      >
        <div
          ref={skillsStickyRef}
          className="sticky top-20 flex h-[calc(100vh-5rem)] flex-col justify-center overflow-x-clip py-3"
        >
          <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div ref={skillsHeaderRef} className="text-center">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase lg:text-sm">
                Core Engineering Competencies
              </p>
              <h2 className="mt-2 font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                TECHNICAL SKILL<span className="text-[#EF233C]">S</span>
              </h2>
            </div>

            {/* 3D Cylindrical Stage (flat compositing + per-card perspective prevents Z-buffer slicing) */}
            <div
              ref={skillsStageRef}
              data-testid="skills-cylinder-stage"
              style={{
                height: skillsStageHeight,
              }}
              className="relative mt-5 w-full select-none"
            >
              <div className="relative h-full w-full">
                {SKILL_GROUPS.map((group, index) => (
                  <CylinderSkillCard
                    key={group.id}
                    group={group}
                    index={index}
                    total={SKILL_GROUPS.length}
                    progress={smoothSkillsProgress}
                    layout={skillsLayout}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part 1 Mobile fallback: Clean vertical smoked-black glossy skill cards */}
      <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 md:hidden">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase">
            Core Engineering Competencies
          </p>
          <h2 className="mt-3 font-display text-4xl font-black tracking-tight text-white">
            TECHNICAL SKILL<span className="text-[#EF233C]">S</span>
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="ios-notification-glass overflow-hidden rounded-[30px] p-7"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <div className="relative z-10">
                <h3 className="font-display text-xl font-bold text-white">
                  {group.title}
                </h3>
                <p className="mt-2.5 text-base font-medium text-zinc-200">
                  {group.items.join(' · ')}
                </p>
                <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    style={{ transform: `scaleX(${group.proficiency / 100})` }}
                    className="h-full origin-left rounded-full bg-gradient-to-r from-[#EF233C] via-[#FF4D29] to-[#FF9B71]"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {group.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Part 2 Desktop: Scroll-driven 3D Cylindrical MY ARSENAL -> Unfolding 9-Tile Row */}
      <div
        ref={arsenalTrackRef}
        data-testid="arsenal-cylinder-track"
        className="relative mt-16 hidden md:block md:h-[225vh] lg:mt-20"
      >
        <div
          ref={arsenalStickyRef}
          className="sticky top-20 flex h-[calc(100vh-5rem)] flex-col justify-center overflow-x-clip py-3"
        >
          <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div ref={arsenalHeaderRef} className="text-center">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase lg:text-sm">
                Daily Platforms &amp; Hardware Stack
              </p>
              <h3 className="mt-2 font-display text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                MY ARSENA<span className="text-[#EF233C]">L</span>
              </h3>
            </div>

            {/* 3D Cylindrical Arsenal Stage (flat compositing + per-card perspective prevents Z-buffer slicing) */}
            <div
              ref={arsenalStageRef}
              data-testid="arsenal-cylinder-stage"
              style={{
                height: arsenalStageHeight,
              }}
              className="relative mt-5 w-full select-none"
            >
              <div className="relative h-full w-full">
                {ARSENAL_TOOLS.map((tool, idx) => (
                  <CylinderArsenalCard
                    key={tool.id}
                    tool={tool}
                    index={idx}
                    total={ARSENAL_TOOLS.length}
                    progress={smoothArsenalProgress}
                    layout={arsenalLayout}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2 Mobile fallback: Clean 3-column glossy obsidian tool tiles */}
      <div className="mx-auto mt-20 w-full max-w-[2400px] px-5 sm:px-8 md:hidden">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase">
            Daily Platforms &amp; Hardware Stack
          </p>
          <h3 className="mt-3 font-display text-3xl font-black tracking-tight text-white">
            MY ARSENA<span className="text-[#EF233C]">L</span>
          </h3>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {ARSENAL_TOOLS.map((tool) => (
            <div
              key={tool.id}
              className="ios-notification-glass flex flex-col items-center justify-center overflow-hidden rounded-[26px] px-4 py-6 text-center"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <div className="relative z-10 flex flex-col items-center">
                <div className="ios-gloss-icon flex h-14 w-14 items-center justify-center rounded-[16px] font-display text-base font-black tracking-tight text-white">
                  {tool.code}
                </div>
                <p className="mt-3.5 font-display text-sm font-bold text-white">
                  {tool.name}
                </p>
                <p className="mt-1 text-xs leading-tight text-zinc-400">
                  {tool.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
