import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Route, Compass, AlertCircle, CheckCircle2 } from 'lucide-react';
import { HudFrame, RevealBlock, StaggerGroup, StaggerItem, useLandingScroll } from './MotionPrimitives';

export const GeospatialSection: React.FC = () => {
  const [mode, setMode] = useState<'compare' | 'euclidean' | 'osrm'>('compare');
  const scrollRoot = useLandingScroll();

  const showEuclidean = mode === 'compare' || mode === 'euclidean';
  const showOsrm = mode === 'compare' || mode === 'osrm';

  return (
    <section
      id="geospatial"
      className="w-screen h-screen snap-start snap-always shrink-0 flex flex-col justify-center border-0 bg-[#08090f] select-none overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* LEFT COLUMN: Technical Narrative */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-left">
          <RevealBlock direction="up" delay={0}>
            <span className="text-xs font-mono tracking-widest text-sky-400 uppercase">
              GEOSPATIAL PRUNING &amp; ROAD TOPOLOGY
            </span>
          </RevealBlock>
          <RevealBlock direction="up" delay={0.07}>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1.5 leading-tight">
              Why Euclidean Distance Kills in Urban Emergencies
            </h2>
          </RevealBlock>
          <RevealBlock direction="up" delay={0.14}>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2.5 leading-relaxed max-w-xl">
              Legacy CAD picks the &ldquo;closest&rdquo; station as-the-crow-flies using Pythagorean formulas. When rivers, rail yards, or one-way expressways intervene, the straight-line winner is actually trapped 16 minutes away.
            </p>
          </RevealBlock>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
            <StaggerItem>
              <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/70 text-xs h-full">
                <div className="flex items-center gap-2 mb-1.5">
                  <Compass className="h-4 w-4 text-sky-400" />
                  <span className="font-mono text-zinc-100 font-bold">Uber H3 Res-7 Partitioning</span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Screens 500 units in 0.8ms using uniform hexagons with identical neighbor distances, eliminating pole distortion.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/70 text-xs h-full">
                <div className="flex items-center gap-2 mb-1.5">
                  <Route className="h-4 w-4 text-emerald-400" />
                  <span className="font-mono text-zinc-100 font-bold">OSRM Real Road Topology</span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Calculates true street maneuvers, physical bridge crossings, and vehicle siren speed multipliers.
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>

        {/* RIGHT COLUMN: Interactive Euclidean vs. OSRM Tactical Map HUD */}
        <RevealBlock direction="left" delay={0.12} className="w-full lg:w-1/2 flex items-center justify-center">
          <HudFrame title="Euclidean Trap vs. OSRM" badge="H3 + Street Graph" accent="rose">
            {/* Mode Switcher */}
            <div className="flex items-center gap-1.5 mb-3">
              {(
                [
                  { id: 'compare', label: 'Overlay Both' },
                  { id: 'euclidean', label: 'Legacy Trap (16.2m)' },
                  { id: 'osrm', label: 'NIRVANA OSRM (3.1m)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-mono transition-colors cursor-pointer ${
                    mode === tab.id
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                      : 'bg-zinc-900/80 text-zinc-400 border border-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <svg viewBox="0 0 500 260" className="w-full h-auto rounded-lg bg-[#060911]" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="riverChannel" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#082f49" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#0c4a6e" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#082f49" stopOpacity="0.85" />
                </linearGradient>
                <filter id="cyanGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Street Grid */}
              <pattern id="geoGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#141b2d" strokeWidth="1" />
              </pattern>
              <rect width="500" height="260" fill="url(#geoGrid)" />

              {/* Subtle H3 Hexagons around Incident */}
              <g opacity="0.28" stroke="#38bdf8" strokeWidth="1" fill="none">
                <polygon points="385,128 408,141 408,167 385,180 362,167 362,141" />
                <polygon points="385,76 408,89 408,115 385,128 362,115 362,89" />
                <polygon points="339,102 362,115 362,141 339,154 316,141 316,115" />
              </g>

              {/* Impassable River Barrier */}
              <path d="M 225 0 Q 252 78 228 140 T 255 260" fill="none" stroke="url(#riverChannel)" strokeWidth="40" />
              <path d="M 225 0 Q 252 78 228 140 T 255 260" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.45" />
              <text x="242" y="238" fill="#7dd3fc" fontSize="8" opacity="0.65" fontFamily="monospace" transform="rotate(80 242 238)">
                RIVER BARRIER
              </text>

              {/* Highway Bridge (North) */}
              <rect x="206" y="28" width="54" height="14" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1" />
              <text x="233" y="38" fill="#cbd5e1" fontSize="7" textAnchor="middle" fontFamily="monospace">BRIDGE</text>

              {/* Station A Actual Detour Path */}
              {showEuclidean && (
                <g>
                  <motion.path
                    d="M 88 154 L 88 35 L 385 35 L 385 154"
                    fill="none"
                    stroke="#9f1239"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ root: scrollRoot, once: false, amount: 0.3 }}
                    transition={{ duration: 1.0, ease: 'easeOut' }}
                  />
                  {/* Straight-Line Euclidean Fallacy */}
                  <line x1="104" y1="154" x2="368" y2="154" stroke="#f43f5e" strokeWidth="2" strokeDasharray="5 4">
                    <animate attributeName="stroke-dashoffset" from="40" to="0" dur="1.6s" repeatCount="indefinite" />
                  </line>
                  <rect x="148" y="132" width="174" height="16" rx="3" fill="#4c0519" opacity="0.9" />
                  <text x="235" y="143" fill="#fda4af" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    EUCLIDEAN TRAP: 1.8km / 16.2m
                  </text>
                </g>
              )}

              {/* NIRVANA OSRM Route (Station B -> Scene) */}
              {showOsrm && (
                <g>
                  <motion.path
                    d="M 385 44 L 385 142"
                    fill="none"
                    stroke="#0ea5e9"
                    strokeWidth="4.5"
                    filter="url(#cyanGlow)"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ root: scrollRoot, once: false, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                  />
                  <circle r="5" fill="#38bdf8" filter="url(#cyanGlow)">
                    <animateMotion path="M 385 44 L 385 142" dur="2.2s" repeatCount="indefinite" />
                  </circle>
                  <rect x="398" y="76" width="94" height="32" rx="4" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1" />
                  <text x="405" y="90" fill="#38bdf8" fontSize="8" fontWeight="bold" fontFamily="monospace">OSRM WINNER</text>
                  <text x="405" y="101" fill="#a7f3d0" fontSize="8" fontFamily="monospace">ETA: 3.1 MIN</text>
                </g>
              )}

              {/* Station A */}
              <g transform="translate(88, 154)">
                <circle r="15" fill="#881337" stroke="#f43f5e" strokeWidth="2" />
                <text y="3" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">STN A</text>
              </g>

              {/* Station B */}
              <g transform="translate(385, 44)">
                <circle r="15" fill="#065f46" stroke="#10b981" strokeWidth="2" />
                <text y="3" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">STN B</text>
              </g>

              {/* Incident Scene */}
              <g transform="translate(385, 154)">
                <circle r="16" fill="#e11d48" opacity="0.3">
                  <animate attributeName="r" values="14;28;14" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.45;0.05;0.45" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle r="13" fill="#e11d48" stroke="#ffffff" strokeWidth="2" />
                <text y="3" fill="#ffffff" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">SCENE</text>
              </g>
            </svg>

            {/* Bottom Comparison Summary */}
            <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] font-mono">
              <div className="flex items-center gap-2 rounded-lg bg-rose-950/30 border border-rose-500/20 px-2.5 py-1.5 text-rose-300">
                <AlertCircle className="h-3.5 w-3.5 text-rose-400 shrink-0" />
                <span>STN A: 1.8km air → 16.2m road</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-emerald-950/30 border border-emerald-500/20 px-2.5 py-1.5 text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>STN B: 3.2km air → 3.1m road</span>
              </div>
            </div>
          </HudFrame>
        </RevealBlock>
      </div>
    </section>
  );
};
