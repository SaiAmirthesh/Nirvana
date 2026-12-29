import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Cpu, Globe, GitBranch, Radio, ShieldCheck, Layers } from 'lucide-react';
import { RevealBlock, useLandingScroll } from './MotionPrimitives';
import { ScultaModel3D } from './ScultaModel3D';

const NODES_DATA = [
  {
    code: '01_TRIAGE',
    name: 'Triage Node',
    latency: '280ms',
    icon: Cpu,
    desc: 'Groq LPU (Llama-3.3 70B) extracts raw emergency text or audio into strict, validated Zod incident schemas.',
    details: 'Identifies severity tier, victim count, structural or CBRN hazards, and required apparatus capabilities before routing begins.',
    payload: 'severity: CRITICAL | gear: [heavy_rescue, als]',
  },
  {
    code: '02_SPATIAL',
    name: 'Spatial Pruner',
    latency: '< 1ms',
    icon: Layers,
    desc: 'Uber H3 Res-7 hexagonal indexing prunes 500 fleet units down to the top 5 nearest candidates.',
    details: 'Uniform hexagonal k-ring partitioning eliminates pole distortion and narrows the search space in sub-millisecond time.',
    payload: 'ring_k: 2 | pruned: 500 -> 5 candidates',
  },
  {
    code: '03_ROUTING',
    name: 'OSRM Routing',
    latency: '35ms',
    icon: Globe,
    desc: 'Calculates physical street turns, bridge crossings, travel duration, and GeoJSON road polylines.',
    details: 'Replaces naive straight-line distance with real road-graph topology and emergency siren speed multipliers.',
    payload: 'route_eta: 186s | turns: 14 | graph: road_ok',
  },
  {
    code: '04_DECISION',
    name: 'Decision Matrix',
    latency: '< 2ms',
    icon: ShieldCheck,
    desc: 'Weighted composite utility scorer (50% Capability + 35% ETA + 15% Speed) locks the optimal unit.',
    details: 'Guarantees specialized hazard pairing while ranking primary and secondary backup apparatus deterministically.',
    payload: 'score: 0.964 | primary: UNIT_04 | backup: UNIT_11',
  },
  {
    code: '05_BRANCH',
    name: 'Contingency Node',
    latency: '15ms',
    icon: GitBranch,
    desc: 'Autonomous cross-district fallback loop if all primary local units are already committed.',
    details: 'Expands H3 search rings automatically to adjacent mutual-aid districts without human intervention.',
    payload: 'mutual_aid: DISTRICT_B | reroute: standby',
  },
  {
    code: '06_COMMIT',
    name: 'Telemetry Hub',
    latency: '< 5ms',
    icon: Radio,
    desc: 'Atomically locks the dispatched unit, persists route state, and streams live updates to command.',
    details: 'Broadcasts kinematic GPS breadcrumbs and explainable StateGraph decision traces in real time.',
    payload: 'stream: /api/events | state: COMMITTED',
  },
];

export const ArchitectureSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollRoot = useLandingScroll();
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    container: scrollRoot,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(NODES_DATA.length - 1, Math.max(0, Math.floor(latest * NODES_DATA.length)));
    setActiveIdx(idx);
  });

  const activeNode = NODES_DATA[activeIdx];
  const ActiveIcon = activeNode.icon;

  return (
    <section
      ref={sectionRef}
      id="architecture"
      className="relative w-full h-[280vh] snap-start bg-[#07080c] select-none"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
        <div className="max-w-7xl w-full mx-auto px-6 sm:px-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* LEFT COLUMN: Single Active Node Focus (updates as you scroll) */}
          <div className="w-full lg:w-[46%] flex flex-col justify-center text-left">
            <RevealBlock direction="up" delay={0}>
              <span className="text-xs font-mono tracking-widest text-sky-400 uppercase">
                6-NODE LANGGRAPH STATEGRAPH
              </span>
            </RevealBlock>

            {/* Step Selector Pills */}
            <div className="flex items-center gap-2 mt-4 mb-5">
              {NODES_DATA.map((node, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={node.code}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`h-8 px-2.5 rounded-lg font-mono text-xs font-bold transition-all duration-300 cursor-pointer border ${
                      isActive
                        ? 'bg-sky-500 text-white border-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.45)]'
                        : 'bg-zinc-900/60 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Active Node Single Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.code}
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
                          {activeNode.code}
                        </span>
                        <span className="text-[11px] font-mono text-slate-300 bg-slate-800/80 px-2 py-0.5 rounded">
                          {activeNode.latency}
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-0.5">
                        {activeNode.name}
                      </h2>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed mt-3">
                    {activeNode.desc}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-2">
                    {activeNode.details}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-2 self-start rounded-lg bg-zinc-900/80 border border-slate-800 px-3 py-2 text-[11px] font-mono text-sky-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  <span>{activeNode.payload}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: Large Unboxed 3D Graph Focused on One Node at a Time */}
          <div className="w-full lg:w-[54%] flex items-center justify-center relative">
            <ScultaModel3D
              modelPath="/nirvana_graph.glb"
              mode="graph"
              scrollProgress={scrollYProgress}
              activeIndex={activeIdx}
              className="h-[420px] sm:h-[540px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
