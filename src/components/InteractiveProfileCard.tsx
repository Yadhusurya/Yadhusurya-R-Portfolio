import { useState, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Copy,
  Cpu,
  Layers,
  RotateCw,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../data/resumeData';

type DisciplineId = 'analytics' | 'robotics' | 'design';

interface DisciplineMode {
  id: DisciplineId;
  label: string;
  shortLabel: string;
  headline: string;
  summary: string;
  accent: string;
  accentSoft: string;
  metrics: Array<{ label: string; value: string }>;
  stack: string[];
}

const DISCIPLINE_MODES: DisciplineMode[] = [
  {
    id: 'analytics',
    label: 'Data & BI',
    shortLabel: 'BI',
    headline: 'Executive Power BI & SQL Analytics',
    summary:
      'Transforming multi-year retail, quick-commerce, and marketplace datasets into decision-ready Power BI dashboards.',
    accent: '#EF233C',
    accentSoft: 'rgba(239, 35, 60, 0.22)',
    metrics: [
      { label: 'Dashboards', value: '3 Suites' },
      { label: 'Internships', value: '2 Industry' },
      { label: 'Core Tooling', value: 'DAX · SQL' },
    ],
    stack: ['Power BI', 'DAX', 'Power Query', 'SQL', 'Excel'],
  },
  {
    id: 'robotics',
    label: 'Robotics',
    shortLabel: 'ROS',
    headline: 'Autonomous Braking & Sensor Fusion',
    summary:
      'Integrating ROS middleware, Arduino Mega actuation, Radar/IR arrays, and ESP32-CAM vision for real-time obstacle safety.',
    accent: '#FACC15',
    accentSoft: 'rgba(250, 204, 21, 0.2)',
    metrics: [
      { label: 'Controller', value: 'Arduino Mega' },
      { label: 'Vision', value: 'ESP32-CAM' },
      { label: 'Middleware', value: 'ROS Nodes' },
    ],
    stack: ['ROS', 'Arduino Mega', 'ESP32-CAM', 'Radar / IR', 'C++'],
  },
  {
    id: 'design',
    label: 'UI/UX & CS',
    shortLabel: 'UX',
    headline: 'IoT Interfaces & Team Delivery',
    summary:
      'Designing intuitive Smart India Hackathon safety web interfaces backed by strong C, C++, Python, and data structure fundamentals.',
    accent: '#FF6B4A',
    accentSoft: 'rgba(255, 107, 74, 0.2)',
    metrics: [
      { label: 'Academic', value: '8.5 CGPA' },
      { label: 'Showcase', value: 'SIH Web App' },
      { label: 'Credentials', value: '21+ Certs' },
    ],
    stack: ['UI/UX Design', 'Python', 'C / C++', 'Prototyping', 'Team Lead'],
  },
];

function DisciplineVisual({ mode }: { mode: DisciplineId }) {
  if (mode === 'analytics') {
    return (
      <svg
        viewBox="0 0 360 150"
        role="img"
        aria-label="Interactive Power BI sales and profit visual"
        className="h-full w-full"
      >
        {[34, 68, 102, 134].map((y) => (
          <line
            key={y}
            x1="18"
            y1={y}
            x2="342"
            y2={y}
            stroke="rgba(255,255,255,0.06)"
            strokeDasharray="3 4"
          />
        ))}
        {[
          { x: 28, h: 42, color: 'rgba(239,35,60,0.45)', label: 'Q1' },
          { x: 76, h: 64, color: 'rgba(239,35,60,0.65)', label: 'Q2' },
          { x: 124, h: 82, color: 'rgba(250,204,21,0.75)', label: 'Q3' },
          { x: 172, h: 102, color: '#EF233C', label: 'Q4' },
        ].map((bar) => (
          <g key={bar.label}>
            <rect
              x={bar.x}
              y={130 - bar.h}
              width="30"
              height={bar.h}
              rx="5"
              fill={bar.color}
            />
            <text
              x={bar.x + 15}
              y="144"
              textAnchor="middle"
              fill="#A1A1AA"
              fontSize="9"
              fontFamily="var(--font-sans)"
            >
              {bar.label}
            </text>
          </g>
        ))}
        <path
          d="M 43 96 C 72 78, 92 72, 139 54 C 166 44, 182 32, 187 28"
          fill="none"
          stroke="#FDE047"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {[
          [43, 96],
          [91, 70],
          [139, 54],
          [187, 28],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="3.8"
            fill="#0A080C"
            stroke="#FEF08A"
            strokeWidth="2"
          />
        ))}
        {/* Right summary donut */}
        <circle
          cx="286"
          cy="76"
          r="38"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="8"
        />
        <circle
          cx="286"
          cy="76"
          r="38"
          fill="none"
          stroke="#EF233C"
          strokeWidth="8"
          strokeDasharray="156 239"
          strokeLinecap="round"
          transform="rotate(-90 286 76)"
        />
        <circle
          cx="286"
          cy="76"
          r="38"
          fill="none"
          stroke="#FACC15"
          strokeWidth="8"
          strokeDasharray="52 239"
          strokeDashoffset="-162"
          strokeLinecap="round"
          transform="rotate(-90 286 76)"
        />
        <text
          x="286"
          y="74"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="14"
          fontWeight="800"
          fontFamily="var(--font-sans)"
        >
          BI
        </text>
        <text
          x="286"
          y="89"
          textAnchor="middle"
          fill="#A1A1AA"
          fontSize="8"
          fontFamily="var(--font-sans)"
        >
          KPI ENGINE
        </text>
      </svg>
    );
  }

  if (mode === 'robotics') {
    return (
      <svg
        viewBox="0 0 360 150"
        role="img"
        aria-label="Interactive ROS autonomous braking radar and sensor diagram"
        className="h-full w-full"
      >
        <g transform="translate(88, 76)">
          <circle
            r="56"
            fill="rgba(250,204,21,0.05)"
            stroke="rgba(250,204,21,0.32)"
            strokeWidth="1.2"
          />
          <circle
            r="36"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeDasharray="3 4"
          />
          <circle r="18" fill="none" stroke="rgba(255,255,255,0.1)" />
          <g className="animate-radar-sweep">
            <path
              d="M 0 0 L 0 -56 A 56 56 0 0 1 42 -37 Z"
              fill="rgba(250,204,21,0.28)"
            />
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-56"
              stroke="#FACC15"
              strokeWidth="1.8"
            />
          </g>
          <circle cx="24" cy="-18" r="4" fill="#EF233C" />
          <circle
            cx="24"
            cy="-18"
            r="8.5"
            fill="none"
            stroke="#EF233C"
            strokeOpacity="0.6"
          />
          <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
        </g>

        <line
          x1="158"
          y1="40"
          x2="226"
          y2="76"
          stroke="rgba(250,204,21,0.48)"
          strokeWidth="1.4"
        />
        <line
          x1="158"
          y1="76"
          x2="226"
          y2="76"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.4"
        />
        <line
          x1="158"
          y1="112"
          x2="226"
          y2="76"
          stroke="rgba(239,35,60,0.55)"
          strokeWidth="1.4"
        />

        {[
          { y: 26, label: 'RADAR / IR' },
          { y: 62, label: 'ESP32-CAM' },
          { y: 98, label: 'ROS NODE' },
        ].map((node) => (
          <g key={node.label}>
            <rect
              x="160"
              y={node.y}
              width="74"
              height="26"
              rx="6"
              fill="rgba(16,12,18,0.92)"
              stroke="rgba(255,255,255,0.14)"
            />
            <text
              x="197"
              y={node.y + 16}
              textAnchor="middle"
              fill="#E4E4E7"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              {node.label}
            </text>
          </g>
        ))}

        <rect
          x="252"
          y="50"
          width="90"
          height="52"
          rx="8"
          fill="rgba(239,35,60,0.16)"
          stroke="#EF233C"
          strokeWidth="1.4"
        />
        <text
          x="297"
          y="73"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="700"
          fontFamily="var(--font-sans)"
        >
          ARDUINO
        </text>
        <text
          x="297"
          y="88"
          textAnchor="middle"
          fill="#FDE047"
          fontSize="8"
          fontFamily="var(--font-sans)"
        >
          AUTO-BRAKE
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 150"
      role="img"
      aria-label="Interactive Smart India Hackathon UI/UX and core CS visual"
      className="h-full w-full"
    >
      <rect
        x="18"
        y="14"
        width="324"
        height="122"
        rx="10"
        fill="rgba(14,10,16,0.9)"
        stroke="rgba(255,255,255,0.12)"
      />
      <line
        x1="18"
        y1="38"
        x2="342"
        y2="38"
        stroke="rgba(255,255,255,0.08)"
      />
      <circle cx="34" cy="26" r="3.5" fill="#EF233C" />
      <circle cx="46" cy="26" r="3.5" fill="#FACC15" />
      <circle cx="58" cy="26" r="3.5" fill="rgba(255,255,255,0.25)" />
      <text
        x="328"
        y="29"
        textAnchor="end"
        fill="#A1A1AA"
        fontSize="8"
        fontFamily="var(--font-sans)"
      >
        SIH · UI/UX SYSTEM
      </text>

      <rect
        x="32"
        y="50"
        width="136"
        height="72"
        rx="7"
        fill="rgba(239,35,60,0.1)"
        stroke="rgba(239,35,60,0.35)"
      />
      <path
        d="M 76 74 Q 100 60 124 74"
        fill="none"
        stroke="#FACC15"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect
        x="86"
        y="82"
        width="28"
        height="30"
        rx="7"
        fill="rgba(255,255,255,0.1)"
        stroke="#F4F4F5"
        strokeWidth="1.4"
      />

      <rect
        x="182"
        y="50"
        width="146"
        height="32"
        rx="6"
        fill="rgba(255,255,255,0.04)"
        stroke="rgba(255,255,255,0.09)"
      />
      <text
        x="194"
        y="70"
        fill="#FFFFFF"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="var(--font-sans)"
      >
        C · C++ · Python · DSA
      </text>

      <rect
        x="182"
        y="90"
        width="146"
        height="32"
        rx="6"
        fill="rgba(250,204,21,0.08)"
        stroke="rgba(250,204,21,0.3)"
      />
      <text
        x="194"
        y="110"
        fill="#FEF08A"
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-sans)"
      >
        SRIT · 8.5 / 10 CGPA
      </text>
    </svg>
  );
}

