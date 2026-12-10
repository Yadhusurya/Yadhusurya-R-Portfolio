import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { ACHIEVEMENTS, EDUCATION, PROFILE } from '../data/resumeData';
import InteractiveProfileCard from './InteractiveProfileCard';

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Bio, Education & Achievements (matching 00:19–00:21) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.24em] text-[#FF3B52] uppercase lg:text-sm">
              Profile &amp; Academic Foundation
            </p>
            <h2 className="mt-3 font-display text-4xl font-black leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl">
              ABOUT
              <br />
              YADHUSURY<span className="text-[#EF233C]">A</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-zinc-300 lg:text-lg">
              {PROFILE.summary}
            </p>

            {/* Education Timeline */}
            <div className="mt-10 border-t border-white/10 pt-8">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#FF5266] uppercase lg:text-sm">
                <GraduationCap className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />
                <span>Education</span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {EDUCATION.map((edu, idx) => {
                  const EduIcon = idx === 0 ? GraduationCap : BookOpen;
                  return (
                    <div
                      key={edu.id}
                      className="ios-notification-glass overflow-hidden rounded-[28px] p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-7"
                    >
                      {/* Subtle smoked-glass top specular edge */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      />

                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-3">
                          <div className="ios-gloss-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] text-[#FF4D63]">
                            <EduIcon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <p className="font-mono text-xs font-semibold text-[#FF5266] tabular-nums lg:text-sm">
                            {edu.score}
                          </p>
                        </div>

                        <h3 className="mt-4 font-display text-base font-bold tracking-tight text-white lg:text-lg">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-zinc-200 lg:text-base">
                          {edu.degree}
                        </p>
                        <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 lg:text-sm">
                          {edu.details}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Achievements List */}
            <div className="mt-10 border-t border-white/10 pt-8">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#FF5266] uppercase lg:text-sm">
                <Award className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden="true" />
                <span>Key Achievements</span>
              </div>
              <ul className="mt-4 space-y-3.5">
                {ACHIEVEMENTS.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3.5 text-sm leading-relaxed text-zinc-300 lg:text-base"
                  >
                    <span className="font-mono text-xs font-semibold text-[#EF233C] tabular-nums lg:text-sm">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Interactive 3D Engineering Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:col-span-5 lg:justify-end lg:pt-6"
          >
            <InteractiveProfileCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
