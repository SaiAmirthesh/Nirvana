import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { LandingScrollProvider } from './MotionPrimitives';
import { LandingNavbar } from './LandingNavbar';
import { HeroSection } from './HeroSection';
import { ArchitectureSection } from './ArchitectureSection';
import { RuleOfFiveSection } from './RuleOfFiveSection';
import { ContactSection } from './ContactSection';

const SECTION_NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: '6 Nodes' },
  { id: 'rule-of-five', label: 'Rule of 5' },
  { id: 'contact', label: 'Repository' },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeSection, setActiveSection] = useState('overview');

  const { scrollYProgress } = useScroll({ container: scrollContainerRef });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { root: container, threshold: 0.2 }
    );

    SECTION_NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <LandingScrollProvider scrollContainerRef={scrollContainerRef}>
      <div
        ref={scrollContainerRef}
        className="h-screen w-full overflow-y-scroll snap-y snap-proximity scroll-smooth bg-[#07080c] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200 overflow-x-hidden relative"
      >
        {/* 1. Spring-Smoothed Blue & Silver Scroll Progress Bar */}
        <div className="fixed top-0 left-0 right-0 h-[3px] bg-zinc-950/80 z-50 pointer-events-none">
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-sky-500 via-slate-200 to-blue-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]"
            style={{ scaleX: smoothProgress }}
          />
        </div>

        {/* Fixed Header Navigation */}
        <LandingNavbar />

        {/* Right-Side Section Rail Indicator */}
        <nav
          aria-label="Section navigation"
          className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
        >
          {SECTION_NAV.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="group flex items-center gap-2.5 cursor-pointer py-0.5"
                aria-label={`Jump to ${item.label}`}
              >
                <span
                  className={`text-[10px] font-mono tracking-wider uppercase transition-all duration-200 ${
                    isActive
                      ? 'opacity-100 text-sky-400 translate-x-0'
                      : 'opacity-0 group-hover:opacity-90 text-slate-400 translate-x-1 group-hover:translate-x-0'
                  }`}
                >
                  {item.label}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-2.5 h-2.5 bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]'
                      : 'w-1.5 h-1.5 bg-slate-600 group-hover:bg-slate-300'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Page 1: Full-Screen Video Hero Section */}
        <HeroSection onLaunchEOC={() => navigate('/login')} />

        {/* Page 2: 6-Node LangGraph StateGraph (Left Text, Right 3D Graph) */}
        <ArchitectureSection />

        {/* Page 3: Rule of Five (Left 3D Pentagon, Right Sequential Rules) */}
        <RuleOfFiveSection />

        {/* Page 4: Open Source Repository Section */}
        <ContactSection />
      </div>
    </LandingScrollProvider>
  );
};
