import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HudFrame, RevealBlock, StaggerGroup, StaggerItem } from './MotionPrimitives';

const PILLARS_LIST = [
  {
    step: '01',
    short: 'TRIAGE',
    title: 'Understand Emergency',
    tech: 'Groq LPU Llama 3.3',
    desc: 'Zod schemas extracting victims, hazards, and required gear in 280ms.',
    angle: -90,
  },
  {
    step: '02',
    short: 'PRUNE',
    title: 'Prune Candidate Fleet',
    tech: 'Uber H3 Res-7 Hex',
    desc: 'Sub-millisecond screening of 500 units down to top 5 candidates.',
    angle: -18,
  },
  {
    step: '03',
    short: 'ROUTE',
    title: 'Calculate Real Roads',
    tech: 'OSRM Routing Machine',
    desc: 'Physical street maneuvers, siren factors, and turn-by-turn GeoJSON.',
    angle: 54,
  },
  {
    step: '04',
    short: 'DECIDE',
    title: 'Decision Scoring',
    tech: 'Composite Scorer',
    desc: '50% Capability + 35% ETA + 15% Speed locks primary and backup units.',
    angle: 126,
  },
  {
    step: '05',
    short: 'PUSH',
    title: 'Live 2Hz Telemetry',
    tech: 'Server-Sent Events',
    desc: 'Real-time GPS breadcrumbs, explainability stream, and auto-failover.',
    angle: 198,
  },
];

const CX = 240;
const CY = 128;
const R = 88;

export const RuleOfFiveSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activePillar = PILLARS_LIST[activeIdx];

  return (
    <section
      id="rule-of-five"
      className="w-screen h-screen snap-start snap-always shrink-0 flex flex-col justify-center border-0 bg-[#07080c] select-none overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* LEFT COLUMN: Interactive 5-Pillar Orbital Radar HUD */}
        <RevealBlock direction="right" delay={0.08} className="w-full lg:w-1/2 flex items-center justify-center">
          <HudFrame title="The Rule of 5 Architecture" badge="Closed-Loop Execution" accent="sky">
            <svg viewBox="0 0 480 256" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="radarRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0284c7" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
                <filter id="radarGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Concentric Radar Rings */}
              <circle cx={CX} cy={CY} r={R + 18} fill="none" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 5" />
              <circle cx={CX} cy={CY} r={R} fill="none" stroke="#1e293b" strokeWidth="1.5" />
              <circle cx={CX} cy={CY} r={52} fill="none" stroke="#0f172a" strokeWidth="1.5" />

              {/* Rotating Pentagon Orbit */}
              <polygon
                points={PILLARS_LIST.map((p) => {
                  const rad = (p.angle * Math.PI) / 180;
                  return `${CX + R * Math.cos(rad)},${CY + R * Math.sin(rad)}`;
                }).join(' ')}
                fill="none"
                stroke="url(#radarRingGrad)"
                strokeWidth="1.8"
                opacity="0.55"
              >
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from={`0 ${CX} ${CY}`}
                  to={`360 ${CX} ${CY}`}
                  dur="28s"
                  repeatCount="indefinite"
                />
              </polygon>

              {/* Spokes from Core to Nodes */}
              {PILLARS_LIST.map((p, idx) => {
                const rad = (p.angle * Math.PI) / 180;
                const nx = CX + R * Math.cos(rad);
                const ny = CY + R * Math.sin(rad);
                const isSelected = activeIdx === idx;
                return (
                  <line
                    key={p.step}
                    x1={CX}
                    y1={CY}
                    x2={nx}
                    y2={ny}
                    stroke={isSelected ? '#38bdf8' : '#1e293b'}
                    strokeWidth={isSelected ? 2 : 1}
                    strokeDasharray={isSelected ? undefined : '3 3'}
                  />
                );
              })}

              {/* Central Core */}
              <circle cx={CX} cy={CY} r="30" fill="#082f49" stroke="#38bdf8" strokeWidth="1.8" />
              <text x={CX} y={CY - 3} fill="#ffffff" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                NIRVANA
              </text>
              <text x={CX} y={CY + 10} fill="#7dd3fc" fontSize="7.5" textAnchor="middle" fontFamily="monospace">
                STAGE {activePillar.step}
              </text>

              {/* 5 Interactive Orbital Nodes */}
              {PILLARS_LIST.map((p, idx) => {
                const rad = (p.angle * Math.PI) / 180;
                const nx = CX + R * Math.cos(rad);
                const ny = CY + R * Math.sin(rad);
                const isSelected = activeIdx === idx;
                const isLast = idx === 4;
                const accent = isLast ? '#10b981' : '#38bdf8';

                return (
                  <g
                    key={p.step}
                    transform={`translate(${nx}, ${ny})`}
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <motion.circle
                        r="26"
                        fill="none"
                        stroke={accent}
                        strokeWidth="1.5"
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.85 }}
                        transition={{ duration: 0.25 }}
                      />
                    )}
                    <circle
                      r="21"
                      fill={isSelected ? (isLast ? '#064e3b' : '#0c4a6e') : '#0f172a'}
                      stroke={accent}
                      strokeWidth={isSelected ? 2.2 : 1.4}
                      filter={isSelected ? 'url(#radarGlow)' : undefined}
                    />
                    <text y="-2" fill={accent} fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                      {p.step}
                    </text>
                    <text y="8" fill="#f8fafc" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                      {p.short}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-3 rounded-lg bg-zinc-900/80 border border-zinc-800/80 px-3 py-2 flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono font-bold text-sky-400">
                {activePillar.step} // {activePillar.title}
              </span>
              <span className="text-[10px] font-mono text-emerald-400">{activePillar.tech}</span>
            </div>
          </HudFrame>
        </RevealBlock>

        {/* RIGHT COLUMN: Five Pillars Detailed Descriptions */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-left">
          <RevealBlock direction="up" delay={0}>
            <span className="text-xs font-mono tracking-widest text-sky-400 uppercase">
              DESIGN PHILOSOPHY
            </span>
          </RevealBlock>
          <RevealBlock direction="up" delay={0.07}>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1.5 leading-tight">
              The Rule of 5: Five Focused Steps Executed Flawlessly
            </h2>
          </RevealBlock>
          <RevealBlock direction="up" delay={0.14}>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed max-w-xl">
              NIRVANA rejects bloated monolithic systems in favor of 5 mathematical, atomic stages executed with absolute determinism.
            </p>
          </RevealBlock>

          <StaggerGroup className="flex flex-col gap-2 mt-5">
            {PILLARS_LIST.map((pillar, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <StaggerItem key={pillar.step}>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`w-full text-left p-2.5 rounded-xl flex items-center justify-between gap-4 transition-all duration-200 cursor-pointer border ${
                      isSelected
                        ? 'bg-sky-950/35 border-sky-500/40'
                        : 'bg-zinc-900/40 border-zinc-800/60 hover:bg-zinc-900/70'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs font-mono font-bold text-sky-400 bg-sky-950/70 px-2 py-0.5 rounded shrink-0">
                        {pillar.step}
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white leading-none">{pillar.title}</h4>
                        <p className="text-[11px] text-zinc-400 mt-1 truncate">{pillar.desc}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-300 bg-zinc-950/90 border border-zinc-800 px-2 py-1 rounded shrink-0">
                      {pillar.tech}
                    </span>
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
