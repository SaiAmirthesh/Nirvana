import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Terminal } from 'lucide-react';
import { Button } from '../../../components/ui/button';

interface HeroSectionProps {
  onLaunchEOC: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HeroSection: React.FC<HeroSectionProps> = ({ onLaunchEOC }) => {
  return (
    <section
      id="overview"
      className="relative w-full h-screen snap-start snap-always shrink-0 flex flex-col justify-end pb-12 sm:pb-16 overflow-hidden bg-[#07080c] select-none"
    >
      {/* 1. Full-Screen Video Background with Reduced Tint */}
      <div className="absolute inset-0 w-full h-full overflow-hidden bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          src="/hero_video.mp4"
          className="w-full h-full object-cover"
        />

        {/* Reduced Tint Overlays: Clear, bright video with subtle readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080c]/90 via-[#07080c]/25 to-black/20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080c]/75 via-[#07080c]/20 to-transparent pointer-events-none" />
      </div>

      {/* 2. Left-Aligned Content Container */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-6 sm:px-12 flex items-end justify-between gap-6 pointer-events-auto">
        <div className="flex flex-col justify-end text-left max-w-3xl">
          {/* Live Telemetry Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-zinc-950/75 backdrop-blur-md border border-sky-500/30 mb-4"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            <span className="text-[11px] font-mono tracking-wider text-sky-300 uppercase">
              Autonomous EOC Dispatch · &lt; 1.5s Decision Latency
            </span>
          </motion.div>

          {/* Main Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] mb-3.5 drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]"
          >
            Zero-Latency Autonomous <br className="hidden sm:inline" />
            Emergency Response.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="text-xs sm:text-sm md:text-base text-zinc-200 max-w-2xl leading-relaxed mb-6 font-normal drop-shadow-[0_1px_10px_rgba(0,0,0,0.9)]"
          >
            NIRVANA eliminates manual 911 dispatch bottlenecks—combining sub-second Groq LPU triage, Uber H3 spatial pruning, turn-by-turn OSRM road routing, and 2Hz live telemetry into one deterministic command loop.
          </motion.p>

          {/* Left-Aligned Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center gap-3"
          >
            <Button
              onClick={onLaunchEOC}
              variant="primary"
              size="lg"
              className="gap-2 text-xs sm:text-sm font-semibold h-10 px-5 bg-sky-500 hover:bg-sky-400 text-white shadow-lg shadow-sky-500/25 border-0 cursor-pointer"
            >
              <span>Sign In to Access EOC</span>
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button
              onClick={() => {
                const el = document.getElementById('architecture');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              variant="outline"
              size="lg"
              className="gap-2 text-xs sm:text-sm h-10 px-4 bg-black/60 backdrop-blur-md text-zinc-200 hover:bg-zinc-900 hover:text-white border border-zinc-700/60 cursor-pointer"
            >
              <Terminal className="h-3.5 w-3.5 text-sky-400" />
              <span>Explore Architecture</span>
            </Button>
          </motion.div>
        </div>

        {/* Subtle Scroll Cue */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          onClick={() => {
            const el = document.getElementById('comparison');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="hidden md:flex flex-col items-center gap-1.5 text-zinc-400 hover:text-sky-400 transition-colors cursor-pointer pb-1"
          aria-label="Scroll to explore"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
};
