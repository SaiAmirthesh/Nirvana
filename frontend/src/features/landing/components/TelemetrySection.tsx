import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Activity } from 'lucide-react';
import { HudFrame, RevealBlock, StaggerGroup, StaggerItem, useLandingScroll } from './MotionPrimitives';

export const TelemetrySection: React.FC = () => {
  const scrollRoot = useLandingScroll();

  return (
    <section
      id="telemetry"
      className="w-screen h-screen snap-start snap-always shrink-0 flex flex-col justify-center border-0 bg-[#08090f] select-none overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* LEFT COLUMN: Technical Narrative */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-left">
          <RevealBlock direction="up" delay={0}>
            <span className="text-xs font-mono tracking-widest text-sky-400 uppercase">
              REAL-TIME DATA FABRIC
            </span>
          </RevealBlock>
          <RevealBlock direction="up" delay={0.07}>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1.5 leading-tight">
              2Hz Telemetry Engine &amp; Multi-Screen SSE Hub
            </h2>
          </RevealBlock>
          <RevealBlock direction="up" delay={0.14}>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2.5 leading-relaxed max-w-xl">
              Eliminating client polling completely. A persistent Server-Sent Events stream pushes 500ms kinematic GPS breadcrumbs, live agent thought traces, and automatic failover events across all screens simultaneously.
            </p>
          </RevealBlock>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
            <StaggerItem>
              <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/70 text-xs h-full">
                <div className="flex items-center gap-2 mb-1.5">
                  <Activity className="h-4 w-4 text-sky-400" />
                  <span className="font-mono text-zinc-100 font-bold">500ms Vehicle Kinematics</span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Smoothly interpolates heading bearings, speed variations, and remaining road meters along active OSRM polylines.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/70 text-xs h-full">
                <div className="flex items-center gap-2 mb-1.5">
                  <Terminal className="h-4 w-4 text-purple-400" />
                  <span className="font-mono text-zinc-100 font-bold">100% Agent Explainability</span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Streams StateGraph thought traces (<code className="text-sky-300">triageNode</code>, <code className="text-sky-300">decisionNode</code>) directly to the operator&apos;s timeline in real time.
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>

        {/* RIGHT COLUMN: SSE Multi-Screen Fanout HUD */}
        <RevealBlock direction="left" delay={0.12} className="w-full lg:w-1/2 flex items-center justify-center">
          <HudFrame title="Universal SSE Hub Broadcast" badge="2Hz Live Engine" accent="emerald">
            <svg viewBox="0 0 480 236" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <filter id="sseGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Central SSE HUB Node */}
              <g transform="translate(88, 118)">
                <circle r="48" fill="none" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="3 4" opacity="0.45">
                  <animate attributeName="r" values="36;56;36" dur="2.8s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.65;0.05;0.65" dur="2.8s" repeatCount="indefinite" />
                </circle>
                <circle r="36" fill="#082f49" stroke="#38bdf8" strokeWidth="2" filter="url(#sseGlow)" />
                <text y="-7" fill="#7dd3fc" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">NIRVANA</text>
                <text y="6" fill="#ffffff" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">SSE HUB</text>
                <text y="20" fill="#38bdf8" fontSize="7.5" textAnchor="middle" fontFamily="monospace">/api/events</text>
              </g>

              {/* Animated Fanout Paths */}
              <motion.path
                d="M 124 100 C 200 54, 240 44, 316 44"
                fill="none"
                stroke="#0284c7"
                strokeWidth="2.2"
                strokeDasharray="5 4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ root: scrollRoot, once: false, amount: 0.3 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
              <motion.path
                d="M 126 118 L 316 118"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.2"
                strokeDasharray="5 4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ root: scrollRoot, once: false, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
              />
              <motion.path
                d="M 124 136 C 200 182, 240 192, 316 192"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.2"
                strokeDasharray="5 4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ root: scrollRoot, once: false, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              />

              {/* Animated Data Packets */}
              <circle r="4" fill="#38bdf8" filter="url(#sseGlow)">
                <animateMotion path="M 124 100 C 200 54, 240 44, 316 44" dur="1.8s" repeatCount="indefinite" />
              </circle>
              <circle r="4" fill="#38bdf8" filter="url(#sseGlow)">
                <animateMotion path="M 126 118 L 316 118" dur="1.6s" repeatCount="indefinite" />
              </circle>
              <circle r="4" fill="#10b981" filter="url(#sseGlow)">
                <animateMotion path="M 124 136 C 200 182, 240 192, 316 192" dur="2.0s" repeatCount="indefinite" />
              </circle>

              {/* CONSUMER 1: EOC Console */}
              <g transform="translate(322, 22)">
                <rect width="144" height="44" rx="8" fill="#0f172a" stroke="#0284c7" strokeWidth="1.2" />
                <circle cx="14" cy="22" r="3.5" fill="#38bdf8" />
                <text x="24" y="19" fill="#f8fafc" fontSize="9" fontWeight="bold" fontFamily="monospace">EOC CONSOLE</text>
                <text x="24" y="32" fill="#7dd3fc" fontSize="8" fontFamily="monospace">MapCN Vector Map</text>
              </g>

              {/* CONSUMER 2: In-Cab MDT */}
              <g transform="translate(322, 96)">
                <rect width="144" height="44" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
                <circle cx="14" cy="22" r="3.5" fill="#38bdf8" />
                <text x="24" y="19" fill="#f8fafc" fontSize="9" fontWeight="bold" fontFamily="monospace">IN-CAB MDT</text>
                <text x="24" y="32" fill="#7dd3fc" fontSize="8" fontFamily="monospace">Turn-by-Turn GPS</text>
              </g>

              {/* CONSUMER 3: Public Tracker */}
              <g transform="translate(322, 170)">
                <rect width="144" height="44" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.2" />
                <circle cx="14" cy="22" r="3.5" fill="#10b981" />
                <text x="24" y="19" fill="#f8fafc" fontSize="9" fontWeight="bold" fontFamily="monospace">PUBLIC TRACKER</text>
                <text x="24" y="32" fill="#34d399" fontSize="8" fontFamily="monospace">Live ETA Webhook</text>
              </g>
            </svg>

            {/* Live SSE Event Ticker */}
            <div className="mt-3 rounded-lg bg-zinc-900/90 border border-zinc-800/80 px-3 py-2 flex items-center justify-between text-[10px] font-mono">
              <span className="text-emerald-400 truncate">
                event: telemetry_tick · UNIT_04 · 142° · 68 km/h · ETA 02:41
              </span>
              <span className="text-zinc-500 shrink-0 ml-2">500ms</span>
            </div>
          </HudFrame>
        </RevealBlock>
      </div>
    </section>
  );
};
