import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import AboutSection from './components/AboutSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import CrimsonWarpCanvas from './components/CrimsonWarpCanvas';
import ExperienceSection from './components/ExperienceSection';
import HeroSection from './components/HeroSection';
import IntroLoader from './components/IntroLoader';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import SkillsAndArsenalSection from './components/SkillsAndArsenalSection';
import { PROFILE } from './data/resumeData';

function shouldSkipIntro(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  return false;
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntro());
  const [activeSection, setActiveSection] = useState<string>('hero');

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  useEffect(() => {
    const sectionIds = [
      'hero',
      'projects',
      'about',
      'experience',
      'skills',
      'certifications',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050507] text-zinc-100">
      {/* Persistent 3D crimson nebula & scroll-warp canvas */}
      <CrimsonWarpCanvas />

      {/* Futuristic 0–100% cinematic intro preloader */}
      <AnimatePresence>
        {showIntro && <IntroLoader onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {/* Fixed 3-zone top navigation bar */}
      <Navbar activeSection={activeSection} />

      <main className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsAndArsenalSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      {/* Clean, quiet footer */}
      <footer className="relative z-10 border-t border-white/[0.08] bg-black/45 py-9 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[2400px] flex-col items-center justify-between gap-4 px-5 text-sm text-zinc-400 sm:flex-row sm:px-8 lg:px-10 xl:px-12">
          <p>
            © 2026 {PROFILE.fullName} · {PROFILE.title}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.emailHref}
              className="transition-colors hover:text-white"
            >
              {PROFILE.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
