import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Flame, Zap, Building2, ShieldAlert, AlertTriangle, ArrowRight } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { StatusPill } from '../../../components/ui/status-pill';
import type { PresetScenario } from '../../../types/api';
import { HudFrame, RevealBlock, StaggerGroup, StaggerItem, useLandingScroll } from './MotionPrimitives';

interface PresetScenariosPartProps {
  onTriggerScenario: (scenarioId: string) => void;
  isLoading?: boolean;
}

const BATCH_2_SCENARIOS: Array<
  PresetScenario & {
    icon: React.ComponentType<{ className?: string }>;
    category: string;
    hazardLabel: string;
    assetLabel: string;
  }
> = [
  {
    id: 'scen_substation_06',
    title: 'High-Voltage Substation Fire',
    category: 'Electrical / Class C',
    icon: Zap,
    locationName: 'Grid Substation 4',
    coordinates: { lat: 12.9892, lng: 77.6124 },
    severity: 'HIGH',
    description: 'Transformer arc flash ignited dielectric oil tank. Water strictly prohibited.',
    expectedType: 'electrical',
    expectedPrimaryCapabilities: ['dry_chemical_extinguisher', 'class_c_rated', 'thermal_imager'],
    hazardLabel: '06: Class-C Electric',
    assetLabel: 'Dry Chem Tender',
  },
  {
    id: 'scen_trench_07',
    title: 'Metro Construction Cave-in',
    category: 'Confined Space USAR',
    icon: Building2,
    locationName: 'Subway Extension Pit',
    coordinates: { lat: 12.9688, lng: 77.5982 },
    severity: 'CRITICAL',
    description: '6-meter excavation wall collapsed. 2 workers buried with unstable soil.',
    expectedType: 'trench_collapse',
    expectedPrimaryCapabilities: ['trench_shoring', 'confined_space', 'air_monitoring'],
    hazardLabel: '07: Trench Collapse',
    assetLabel: 'Heavy Shoring Unit',
  },
  {
    id: 'scen_wildfire_08',
    title: 'Urban Fringe Wildland Fire',
    category: 'Wildland Interface',
    icon: Flame,
    locationName: 'Ridge Boundary Forest',
    coordinates: { lat: 12.9945, lng: 77.5821 },
    severity: 'HIGH',
    description: 'Fast-moving grass fire threatening 15 residential dwellings along hillside.',
    expectedType: 'wildfire',
    expectedPrimaryCapabilities: ['wildland_pump', 'brush_gear', 'foam_eductor'],
    hazardLabel: '08: Wildland Brush',
    assetLabel: 'Wildland Attack',
  },
  {
    id: 'scen_radiation_09',
    title: 'Radiotherapy Source Leak',
    category: 'CBRN / Radiation',
    icon: ShieldAlert,
    locationName: 'Oncology Research Lab',
    coordinates: { lat: 12.9612, lng: 77.6154 },
    severity: 'CRITICAL',
    description: 'Damaged shielding container on medical isotope. Elevated gamma levels detected.',
    expectedType: 'radiological',
    expectedPrimaryCapabilities: ['radiation_detector', 'lead_shielding', 'hazmat_containment'],
    hazardLabel: '09: Gamma Isotope',
    assetLabel: 'CBRN Shielder',
  },
  {
    id: 'scen_aircraft_10',
    title: 'Aircraft Runway Overshoot',
    category: 'ARFF / Aviation Foam',
    icon: AlertTriangle,
    locationName: 'Airfield Runway 09',
    coordinates: { lat: 12.9512, lng: 77.6214 },
    severity: 'CRITICAL',
    description: 'Turboprop collapsed landing gear into gravel runoff. High-octane fuel spill.',
    expectedType: 'aircraft',
    expectedPrimaryCapabilities: ['arff_foam_cannon', 'extrication_tools', 'fire_suppression'],
    hazardLabel: '10: Avgas ARFF Foam',
    assetLabel: 'ARFF Crash Tender',
  },
];

const ROW_Y = [46, 86, 126, 166, 206];

