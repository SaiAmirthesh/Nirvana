import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Globe, GitBranch, Radio, ShieldCheck, Layers } from 'lucide-react';
import { HudFrame, RevealBlock, StaggerGroup, StaggerItem, useLandingScroll } from './MotionPrimitives';

const NODES_DATA = [
  {
    code: '01_TRIAGE',
    short: 'TRIAGE',
    name: 'Triage Node',
    latency: '280ms',
    icon: Cpu,
    desc: 'Groq LPU (Llama-3.3 70B) extracts raw text/audio into strict Zod schemas.',
    payload: 'severity: CRITICAL | gear: [heavy_rescue, als]',
  },
  {
    code: '02_SPATIAL',
    short: 'H3-HEX',
    name: 'Spatial Pruner',
    latency: '< 1ms',
    icon: Layers,
    desc: 'Uber H3 Res-7 hex indexing prunes 500 units to top 5 candidates.',
    payload: 'ring_k: 2 | pruned: 500 -> 5 units (0.8ms)',
  },
  {
    code: '03_ROUTING',
    short: 'OSRM',
    name: 'OSRM Routing',
    latency: '35ms',
    icon: Globe,
    desc: 'Calculates physical street turns, duration, and GeoJSON road polylines.',
    payload: 'route_eta: 186s | turns: 14 | bridge_ok: true',
  },
  {
    code: '04_DECISION',
    short: 'MATRIX',
    name: 'Decision Matrix',
    latency: '< 2ms',
    icon: ShieldCheck,
    desc: '50% Capability + 35% ETA + 15% Speed composite utility scorer.',
    payload: 'score: 0.964 | primary: UNIT_04 | backup: UNIT_11',
  },
  {
    code: '05_BRANCH',
    short: 'FALLBACK',
    name: 'Contingency',
    latency: '15ms',
    icon: GitBranch,
    desc: 'Autonomous cross-district fallback if primary units are committed.',
    payload: 'mutual_aid: DISTRICT_B | reroute: active',
  },
  {
    code: '06_COMMIT',
    short: '2HZ SSE',
    name: 'Telemetry Hub',
    latency: '< 5ms',
    icon: Radio,
    desc: 'Locks unit, records route, and broadcasts 2Hz SSE events.',
    payload: 'stream: /api/events | interval: 500ms',
  },
];

const GRAPH_POSITIONS = [
  { x: 54, y: 92 },
  { x: 144, y: 92 },
  { x: 234, y: 92 },
  { x: 324, y: 92 },
  { x: 279, y: 196 }, // 05_BRANCH fallback loop below
  { x: 426, y: 92 },
];