export default function InteractiveProfileCard() {
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineId>('analytics');
  const [showDossier, setShowDossier] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 30 });

  const currentMode =
    DISCIPLINE_MODES.find((item) => item.id === activeDiscipline) ??
    DISCIPLINE_MODES[0];

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / Math.max(rect.width, 1);
    const relY = (event.clientY - rect.top) / Math.max(rect.height, 1);
    const rotateY = (relX - 0.5) * 14;
    const rotateX = (0.5 - relY) * 12;
    setTilt({
      rotateX,
      rotateY,
      glowX: Math.round(relX * 100),
      glowY: Math.round(relY * 100),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 30 });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Clipboard fallback when permissions are restricted
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div
      className="perspective-stage w-full max-w-[680px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        data-testid="interactive-profile-card"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }}
        className="crimson-glass-active relative overflow-hidden rounded-2xl p-6 shadow-[0_26px_80px_rgba(239,35,60,0.22)] transition-transform duration-200 ease-out sm:p-7"
      >
        {/* Dynamic pointer-following crimson & gold specular sheen */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(360px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(250, 204, 21, 0.14), rgba(239, 35, 60, 0.12) 40%, transparent 72%)`,
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        />

        {/* Top Identity Bar + Flip Toggle */}
        <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#EF233C]/50 bg-gradient-to-br from-[#EF233C]/30 via-[#150A10] to-[#FACC15]/20 font-display text-lg font-black tracking-wide text-white shadow-[0_0_24px_rgba(239,35,60,0.3)]">
              YR
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-bold text-white">
                {PROFILE.fullName}
              </p>
              <p className="truncate text-xs text-zinc-300">
                B.E. CSE · SRIT Coimbatore
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowDossier((prev) => !prev)}
            aria-pressed={showDossier}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-2xl border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold text-zinc-100 transition-colors hover:border-[#FACC15]/60 hover:bg-[#EF233C]/15 hover:text-white"
          >
            <RotateCw
              className={`h-3.5 w-3.5 text-[#FACC15] transition-transform duration-300 ${
                showDossier ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
            <span>{showDossier ? 'Explore Tracks' : 'Quick Dossier'}</span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          {showDossier ? (
            <motion.div
              key="dossier"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 mt-5 space-y-4"
            >
              <div className="rounded-xl border border-white/10 bg-black/45 p-4">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#FF5266] uppercase">
                  Academic Record
                </p>
                <div className="mt-2.5 space-y-2 text-sm">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-medium text-white">B.E. CSE (SRIT)</span>
                    <span className="font-mono text-xs font-semibold text-[#FDE047]">
                      8.5 / 10.0 CGPA
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-zinc-300">Higher Secondary (HSC II)</span>
                    <span className="font-mono text-xs font-semibold text-zinc-200">
                      87.6%
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/45 p-4">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#FF5266] uppercase">
                  Industry Experience
                </p>
                <ul className="mt-2.5 space-y-2 text-xs text-zinc-300 sm:text-sm">
                  <li className="flex items-center justify-between gap-2">
                    <span className="font-medium text-white">TechnoCovai Software</span>
                    <span className="text-zinc-400">Data Analytics Intern</span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span className="font-medium text-white">Placemantra</span>
                    <span className="text-zinc-400">Data Analytics Intern</span>
                  </li>
                </ul>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/45 px-4 py-3">
                <div className="min-w-0">
                  <p className="text-[11px] text-zinc-400">Direct Contact</p>
                  <p className="truncate font-mono text-xs font-semibold text-white sm:text-sm">
                    {PROFILE.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy Yadhusurya email address"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 text-xs font-semibold text-zinc-100 transition-colors hover:border-[#EF233C]/60 hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="tracks"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 mt-5"
            >
              {/* Separate Curved Discipline Tiles */}
              <div
                role="tablist"
                aria-label="Explore Yadhusurya engineering disciplines"
                className="grid grid-cols-3 gap-2.5"
              >
                {DISCIPLINE_MODES.map((mode) => {
                  const isActive = mode.id === activeDiscipline;
                  const Icon =
                    mode.id === 'analytics'
                      ? BarChart3
                      : mode.id === 'robotics'
                        ? Cpu
                        : Layers;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveDiscipline(mode.id)}
                      className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border px-2.5 py-2.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                        isActive
                          ? '-translate-y-0.5 border-[#FF5266]/80 bg-gradient-to-br from-[#EF233C] to-[#D91632] text-white shadow-[0_6px_22px_rgba(239,35,60,0.48)]'
                          : 'border-white/12 bg-black/50 text-zinc-300 hover:-translate-y-0.5 hover:border-[#EF233C]/55 hover:bg-[#EF233C]/12 hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Visual Stage */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMode.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4"
                >
                  <div className="relative h-40 overflow-hidden rounded-xl border border-white/10 bg-[#08060B] p-2">
                    <div
                      aria-hidden="true"
                      style={{
                        background: `radial-gradient(circle at 75% 25%, ${currentMode.accentSoft}, transparent 68%)`,
                      }}
                      className="pointer-events-none absolute inset-0"
                    />
                    <div className="relative z-10 h-full w-full">
                      <DisciplineVisual mode={currentMode.id} />
                    </div>
                  </div>

                  {/* Active Mode Summary */}
                  <div className="mt-4">
                    <h3 className="font-display text-base font-bold text-white sm:text-lg">
                      {currentMode.headline}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      {currentMode.summary}
                    </p>
                  </div>

                  {/* 3-Column Metrics Strip */}
                  <div className="mt-4 grid grid-cols-3 gap-2.5 border-y border-white/10 py-3.5">
                    {currentMode.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="text-[11px] text-zinc-400">{metric.label}</p>
                        <p className="mt-0.5 font-display text-sm font-bold text-white">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Clean dot-separated stack line */}
                  <p className="mt-3.5 text-xs font-medium text-zinc-300">
                    {currentMode.stack.join(' · ')}
                  </p>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer: Languages + Profile Links */}
        <div className="relative z-10 mt-5 flex flex-col gap-3 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Languages</span>
            <span className="font-medium text-zinc-200">
              {PROFILE.spokenLanguages.join(' · ')}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 min-h-[42px] items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#EF233C]/60 hover:bg-[#EF233C]/15 sm:text-sm whitespace-nowrap"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 min-h-[42px] items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#EF233C]/60 hover:bg-[#EF233C]/15 sm:text-sm whitespace-nowrap"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
