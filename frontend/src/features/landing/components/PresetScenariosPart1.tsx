import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Flame, Droplets, Wind, Car, Building2 } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { StatusPill } from '../../../components/ui/status-pill';
import type { PresetScenario } from '../../../types/api';
import { HudFrame, RevealBlock, StaggerGroup, StaggerItem, useLandingScroll } from './MotionPrimitives';

interface PresetScenariosPartProps {
  onTriggerScenario: (scenarioId: string) => void;
  isLoading?: boolean;
}

const BATCH_1_SCENARIOS: Array<
  PresetScenario & {
    icon: React.ComponentType<{ className?: string }>;
    category: string;
    mapPos: { x: number; y: number };
    stationPos: { x: number; y: number };
    shortTag: string;
    color: string;
  }
> = [
  {
    id: 'scen_collapse_01',
    title: 'Urban Structural Collapse',
    category: 'USAR / Heavy Rescue',
    icon: Building2,
    locationName: '4th Main Industrial Estate',
    coordinates: { lat: 12.9716, lng: 77.5946 },
    severity: 'CRITICAL',
    description: 'Four-story warehouse collapsed. 4 workers trapped under reinforced concrete beams.',
    expectedType: 'structural_collapse',
    expectedPrimaryCapabilities: ['heavy_rescue', 'extrication_tools', 'structural_shoring'],
    mapPos: { x: 210, y: 122 },
    stationPos: { x: 132, y: 74 },
    shortTag: 'INC_01: COLLAPSE',
    color: '#ef4444',
  },
  {
    id: 'scen_hazmat_02',
    title: 'Toxic Chlorine Gas Plume',
    category: 'Hazmat Containment',
    icon: Wind,
    locationName: 'Chemical Tanker Depot',
    coordinates: { lat: 12.9785, lng: 77.5912 },
    severity: 'CRITICAL',
    description: 'Ruptured valve on 10,000L pressurized transport leaking toxic yellow gas cloud.',
    expectedType: 'hazmat',
    expectedPrimaryCapabilities: ['hazmat_containment', 'decontamination', 'chemical_absorbent'],
    mapPos: { x: 348, y: 112 },
    stationPos: { x: 300, y: 68 },
    shortTag: 'INC_02: HAZMAT',
    color: '#f59e0b',
  },
  {
    id: 'scen_fire_03',
    title: '4-Alarm High-Rise Fire',
    category: 'Fire / Aerial Ladder',
    icon: Flame,
    locationName: 'Apex Financial Towers (12th Fl)',
    coordinates: { lat: 12.9654, lng: 77.6012 },
    severity: 'CRITICAL',
    description: 'Electrical fire on 12th floor with thick black smoke trapping occupants.',
    expectedType: 'fire',
    expectedPrimaryCapabilities: ['high_volume_pump', 'aerial_ladder', 'scba_air_pack'],
    mapPos: { x: 288, y: 184 },
    stationPos: { x: 368, y: 174 },
    shortTag: 'INC_03: HIGH-RISE',
    color: '#f97316',
  },
  {
    id: 'scen_flood_04',
    title: 'Flash Flood Submerged Cars',
    category: 'Water / Swiftwater',
    icon: Droplets,
    locationName: 'Underpass Causeway',
    coordinates: { lat: 12.9812, lng: 77.6085 },
    severity: 'HIGH',
    description: 'Monsoon downpour filled underpass to 2.5 meters. 3 passenger cars submerged.',
    expectedType: 'flood',
    expectedPrimaryCapabilities: ['water_rescue', 'inflatable_boat', 'high_ground_clearance'],
    mapPos: { x: 152, y: 178 },
    stationPos: { x: 112, y: 142 },
    shortTag: 'INC_04: FLOOD',
    color: '#38bdf8',
  },
  {
    id: 'scen_mci_05',
    title: 'Multi-Vehicle Highway MCI',
    category: 'MCI / Paramedic ALS',
    icon: Car,
    locationName: 'Ring Road Flyover',
    coordinates: { lat: 12.9554, lng: 77.5854 },
    severity: 'CRITICAL',
    description: 'Bumper-to-bumper pileup with transit bus and chemical truck. Multiple traumas.',
    expectedType: 'mci',
    expectedPrimaryCapabilities: ['advanced_life_support', 'multiple_stretchers', 'triage_kits'],
    mapPos: { x: 242, y: 66 },
    stationPos: { x: 184, y: 48 },
    shortTag: 'INC_05: MCI',
    color: '#e11d48',
  },
];

