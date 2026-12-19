import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Zap } from 'lucide-react';
import { HudFrame, RevealBlock, StaggerGroup, StaggerItem, useLandingScroll } from './MotionPrimitives';

const LEGACY_STAGES = [
  { label: 'Call Intake & Queue', duration: '1.5m', pct: 26, color: 'from-rose-900/90 to-rose-700/80' },
  { label: 'Verbal Radio Relay', duration: '2.0m', pct: 34, color: 'from-rose-800/90 to-rose-600/80' },
  { label: 'Manual Unit Lookup', duration: '2.3m', pct: 37, color: 'from-rose-700/90 to-rose-500/80' },
];

export const ComparisonSection: React.FC = () => {
  const scrollRoot = useLandingScroll();

  return (
    <section
      id="comparison"
      className="w-screen h-screen snap-start snap-always shrink-0 flex flex-col justify-center border-0 bg-[#08090e] select-none overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* LEFT COLUMN: Narrative & Architecture Breakdown */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-left">
          <RevealBlock direction="up" delay={0}>
            <span className="text-xs font-mono tracking-widest text-sky-400 uppercase">
              OPERATIONAL ARCHITECTURE
            </span>
          </RevealBlock>
          <RevealBlock direction="up" delay={0.07}>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1.5 leading-tight">
              Why Legacy Emergency CAD Fails in Critical Minutes
            </h2>
          </RevealBlock>
          <RevealBlock direction="up" delay={0.14}>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2.5 leading-relaxed max-w-xl">
              In mass casualties or acute trauma, irreversible brain and cardiac hypoxia begins within 4–6 minutes. Legacy CAD relies on fragmented telephone relays, while NIRVANA computes autonomous road dispatch in &lt; 1.5 seconds.
            </p>
          </RevealBlock>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
            <StaggerItem>
              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/20 text-xs text-zinc-400 h-full">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-rose-400 font-bold uppercase">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Traditional CAD
                  </span>
                  <span className="text-[10px] font-mono text-rose-300 bg-rose-950/80 px-2 py-0.5 rounded">
                    3–7 MIN DELAY
                  </span>
                </div>
                <p className="leading-relaxed text-zinc-300 text-[11px]">
                  Fragmented operator queues, verbal telephone chains, and straight-line Euclidean distance errors.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="p-4 rounded-xl bg-sky-950/25 border border-sky-500/25 text-xs text-zinc-300 h-full">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-sky-400 font-bold uppercase">
                    <Zap className="h-3.5 w-3.5" />
                    NIRVANA StateGraph
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded">
                    &lt; 1.5S DISPATCH
                  </span>
                </div>
                <p className="leading-relaxed text-zinc-200 text-[11px]">
                  Autonomous multimodal triage, H3 spatial screening, true street routing, and real-time 2Hz push.
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>

        {/* RIGHT COLUMN: Animated Latency Waterfall HUD */}
        <RevealBlock direction="left" delay={0.12} className="w-full lg:w-1/2 flex items-center justify-center">
          <HudFrame title="Response Latency Waterfall" badge="1.25s vs 5.8 min" accent="sky">
            {/* Time Axis Header */}
            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 mb-3 px-1">
              <span>0:00</span>
              <span>1:30</span>
              <span>3:00</span>
              <span>4:30</span>
              <span className="text-rose-400 font-bold">6:00 HYPOXIA</span>
            </div>

            {/* Legacy CAD Track */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-mono font-bold text-rose-400">LEGACY CAD PIPELINE</span>
                <span className="text-[10px] font-mono text-rose-300/80">Unit Rolls: 5.8 min</span>
              </div>
              <div className="relative h-9 w-full rounded-lg bg-zinc-900/90 border border-zinc-800/80 p-1 flex items-center gap-1 overflow-hidden">
                {LEGACY_STAGES.map((stage, idx) => (
                  <motion.div
                    key={stage.label}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ root: scrollRoot, once: false, amount: 0.3 }}
                    transition={{ duration: 0.55, delay: 0.15 + idx * 0.18, ease: [0.22, 1, 0.36, 1] }}
                    style={{ width: `${stage.pct}%`, transformOrigin: 'left' }}
                    className={`h-full rounded bg-gradient-to-r ${stage.color} flex items-center justify-center px-1.5 overflow-hidden`}
                  >
                    <span className="text-[9px] font-mono text-rose-100 truncate">
                      {stage.label} ({stage.duration})
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* NIRVANA StateGraph Track */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-mono font-bold text-sky-400">NIRVANA STATEGRAPH</span>
                <span className="text-[10px] font-mono text-emerald-400 font-semibold">1.25s Total · 278x Faster</span>
              </div>
              <div className="relative h-10 w-full rounded-lg bg-zinc-900/90 border border-sky-500/30 px-2 flex items-center overflow-hidden">
                {/* Sub-second dispatch burst */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ root: scrollRoot, once: false, amount: 0.3 }}
                  transition={{ duration: 0.35, delay: 0.25, ease: 'easeOut' }}
                  style={{ transformOrigin: 'left' }}
                  className="h-6 w-7 rounded bg-gradient-to-r from-sky-400 to-emerald-400 shadow-[0_0_14px_rgba(56,189,248,0.6)] shrink-0"
                />

                {/* Animated corridor line */}
                <div className="relative flex-1 h-0.5 mx-2 bg-sky-500/20 overflow-hidden rounded-full">
                  <motion.div
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                    className="h-full w-1/2 bg-gradient-to-r from-transparent via-sky-400 to-emerald-400"
                  />
                </div>

                {/* Target Scene Marker */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                  <span className="text-[10px] font-mono font-bold text-emerald-400">DISPATCHED</span>
                </div>
              </div>
            </div>

            {/* Bottom Micro-Metrics */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-zinc-800/70">
              <div className="rounded-lg bg-zinc-900/60 px-2.5 py-2">
                <div className="text-[9px] font-mono text-zinc-500 uppercase">Groq LPU Triage</div>
                <div className="text-xs font-mono font-bold text-sky-400 mt-0.5">280 ms</div>
              </div>
              <div className="rounded-lg bg-zinc-900/60 px-2.5 py-2">
                <div className="text-[9px] font-mono text-zinc-500 uppercase">H3 + OSRM Route</div>
                <div className="text-xs font-mono font-bold text-sky-400 mt-0.5">36 ms</div>
              </div>
              <div className="rounded-lg bg-zinc-900/60 px-2.5 py-2">
                <div className="text-[9px] font-mono text-zinc-500 uppercase">Golden Hour Saved</div>
                <div className="text-xs font-mono font-bold text-emerald-400 mt-0.5">+5.7 min</div>
              </div>
            </div>
          </HudFrame>
        </RevealBlock>
      </div>
    </section>
  );
};
