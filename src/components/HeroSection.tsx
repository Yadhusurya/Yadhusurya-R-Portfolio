import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_STATS, PROFILE } from '../data/resumeData';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative z-10 scroll-mt-20 pt-32 pb-16 sm:pt-44 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Centered typographic hero floating directly over the crimson warp canvas */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-6xl flex-col items-center text-center"
        >
          <p className="text-sm font-semibold tracking-[0.24em] text-[#FF3B52] uppercase lg:text-base">
            {PROFILE.title}
          </p>

          <h1 className="mt-5 font-display text-[clamp(3.25rem,7.8vw,8.25rem)] font-black leading-[0.94] tracking-tight text-white">
            {PROFILE.displayFirst}
            <span className="text-[#EF233C]"> {PROFILE.displayLast}</span>
          </h1>

          <p className="mt-6 text-base font-medium text-zinc-200 sm:text-xl lg:text-2xl">
            {PROFILE.subtitle}
          </p>

          <p className="mt-5 max-w-4xl text-base leading-relaxed text-zinc-400 sm:text-lg lg:text-xl">
            Engineering interactive Power BI business intelligence, embedded ROS
            autonomous braking systems, and intuitive IoT product interfaces from
            concept to production.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[52px] items-center gap-2.5 rounded-2xl bg-[#EF233C] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(239,35,60,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff2e4c] hover:shadow-[0_0_44px_rgba(239,35,60,0.65)] sm:text-base whitespace-nowrap shrink-0"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[52px] items-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.03] px-8 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-all duration-200 hover:border-[#EF233C]/60 hover:bg-[#EF233C]/10 sm:text-base whitespace-nowrap shrink-0"
            >
              <span>Contact Me</span>
              <ArrowDownRight className="h-4 w-4 text-[#EF233C] sm:h-5 sm:w-5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-9 flex flex-col items-center gap-1.5 text-xs text-zinc-400 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-3.5 sm:text-sm">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>B.E. Computer Science Engineering</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>2 Industry Analytics Internships</span>
          </div>
        </motion.div>

        {/* Full-width 3D Perspective KPI Stats Strip */}
        <div className="perspective-stage mt-16 grid grid-cols-1 gap-6 sm:mt-24 md:grid-cols-3 lg:gap-8">
          {HERO_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 42, rotateX: 22, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="ios-notification-glass group relative overflow-hidden rounded-[28px] p-8 transition-all duration-300 hover:-translate-y-1 lg:p-10"
            >
              {/* Subtle smoked-glass top specular edge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#EF233C]/12 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="relative z-10">
                <div className="flex items-baseline gap-1.5 font-display text-5xl font-black tracking-tight text-white tabular-nums sm:text-6xl xl:text-7xl">
                  <span>{stat.value}</span>
                  <span className="text-2xl font-bold text-[#EF233C] sm:text-3xl xl:text-4xl">
                    {stat.suffix}
                  </span>
                </div>
                <p className="mt-4 text-base font-semibold text-zinc-100 lg:text-lg">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-xs text-zinc-400 sm:text-sm">{stat.context}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle architectural marquee divider */}
      <div
        aria-hidden="true"
        className="mt-16 overflow-hidden border-y border-white/[0.06] bg-black/30 py-4 sm:mt-24"
      >
        <div className="animate-marquee flex w-max items-center gap-12 whitespace-nowrap font-display text-xs font-semibold tracking-[0.22em] text-zinc-400 uppercase lg:text-sm">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10">
              <span>Power BI Analytics</span>
              <span className="text-[#EF233C]">·</span>
              <span>ROS Robotics</span>
              <span className="text-[#EF233C]">·</span>
              <span>Embedded Arduino &amp; ESP32-CAM</span>
              <span className="text-[#EF233C]">·</span>
              <span>UI/UX Systems Design</span>
              <span className="text-[#EF233C]">·</span>
              <span>C / C++ / Python / SQL</span>
              <span className="text-[#EF233C]">·</span>
              <span>Smart India Hackathon</span>
              <span className="text-[#EF233C]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
