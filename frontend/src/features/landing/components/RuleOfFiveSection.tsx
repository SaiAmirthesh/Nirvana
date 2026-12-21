import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Cpu, Layers, Globe, ShieldCheck, Radio } from 'lucide-react';
import { RevealBlock, useLandingScroll } from './MotionPrimitives';
import { ScultaModel3D } from './ScultaModel3D';

const PILLARS_LIST = [
  {
    step: '01',
    title: 'Understand Emergency',
    tech: 'Groq LPU · 280ms',
    icon: Cpu,
    desc: 'Zod schemas extract victims, hazards, and required gear from raw multimodal input.',
    details: 'Transforms unstructured 911 audio or text into deterministic typed incident payloads in sub-second time.',
  },
  {
    step: '02',
    title: 'Prune Candidate Fleet',
    tech: 'Uber H3 · < 1ms',
    icon: Layers,
    desc: 'Hexagonal spatial indexing screens 500 fleet units down to the top 5 candidates.',
    details: 'Resolution-7 H3 k-ring partitioning guarantees uniform neighbor distances across the entire city grid.',
  },
  {
    step: '03',
    title: 'Calculate Real Roads',
    tech: 'OSRM · 35ms',
    icon: Globe,
    desc: 'Computes physical street maneuvers, bridge crossings, and turn-by-turn GeoJSON.',
    details: 'Eliminates straight-line Euclidean traps by routing across actual drivable street topology.',
  },
  {
    step: '04',
    title: 'Decision Scoring',
    tech: 'Utility Matrix · < 2ms',
    icon: ShieldCheck,
    desc: '50% Capability + 35% ETA + 15% Speed locks primary and backup apparatus.',
    details: 'Pairs specialized equipment constraints with true travel time to prevent allocation mismatches.',
  },
  {
    step: '05',
    title: 'Commit & Stream',
    tech: 'StateGraph · < 5ms',
    icon: Radio,
    desc: 'Atomically locks unit assignment with explainable thought traces and auto-failover.',
    details: 'Pushes real-time dispatch state and mutual-aid fallbacks directly to command consoles.',
  },
];

export const RuleOfFiveSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollRoot = useLandingScroll();
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    container: scrollRoot,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(PILLARS_LIST.length - 1, Math.max(0, Math.floor(latest * PILLARS_LIST.length)));
    setActiveIdx(idx);
  });

  const activePillar = PILLARS_LIST[activeIdx];
  const ActiveIcon = activePillar.icon;

  return (
    <section
      ref={sectionRef}
      id="rule-of-five"
      className="relative w-full h-[260vh] snap-start bg-[#08090f] select-none"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
        <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-8 pr-6 sm:pr-12 lg:pr-20">
          {/* LEFT COLUMN: Partial 3D Pentagon cropped at left edge; each scroll brings a new node into view */}
          <div className="w-full lg:w-[50%] flex items-center justify-start overflow-hidden">
            <ScultaModel3D
              modelPath="/nirvana_pentagon.glb"
              mode="pentagon"
              scrollProgress={scrollYProgress}
              activeIndex={activeIdx}
              className="h-[440px] sm:h-[580px]"
            />
          </div>

          {/* RIGHT COLUMN: Single Active Rule Focus (updates as you scroll) */}
          <div className="w-full lg:w-[46%] px-6 sm:px-12 lg:px-0 flex flex-col justify-center text-left">
            <RevealBlock direction="up" delay={0}>
              <span className="text-xs font-mono tracking-widest text-sky-400 uppercase">
                THE RULE OF 5
              </span>
            </RevealBlock>

            {/* Step Selector Pills */}
            <div className="flex items-center gap-2 mt-4 mb-5">
              {PILLARS_LIST.map((pillar, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={pillar.step}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`h-8 px-2.5 rounded-lg font-mono text-xs font-bold transition-all duration-300 cursor-pointer border ${
                      isActive
                        ? 'bg-sky-500 text-white border-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.45)]'
                        : 'bg-zinc-900/60 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {pillar.step}
                  </button>
                );
              })}
            </div>

            {/* Active Rule Single Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.step}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="min-h-[230px] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-sky-950/60 border border-sky-500/30 text-sky-400">
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-mono font-bold text-sky-400">
                          RULE {activePillar.step} / 05
                        </span>
                        <span className="text-[11px] font-mono text-slate-300 bg-slate-800/80 px-2 py-0.5 rounded">
                          {activePillar.tech}
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-0.5">
                        {activePillar.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed mt-3">
                    {activePillar.desc}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-2">
                    {activePillar.details}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-2 self-start rounded-lg bg-zinc-900/80 border border-slate-800 px-3 py-2 text-[11px] font-mono text-sky-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  <span>PENTAGON ROTATION: {activeIdx * 72}° LOCKED</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
