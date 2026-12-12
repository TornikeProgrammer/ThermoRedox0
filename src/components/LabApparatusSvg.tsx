import React from 'react';
import {
  EverydaySubMode,
  LabSnapshot,
  Language,
  TopicId,
} from '../types/chemistry';
import { UiStrings } from '../data/uiStrings';

interface LabApparatusSvgProps {
  topicId: TopicId;
  everydaySubMode: EverydaySubMode;
  snapshot: LabSnapshot;
  isRunning: boolean;
  lang: Language;
  strings: UiStrings;
}

export const LabApparatusSvg: React.FC<LabApparatusSvgProps> = ({
  topicId,
  everydaySubMode,
  snapshot,
  isRunning,
  strings,
}) => {
  const { progress, temperatureC, intensity, voltageV } = snapshot;
  const fraction = progress / 100;

  // Thermometer mercury fill mapped from -18°C .. +95°C
  const clampedTemp = Math.max(-18, Math.min(95, temperatureC));
  const thermoRatio = (clampedTemp + 18) / (95 + 18);
  const mercuryHeight = 14 + thermoRatio * 136;
  const mercuryY = 196 - mercuryHeight;
  const isCold = temperatureC < 12;
  const mercuryColor = isCold ? '#0284C7' : temperatureC > 38 ? '#DC2626' : '#D97706';

  let stageTitle = strings.labSection.stageLabels.flaskTitle;
  if (topicId === 'endothermic') {
    stageTitle = strings.labSection.stageLabels.beakerTitle;
  } else if (topicId === 'everyday_redox') {
    stageTitle =
      everydaySubMode === 'rusting'
        ? strings.labSection.stageLabels.rustTitle
        : strings.labSection.stageLabels.combustionTitle;
  } else if (topicId === 'fuel_cell') {
    stageTitle = strings.labSection.stageLabels.fuelCellTitle;
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-2 pb-2 text-xs font-semibold text-slate-700">
        <span>{stageTitle}</span>
        <span className="font-mono-tabular text-slate-500">{progress}%</span>
      </div>

      <svg
        viewBox="0 0 540 270"
        role="img"
        aria-label={stageTitle}
        data-testid="virtual-lab-svg"
        className="h-auto w-full select-none"
      >
        {/* Subtle lab bench baseline */}
        <rect x="16" y="232" width="508" height="10" rx="3" fill="#E2E8F0" />

        {/* TOPIC 1: EXOTHERMIC FLASK (Mg + 2HCl) */}
        {topicId === 'exothermic' && (
          <g>
            {/* Heat waves radiating outward when warm */}
            {progress > 10 && (
              <g opacity={Math.min(1, 0.25 + intensity * 0.75)} stroke="#D97706" strokeWidth="2" fill="none">
                <path d="M 118 165 Q 106 150 118 135" />
                <path d="M 102 172 Q 90 152 102 132" />
                <path d="M 322 165 Q 334 150 322 135" />
                <path d="M 338 172 Q 350 152 338 132" />
              </g>
            )}

            {/* Liquid inside Erlenmeyer flask */}
            <path
              d="M 155 155 L 285 155 L 303 214 C 305 222 299 230 290 230 L 150 230 C 141 230 135 222 137 214 Z"
              fill={progress > 20 ? '#FEF3C7' : '#E0F2FE'}
              opacity="0.85"
            />

            {/* Magnesium ribbon shrinking as reaction progresses */}
            {progress < 96 && (
              <rect
                x={195 + fraction * 14}
                y="214"
                width={Math.max(4, 52 * (1 - fraction))}
                height="7"
                rx="2"
                fill="#64748B"
              />
            )}

            {/* Rising Hydrogen Bubbles */}
            {progress > 2 && progress < 100 && (
              <g fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.4">
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const cycle = ((progress * 2.5 + i * 17) % 100) / 100;
                  const bx = 185 + ((i * 19) % 70);
                  const by = 212 - cycle * 115;
                  return <circle key={i} cx={bx} cy={by} r={3 + (i % 3)} opacity={1 - cycle * 0.6} />;
                })}
              </g>
            )}

            {/* Flask Glass Outline */}
            <path
              d="M 196 52 L 196 105 L 136 212 C 131 222 138 232 150 232 L 290 232 C 302 232 309 222 304 212 L 244 105 L 244 52"
              fill="none"
              stroke="#334155"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <line x1="188" y1="52" x2="252" y2="52" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />

            <text x="220" y="256" textAnchor="middle" fontSize="12" fontWeight="600" fill="#334155">
              Mg + 2HCl → MgCl₂ + H₂↑
            </text>
          </g>
        )}

        {/* TOPIC 2: ENDOTHERMIC BEAKER (Ba(OH)2·8H2O + 2NH4Cl) */}
        {topicId === 'endothermic' && (
          <g>
            {/* Frost pad under beaker when below 5°C */}
            {temperatureC < 5 && (
              <g>
                <rect x="130" y="224" width="180" height="10" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
                <text x="220" y="218" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">
                  ❄ {temperatureC.toFixed(1)} °C
                </text>
              </g>
            )}

            {/* Inward Heat Absorption Arrows (Surroundings -> Beaker) */}
            {progress > 5 && (
              <g stroke="#0284C7" strokeWidth="2" fill="none">
                <line x1="94" y1="145" x2="132" y2="145" />
                <polyline points="125,140 132,145 125,150" />
                <line x1="346" y1="145" x2="308" y2="145" />
                <polyline points="315,140 308,145 315,150" />
              </g>
            )}

            {/* Mixture turning from white crystals to cold slush */}
            <rect
              x="148"
              y="148"
              width="144"
              height="80"
              rx="4"
              fill={progress > 35 ? '#E0F2FE' : '#F1F5F9'}
            />

            {/* Crystalline solids dissolving */}
            {progress < 85 && (
              <g fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1">
                <polygon points="165,222 178,205 190,222" opacity={1 - fraction * 0.8} />
                <polygon points="205,222 220,202 234,222" opacity={1 - fraction * 0.8} />
                <polygon points="245,222 260,208 272,222" opacity={1 - fraction * 0.8} />
              </g>
            )}

            {/* NH3 faint gas wisps */}
            {progress > 20 && progress < 100 && (
              <g stroke="#64748B" strokeWidth="1.5" fill="none" opacity="0.6">
                <path d="M 190 120 Q 182 100 192 82" />
                <path d="M 225 115 Q 235 95 224 76" />
                <path d="M 255 120 Q 248 102 256 84" />
              </g>
            )}

            {/* Beaker Outline */}
            <path
              d="M 142 90 L 146 226 C 146 230 150 232 154 232 L 286 232 C 290 232 294 230 294 226 L 298 90"
              fill="none"
              stroke="#334155"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <line x1="136" y1="90" x2="304" y2="90" stroke="#334155" strokeWidth="3" strokeLinecap="round" />

            <text x="220" y="256" textAnchor="middle" fontSize="12" fontWeight="600" fill="#334155">
              Ba(OH)₂·8H₂O + 2NH₄Cl → BaCl₂ + 2NH₃↑ + 10H₂O
            </text>
          </g>
        )}

        {/* TOPIC 3A: IRON RUSTING */}
        {topicId === 'everyday_redox' && everydaySubMode === 'rusting' && (
          <g>
            {/* Iron Plate base */}
            <rect x="120" y="135" width="200" height="72" rx="8" fill="#94A3B8" stroke="#475569" strokeWidth="2.5" />

            {/* Growing Rust (Fe2O3) surface layer */}
            <rect
              x="120"
              y="135"
              width="200"
              height={Math.max(0, 72 * fraction)}
              rx="6"
              fill="#B45309"
              opacity={0.25 + fraction * 0.65}
            />

            {/* Oxygen molecules approaching */}
            <g fill="#0284C7" opacity={progress > 0 ? 0.9 : 0.45}>
              <circle cx="155" cy={88 + (isRunning ? (progress % 25) : 0)} r="7" />
              <circle cx="167" cy={88 + (isRunning ? (progress % 25) : 0)} r="7" />
              <circle cx="245" cy={82 + (isRunning ? (progress % 22) : 0)} r="7" />
              <circle cx="257" cy={82 + (isRunning ? (progress % 22) : 0)} r="7" />
            </g>
            <text x="161" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">
              O₂
            </text>
            <text x="251" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">
              O₂
            </text>

            <text x="220" y="176" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
              {fraction > 0.5 ? 'Fe₂O₃ (Rust / ჟანგი)' : 'Fe⁰'}
            </text>

            <text x="220" y="256" textAnchor="middle" fontSize="12" fontWeight="600" fill="#334155">
              4Fe + 3O₂ → 2Fe₂O₃
            </text>
          </g>
        )}

        {/* TOPIC 3B: METHANE COMBUSTION */}
        {topicId === 'everyday_redox' && everydaySubMode === 'combustion' && (
          <g>
            {/* Burner tube */}
            <rect x="200" y="160" width="40" height="72" rx="3" fill="#475569" />
            <rect x="175" y="220" width="90" height="12" rx="4" fill="#334155" />

            {/* Flame active when progress > 0 */}
            {progress > 0 && progress < 100 && (
              <g>
                <path
                  d={`M 200 160 C 188 125 204 82 220 ${68 - intensity * 16} C 236 82 252 125 240 160 Z`}
                  fill="#F59E0B"
                  opacity="0.88"
                />
                <path
                  d={`M 207 160 C 200 138 210 108 220 ${96 - intensity * 10} C 230 108 240 138 233 160 Z`}
                  fill="#2563EB"
                  opacity="0.92"
                />
              </g>
            )}
            {progress === 100 && (
              <path
                d="M 208 160 C 203 142 212 126 220 120 C 228 126 237 142 232 160 Z"
                fill="#3B82F6"
                opacity="0.6"
              />
            )}

            <text x="220" y="256" textAnchor="middle" fontSize="12" fontWeight="600" fill="#334155">
              CH₄ + 2O₂ → CO₂ + 2H₂O
            </text>
          </g>
        )}

        {/* TOPIC 4: HYDROGEN FUEL CELL */}
        {topicId === 'fuel_cell' && (
          <g>
            {/* External Circuit Wire + Lamp */}
            <path
              d="M 155 95 L 155 42 L 285 42 L 285 95"
              fill="none"
              stroke="#334155"
              strokeWidth="3"
            />
            {/* Light Bulb */}
            <circle
              cx="220"
              cy="42"
              r="16"
              fill={voltageV > 0 ? '#FEF08A' : '#F1F5F9'}
              stroke={voltageV > 0 ? '#D97706' : '#64748B'}
              strokeWidth="2.5"
            />
            <text x="220" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">
              {voltageV > 0 ? `${voltageV}V` : '0V'}
            </text>

            {/* Electron flow indicator along wire */}
            {progress > 0 && progress < 100 && (
              <g fill="#1D4ED8">
                <circle cx={165 + ((progress * 3) % 110)} cy="42" r="4" />
                <text x="180" y="28" fontSize="10" fontWeight="700" fill="#1D4ED8">
                  e⁻ →
                </text>
              </g>
            )}

            {/* Anode Chamber (Left) */}
            <rect x="115" y="95" width="85" height="125" rx="6" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
            <text x="157" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E40AF">
              {strings.labSection.stageLabels.anode}
            </text>
            <text x="82" y="158" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E40AF">
              H₂ →
            </text>

            {/* Proton Exchange Membrane (Center) */}
            <rect x="204" y="95" width="32" height="125" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
            <text
              x="220"
              y="160"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#065F46"
              transform="rotate(-90 220 160)"
            >
              H⁺
            </text>

            {/* Cathode Chamber (Right) */}
            <rect x="240" y="95" width="85" height="125" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
            <text x="282" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">
              {strings.labSection.stageLabels.cathode}
            </text>
            <text x="355" y="145" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">
              ← O₂
            </text>

            {/* Pure Water Exhaust */}
            {progress > 15 && (
              <g>
                <circle cx="348" cy="195" r="6" fill="#38BDF8" />
                <text x="356" y="216" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369A1">
                  {strings.labSection.stageLabels.pureWater}
                </text>
              </g>
            )}

            <text x="220" y="256" textAnchor="middle" fontSize="12" fontWeight="600" fill="#334155">
              2H₂ + O₂ → 2H₂O + e⁻
            </text>
          </g>
        )}

        {/* UNIVERSAL THERMOMETER (Right Side) */}
        <g transform="translate(425, 28)">
          {/* Scale Card */}
          <rect x="0" y="0" width="90" height="205" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />

          {/* Thermometer Tube */}
          <rect x="24" y="18" width="14" height="150" rx="7" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
          {/* Mercury / Alcohol Column */}
          <rect
            x="27"
            y={mercuryY}
            width="8"
            height={mercuryHeight}
            rx="4"
            fill={mercuryColor}
          />
          {/* Bulb */}
          <circle cx="31" cy="176" r="13" fill={mercuryColor} stroke="#475569" strokeWidth="1.5" />

          {/* Tick marks */}
          {[40, 80, 120, 155].map((ty) => (
            <line key={ty} x1="42" y1={ty} x2="50" y2={ty} stroke="#94A3B8" strokeWidth="1.5" />
          ))}

          {/* Numeric Temp Readout */}
          <text
            x="64"
            y="108"
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fill={mercuryColor}
            className="font-mono-tabular"
          >
            {temperatureC.toFixed(1)}°
          </text>
          <text x="64" y="124" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748B">
            °C
          </text>
        </g>
      </svg>
    </div>
  );
};