export const ArchitectureSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const scrollRoot = useLandingScroll();
  const activeNode = NODES_DATA[activeIdx];

  return (
    <section
      id="architecture"
      className="w-screen h-screen snap-start snap-always shrink-0 flex flex-col justify-center border-0 bg-[#07080c] select-none overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* LEFT COLUMN: Interactive 6-Node LangGraph StateGraph HUD */}
        <RevealBlock direction="right" delay={0.08} className="w-full lg:w-1/2 flex items-center justify-center">
          <HudFrame title="LangGraph StateGraph Topology" badge="6 Observable Nodes" accent="sky">
            <svg viewBox="0 0 480 245" className="w-full h-auto overflow-visible" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <filter id="nodeGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0284c7" />
                  <stop offset="75%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>

              {/* Subtle Blueprint Grid */}
              <pattern id="archGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#18181b" strokeWidth="0.7" />
              </pattern>
              <rect width="480" height="245" rx="8" fill="url(#archGrid)" opacity="0.7" />

              {/* Main DAG Path */}
              <motion.path
                d="M 54 92 L 426 92"
                fill="none"
                stroke="url(#pipeGrad)"
                strokeWidth="2.5"
                strokeDasharray="5 4"
                initial={{ pathLength: 0, opacity: 0.3 }}
                whileInView={{ pathLength: 1, opacity: 0.9 }}
                viewport={{ root: scrollRoot, once: false, amount: 0.3 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />

              {/* Contingency Loop Path (04 -> 05 -> 03) */}
              <motion.path
                d="M 324 114 L 324 176 Q 324 196 304 196 L 254 196 Q 234 196 234 176 L 234 114"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.8"
                strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0.2 }}
                whileInView={{ pathLength: 1, opacity: 0.75 }}
                viewport={{ root: scrollRoot, once: false, amount: 0.3 }}
                transition={{ duration: 1.1, delay: 0.2, ease: 'easeOut' }}
              />

              {/* Animated Data Packet */}
              <circle r="4.5" fill="#38bdf8" filter="url(#nodeGlow)">
                <animateMotion path="M 54 92 L 426 92" dur="2.6s" repeatCount="indefinite" />
              </circle>

              {/* Interactive Nodes */}
              {NODES_DATA.map((node, idx) => {
                const pos = GRAPH_POSITIONS[idx];
                const isSelected = activeIdx === idx;
                const isCommit = idx === 5;
                const isBranch = idx === 4;
                const strokeColor = isCommit ? '#10b981' : isBranch ? '#f59e0b' : '#38bdf8';
                const fillColor = isCommit ? '#064e3b' : isBranch ? '#451a03' : '#0c4a6e';

                return (
                  <g
                    key={node.code}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle
                        r="31"
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                        opacity="0.8"
                      >
                        <animateTransform
                          attributeName="transform"
                          type="rotate"
                          from="0 0 0"
                          to="360 0 0"
                          dur="8s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}

                    <circle
                      r={isBranch ? 22 : 24}
                      fill={fillColor}
                      stroke={strokeColor}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                      filter={isSelected ? 'url(#nodeGlow)' : undefined}
                    />
                    <text
                      y="3"
                      fill="#f8fafc"
                      fontSize="8.5"
                      fontWeight="bold"
                      textAnchor="middle"
                      fontFamily="monospace"
                    >
                      {node.short}
                    </text>
                    <text
                      y={isBranch ? 36 : -32}
                      fill={strokeColor}
                      fontSize="8"
                      fontWeight="bold"
                      textAnchor="middle"
                      fontFamily="monospace"
                    >
                      {node.latency}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Live Selected Node State Readout */}
            <div className="mt-3 rounded-lg bg-zinc-900/80 border border-zinc-800/80 px-3 py-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] font-mono font-bold text-sky-400 shrink-0">
                  {activeNode.code}
                </span>
                <span className="text-[10px] font-mono text-zinc-400 truncate">
                  {activeNode.payload}
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 shrink-0">
                {activeNode.latency}
              </span>
            </div>
          </HudFrame>
        </RevealBlock>

        {/* RIGHT COLUMN: Section Header & 6 Interactive Node Cards */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-left">
          <RevealBlock direction="up" delay={0}>
            <span className="text-xs font-mono tracking-widest text-sky-400 uppercase">
              AGENTIC WORKFLOW TOPOLOGY
            </span>
          </RevealBlock>
          <RevealBlock direction="up" delay={0.07}>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1.5 leading-tight">
              6-Node LangGraph StateGraph Architecture
            </h2>
          </RevealBlock>
          <RevealBlock direction="up" delay={0.14}>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed max-w-xl">
              Every emergency is processed through a deterministic DAG with typed Zod state boundaries, sub-millisecond pruning, and automated mutual-aid fallback.
            </p>
          </RevealBlock>

          <StaggerGroup className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-5">
            {NODES_DATA.map((node, idx) => {
              const Icon = node.icon;
              const isSelected = activeIdx === idx;
              return (
                <StaggerItem key={node.code}>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`w-full h-full text-left p-3 rounded-xl transition-all duration-200 cursor-pointer border ${
                      isSelected
                        ? 'bg-sky-950/35 border-sky-500/40 shadow-[0_0_20px_-5px_rgba(56,189,248,0.25)]'
                        : 'bg-zinc-900/40 border-zinc-800/60 hover:bg-zinc-900/70'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
                      <span className="inline-flex items-center gap-1 text-sky-400 font-bold">
                        <Icon className="h-3 w-3" />
                        {node.code}
                      </span>
                      <span className="text-emerald-400">{node.latency}</span>
                    </div>
                    <h4 className="text-xs font-bold text-white mb-0.5">{node.name}</h4>
                    <p className="text-[10px] text-zinc-400 leading-snug">{node.desc}</p>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
};