export const PresetScenariosPart1: React.FC<PresetScenariosPartProps> = ({
  onTriggerScenario,
  isLoading,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const scrollRoot = useLandingScroll();
  const activeScen = BATCH_1_SCENARIOS[hoveredIdx];

  return (
    <section
      id="benchmarks-part1"
      className="w-full h-screen snap-start snap-always shrink-0 flex flex-col justify-center border-0 bg-[#07080c] select-none overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* LEFT COLUMN: 5 Scenario Cards */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-left">
          <RevealBlock direction="up" delay={0}>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono tracking-widest text-sky-400 uppercase">
                BENCHMARK CATALOG // PART 1
              </span>
              <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                SCENARIOS 01–05
              </span>
            </div>
          </RevealBlock>

          <RevealBlock direction="up" delay={0.07}>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight mb-1">
              Structural &amp; Urban Crisis Benchmarks
            </h2>
          </RevealBlock>
          <RevealBlock direction="up" delay={0.14}>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-xl mb-4">
              Test immediate autonomous triage, spatial candidate pruning, and turn-by-turn routing with one click.
            </p>
          </RevealBlock>

          <StaggerGroup className="flex flex-col gap-2">
            {BATCH_1_SCENARIOS.map((scen, idx) => {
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
        </div>

        {/* RIGHT COLUMN: Multi-Incident City Vector Grid HUD */}
        <RevealBlock direction="left" delay={0.12} className="w-full lg:w-1/2 flex items-center justify-center">
          <HudFrame title="Disaster Coordinate Matrix" badge="Metropolitan Grid" accent="sky">
            <svg viewBox="0 0 480 245" className="w-full h-auto rounded-lg bg-[#060911]" xmlns="http://www.w3.org/2000/svg">
              {/* City Grid */}
              <pattern id="cityGrid1" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#141b2d" strokeWidth="1" />
              </pattern>
              <rect width="480" height="245" fill="url(#cityGrid1)" />

              {/* Concentric Radar Rings */}
              <circle cx="240" cy="122" r="76" fill="none" stroke="#1e293b" strokeWidth="1.2" strokeDasharray="5 5" />
              <circle cx="240" cy="122" r="136" fill="none" stroke="#1e293b" strokeWidth="1" strokeDasharray="8 6" />

              {/* Dispatch Corridors & Beacons */}
              {BATCH_1_SCENARIOS.map((scen, idx) => {
                const isActive = hoveredIdx === idx;
                const pathD = `M ${scen.stationPos.x} ${scen.stationPos.y} L ${scen.stationPos.x} ${scen.mapPos.y} L ${scen.mapPos.x} ${scen.mapPos.y}`;

                return (
                  <g key={scen.id} onMouseEnter={() => setHoveredIdx(idx)} className="cursor-pointer">
                    <motion.path
                      d={pathD}
                      fill="none"
                      stroke={isActive ? '#38bdf8' : '#1e293b'}
                      strokeWidth={isActive ? 2.4 : 1.2}
                      strokeDasharray={isActive ? undefined : '3 3'}
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ root: scrollRoot, once: false, amount: 0.3 }}
                      transition={{ duration: 0.7, delay: idx * 0.08 }}
                    />

                    {/* Station Dot */}
                    <circle
                      cx={scen.stationPos.x}
                      cy={scen.stationPos.y}
                      r={isActive ? 5.5 : 4}
                      fill="#0ea5e9"
                    />

                    {/* Incident Pulse */}
                    <g transform={`translate(${scen.mapPos.x}, ${scen.mapPos.y})`}>
                      {isActive && (
                        <circle r="16" fill={scen.color} opacity="0.25">
                          <animate attributeName="r" values="8;20;8" dur="1.8s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.45;0.05;0.45" dur="1.8s" repeatCount="indefinite" />
                        </circle>
                      )}
                      <circle r={isActive ? 7 : 5} fill={scen.color} stroke="#ffffff" strokeWidth={isActive ? 1.5 : 0.8} />
                      {isActive && (
                        <g transform="translate(10, -10)">
                          <rect x="0" y="0" width="110" height="18" rx="3" fill="#090d16" stroke={scen.color} strokeWidth="0.9" />
                          <text x="6" y="12" fill="#f8fafc" fontSize="7.5" fontWeight="bold" fontFamily="monospace">
                            {scen.shortTag}
                          </text>
                        </g>
                      )}
                    </g>
                  </g>
                );
              })}
            </svg>

            <div className="mt-3 rounded-lg bg-zinc-900/90 border border-zinc-800/80 px-3 py-2 flex items-center justify-between text-[10px] font-mono">
              <span className="text-sky-400 truncate">
                {activeScen.locationName} · ({activeScen.coordinates.lat.toFixed(4)}, {activeScen.coordinates.lng.toFixed(4)})
              </span>
              <span className="text-emerald-400 shrink-0 ml-2">5/5 READY</span>
            </div>
          </HudFrame>
        </RevealBlock>
      </div>
    </section>
  );
};