export const PresetScenariosPart2: React.FC<PresetScenariosPartProps> = ({
  onTriggerScenario,
  isLoading,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const scrollRoot = useLandingScroll();
  const activeScen = BATCH_2_SCENARIOS[hoveredIdx];

  return (
    <section
      id="benchmarks-part2"
      className="w-full h-screen snap-start snap-always shrink-0 flex flex-col justify-center border-0 bg-[#07080c] select-none overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* LEFT COLUMN: Capability Matching Matrix HUD */}
        <RevealBlock direction="right" delay={0.08} className="w-full lg:w-1/2 flex items-center justify-center">
          <HudFrame title="Capability Matcher & Mutual Aid" badge="Zero Allocation Mismatch" accent="emerald">
            <svg viewBox="0 0 480 245" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
              <text x="16" y="22" fill="#71717a" fontSize="8.5" fontWeight="bold" fontFamily="monospace">
                INCIDENT HAZARDS
              </text>
              <text x="342" y="22" fill="#71717a" fontSize="8.5" fontWeight="bold" fontFamily="monospace">
                ALLOCATED ASSETS
              </text>

              {BATCH_2_SCENARIOS.map((scen, idx) => {
                const y = ROW_Y[idx];
                const isActive = hoveredIdx === idx;

                return (
                  <g key={scen.id} onMouseEnter={() => setHoveredIdx(idx)} className="cursor-pointer">
                    {/* Left -> Center Path */}
                    <motion.path
                      d={`M 142 ${y + 13} C 185 ${y + 13}, 195 126, 212 126`}
                      fill="none"
                      stroke={isActive ? '#38bdf8' : '#1e293b'}
                      strokeWidth={isActive ? 2.2 : 1.2}
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ root: scrollRoot, once: false, amount: 0.3 }}
                      transition={{ duration: 0.65, delay: idx * 0.06 }}
                    />

                    {/* Center -> Right Path */}
                    <motion.path
                      d={`M 268 126 C 285 126, 295 ${y + 13}, 338 ${y + 13}`}
                      fill="none"
                      stroke={isActive ? '#10b981' : '#1e293b'}
                      strokeWidth={isActive ? 2.2 : 1.2}
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ root: scrollRoot, once: false, amount: 0.3 }}
                      transition={{ duration: 0.65, delay: 0.12 + idx * 0.06 }}
                    />

                    {/* Hazard Box */}
                    <rect
                      x="14"
                      y={y}
                      width="128"
                      height="26"
                      rx="5"
                      fill={isActive ? '#3f121d' : '#18181b'}
                      stroke={isActive ? '#f43f5e' : '#27272a'}
                      strokeWidth="1"
                    />
                    <text
                      x="22"
                      y={y + 16}
                      fill={isActive ? '#fecdd3' : '#a1a1aa'}
                      fontSize="8"
                      fontFamily="monospace"
                    >
                      {scen.hazardLabel}
                    </text>

                    {/* Asset Box */}
                    <rect
                      x="338"
                      y={y}
                      width="128"
                      height="26"
                      rx="5"
                      fill={isActive ? '#064e3b' : '#18181b'}
                      stroke={isActive ? '#10b981' : '#27272a'}
                      strokeWidth="1"
                    />
                    <text
                      x="346"
                      y={y + 16}
                      fill={isActive ? '#a7f3d0' : '#a1a1aa'}
                      fontSize="8"
                      fontFamily="monospace"
                    >
                      {scen.assetLabel}
                    </text>
                  </g>
                );
              })}

              {/* Central Composite Scorer */}
              <g transform="translate(240, 126)">
                <circle r="32" fill="#082f49" stroke="#38bdf8" strokeWidth="2" />
                <text y="-5" fill="#7dd3fc" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  COMPOSITE
                </text>
                <text y="6" fill="#ffffff" fontSize="8.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  SCORER
                </text>
                <text y="18" fill="#34d399" fontSize="7" textAnchor="middle" fontFamily="monospace">
                  100% MATCH
                </text>
              </g>
            </svg>

            <div className="mt-3 rounded-lg bg-zinc-900/90 border border-zinc-800/80 px-3 py-2 flex items-center justify-between text-[10px] font-mono">
              <span className="text-sky-400 truncate">
                {activeScen.expectedPrimaryCapabilities.join(' · ')}
              </span>
              <span className="text-emerald-400 shrink-0 ml-2">VERIFIED</span>
            </div>
          </HudFrame>
        </RevealBlock>

        {/* RIGHT COLUMN: 5 Scenarios Cards + EOC Launch Button */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-left">
          <RevealBlock direction="up" delay={0}>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono tracking-widest text-sky-400 uppercase">
                BENCHMARK CATALOG // PART 2
              </span>
              <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                SCENARIOS 06–10
              </span>
            </div>
          </RevealBlock>

          <RevealBlock direction="up" delay={0.07}>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight mb-1">
              Industrial, CBRN &amp; Aviation Disasters
            </h2>
          </RevealBlock>
          <RevealBlock direction="up" delay={0.14}>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-xl mb-4">
              Tests specialized equipment pairing, hazardous material bans (e.g. water prohibition on Class-C), and cross-trained mutual aid.
            </p>
          </RevealBlock>

          <StaggerGroup className="flex flex-col gap-2">
            {BATCH_2_SCENARIOS.map((scen, idx) => {
              const Icon = scen.icon;
              const isCritical = scen.severity === 'CRITICAL';
              const isActive = hoveredIdx === idx;
              return (
                <StaggerItem key={scen.id}>
                  <div
                    onMouseEnter={() => setHoveredIdx(idx)}
                    className={`rounded-xl p-2.5 flex items-center justify-between gap-3 transition-all duration-200 border ${
                      isActive
                        ? 'bg-sky-950/30 border-sky-500/40'
                        : 'bg-zinc-900/40 border-zinc-800/60 hover:bg-zinc-900/70'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-2 rounded-lg bg-zinc-800/60 text-sky-400 shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-white truncate">{scen.title}</h4>
                          <StatusPill variant={isCritical ? 'critical' : 'warning'}>
                            {scen.severity}
                          </StatusPill>
                        </div>
                        <p className="text-[11px] text-zinc-400 truncate mt-0.5">{scen.description}</p>
                      </div>
                    </div>

                    <Button
                      onClick={() => onTriggerScenario(scen.id)}
                      disabled={isLoading}
                      variant="primary"
                      size="sm"
                      className="h-7 px-2.5 text-[11px] gap-1 bg-sky-600 hover:bg-sky-500 border-0 shadow-none shrink-0 cursor-pointer"
                    >
                      <Play className="h-2.5 w-2.5 fill-current" />
                      <span>Dispatch</span>
                    </Button>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Bottom EOC Command Console Trigger */}
          <RevealBlock direction="up" delay={0.2}>
            <div className="mt-4 pt-3 border-t border-zinc-900/80 flex items-center justify-between">
              <span className="text-xs font-mono text-zinc-400">
                Ready for real-time operations?
              </span>
              <button
                onClick={() => onTriggerScenario('scen_collapse_01')}
                className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-lg shadow-sky-500/20"
              >
                <span>Launch Live EOC Console</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};
