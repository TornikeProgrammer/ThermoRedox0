import React, { useState } from 'react';
import { Language, TopicData } from '../types/chemistry';
import { UiStrings } from '../data/uiStrings';

interface EnergyDiagramProps {
  topic: TopicData;
  lang: Language;
  strings: UiStrings;
}

type StageKey = 'reactants' | 'transition' | 'products';

export const EnergyDiagram: React.FC<EnergyDiagramProps> = ({
  topic,
  lang,
  strings,
}) => {
  const [showCatalyst, setShowCatalyst] = useState(false);
  const [inspectedStage, setInspectedStage] = useState<StageKey>('transition');

  const profile = topic.energyProfile;
  const isExo = topic.thermalType === 'exothermic';

  // Map 0..100 energy level to SVG Y coordinate (top=36, bottom=270)
  const toY = (level: number) => 270 - (level / 100) * 224;

  const yR = toY(profile.reactantsLevel);
  const yPeak = toY(profile.activationPeak);
  const yCatPeak = toY(profile.catalyzedPeak);
  const yP = toY(profile.productsLevel);

  const activePeakY = showCatalyst ? yCatPeak : yPeak;

  const stageNote = {
    reactants: {
      ka: `საწყისი ნივთიერებები (${profile.reactantsLabel.ka}) ფლობენ თავიანთ საწყის ქიმიურ ენერგიას.`,
      en: `Initial reactants (${profile.reactantsLabel.en}) start with their stored bond energy.`,
    },
    transition: {
      ka: showCatalyst
        ? 'კატალიზატორი ამცირებს აქტივაციის ბარიერს (Ea), რაც რეაქციას უფრო სწრაფსა და ადვილს ხდის.'
        : 'საწყისი ბმების დასასუსტებლად საჭიროა აქტივაციის ბარიერის (Ea) გადალახვა.',
      en: showCatalyst
        ? 'The catalyst lowers the activation barrier (Ea), making the reaction faster without changing the net heat.'
        : 'Molecules must cross the activation barrier (Ea) to begin breaking old bonds and forming new ones.',
    },
    products: {
      ka: isExo
        ? `საბოლოო პროდუქტები (${profile.productsLabel.ka}) უფრო დაბალ ენერგეტიკულ საფეხურზეა — სხვაობა სითბოდ გამოიყო.`
        : `საბოლოო პროდუქტები (${profile.productsLabel.ka}) უფრო მაღალ საფეხურზეა — საჭირო სითბო გარემოდან შეიწოვა.`,
      en: isExo
        ? `Products (${profile.productsLabel.en}) end at a lower energy level — the difference is released as heat.`
        : `Products (${profile.productsLabel.en}) end at a higher energy level — the difference was absorbed as heat.`,
    },
  };

  const heatColor = isExo ? '#D97706' : '#0284C7';
  const heatMarkerId = isExo ? 'heat-arrow-exo' : 'heat-arrow-endo';

  return (
    <section id="diagram" className="scroll-mt-20 border-t border-slate-200 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              {strings.diagramSection.heading}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600">
              {strings.diagramSection.subheading}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowCatalyst((prev) => !prev)}
            aria-pressed={showCatalyst}
            className={`inline-flex min-h-10 max-w-full flex-wrap items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors sm:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
              showCatalyst
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span>{strings.diagramSection.toggleCatalyst}:</span>
            <span className="font-mono-tabular">
              {showCatalyst
                ? strings.diagramSection.catalystActive
                : strings.diagramSection.catalystInactive}
            </span>
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive SVG Diagram Canvas */}
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 text-xs font-medium text-slate-500">
              <span>{topic.shortTitle[lang]}</span>
              <span className={isExo ? 'font-semibold text-amber-800' : 'font-semibold text-sky-800'}>
                {isExo
                  ? strings.diagramSection.heatReleasedLabel
                  : strings.diagramSection.heatAbsorbedLabel}
              </span>
            </div>

            {(() => {
              const xStart = 80;
              const xReactantEnd = 185;
              const xPeak = 305;
              const xProductStart = 425;
              const xEnd = 520;
              const arrowX = 538;

              const pathMain = `M ${xStart} ${yR} L ${xReactantEnd} ${yR} C ${xReactantEnd + 45} ${yR}, ${xPeak - 45} ${yPeak}, ${xPeak} ${yPeak} C ${xPeak + 45} ${yPeak}, ${xProductStart - 45} ${yP}, ${xProductStart} ${yP} L ${xEnd} ${yP}`;
              const pathCat = `M ${xReactantEnd} ${yR} C ${xReactantEnd + 45} ${yR}, ${xPeak - 45} ${yCatPeak}, ${xPeak} ${yCatPeak} C ${xPeak + 45} ${yCatPeak}, ${xProductStart - 45} ${yP}, ${xProductStart} ${yP}`;
              const stagePts: Record<StageKey, { cx: number; cy: number }> = {
                reactants: { cx: (xStart + xReactantEnd) / 2, cy: yR },
                transition: { cx: xPeak, cy: activePeakY },
                products: { cx: (xProductStart + xEnd) / 2, cy: yP },
              };
              const midHeatY = (yR + yP) / 2;

              return (
                <svg
                  viewBox="0 0 720 320"
                  role="img"
                  aria-label={`${strings.diagramSection.heading} — ${topic.shortTitle[lang]}`}
                  data-testid="energy-diagram-svg"
                  className="h-auto w-full select-none overflow-visible"
                >
                  <defs>
                    <marker
                      id="heat-arrow-exo"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706" />
                    </marker>
                    <marker
                      id="heat-arrow-endo"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
                    </marker>
                    <marker
                      id="ea-arrow"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
                    </marker>
                  </defs>

                  {/* Horizontal subtle coordinate gridlines */}
                  {[70, 125, 180, 235].map((yVal) => (
                    <line
                      key={yVal}
                      x1="64"
                      y1={yVal}
                      x2="695"
                      y2={yVal}
                      stroke="#E2E8F0"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  ))}

                  {/* Y & X Axes */}
                  <line x1="64" y1="24" x2="64" y2="282" stroke="#334155" strokeWidth="2" />
                  <line x1="64" y1="282" x2="698" y2="282" stroke="#334155" strokeWidth="2" />

                  {/* Y-Axis Label */}
                  <text
                    x="22"
                    y="155"
                    fill="#334155"
                    fontSize="12"
                    fontWeight="600"
                    textAnchor="middle"
                    transform="rotate(-90 22 155)"
                  >
                    {strings.diagramSection.yAxisLabel}
                  </text>

                  {/* X-Axis Label */}
                  <text
                    x="380"
                    y="307"
                    fill="#334155"
                    fontSize="12"
                    fontWeight="600"
                    textAnchor="middle"
                  >
                    {strings.diagramSection.xAxisLabel}
                  </text>

                  {/* Dashed Reference Levels extending to right-side Heat Arrow */}
                  <line
                    x1={xReactantEnd}
                    y1={yR}
                    x2={arrowX + 12}
                    y2={yR}
                    stroke="#CBD5E1"
                    strokeWidth="1.25"
                    strokeDasharray="5 4"
                  />
                  <line
                    x1={xEnd}
                    y1={yP}
                    x2={arrowX + 12}
                    y2={yP}
                    stroke="#CBD5E1"
                    strokeWidth="1.25"
                    strokeDasharray="5 4"
                  />

                  {/* Catalyzed Path (when enabled) */}
                  {showCatalyst && (
                    <path
                      d={pathCat}
                      fill="none"
                      stroke="#059669"
                      strokeWidth="3"
                      strokeDasharray="7 5"
                    />
                  )}

                  {/* Primary Reaction Energy Curve */}
                  <path
                    d={pathMain}
                    fill="none"
                    stroke={showCatalyst ? '#94A3B8' : '#1D4ED8'}
                    strokeWidth={showCatalyst ? '2.5' : '3.5'}
                    strokeLinecap="round"
                  />

                  {/* Activation Barrier (Ea) Vertical Indicator & Label */}
                  <line
                    x1={xPeak}
                    y1={yR - 4}
                    x2={xPeak}
                    y2={activePeakY + 6}
                    stroke="#475569"
                    strokeWidth="1.5"
                    markerEnd="url(#ea-arrow)"
                  />
                  <text
                    x={xPeak + 10}
                    y={activePeakY + 24}
                    fill="#334155"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {strings.diagramSection.activationBarrier}
                  </text>

                  {/* Heat Released or Absorbed Arrow on Right Side (Zero Overlap) */}
                  <line
                    x1={arrowX}
                    y1={yR}
                    x2={arrowX}
                    y2={yP}
                    stroke={heatColor}
                    strokeWidth="3"
                    markerEnd={`url(#${heatMarkerId})`}
                  />
                  <rect
                    x={arrowX + 12}
                    y={midHeatY - 14}
                    width="162"
                    height="28"
                    rx="6"
                    fill={isExo ? '#FEF3C7' : '#E0F2FE'}
                    stroke={isExo ? '#F59E0B' : '#38BDF8'}
                    strokeWidth="1"
                  />
                  <text
                    x={arrowX + 93}
                    y={midHeatY + 4}
                    fill={isExo ? '#92400E' : '#075985'}
                    fontSize="10.5"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {profile.thermalEffectLabel[lang]}
                  </text>

                  {/* Reactants & Products Labels */}
                  <text
                    x={(xStart + xReactantEnd) / 2}
                    y={yR - 12}
                    fill="#0F172A"
                    fontSize="11.5"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {profile.reactantsLabel[lang]}
                  </text>
                  <text
                    x={(xProductStart + xEnd) / 2}
                    y={yP - 12}
                    fill="#0F172A"
                    fontSize="11.5"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {profile.productsLabel[lang]}
                  </text>

                  {/* Inspected Stage Marker */}
                  <circle
                    cx={stagePts[inspectedStage].cx}
                    cy={stagePts[inspectedStage].cy}
                    r="8"
                    fill="#FFFFFF"
                    stroke="#1D4ED8"
                    strokeWidth="3"
                  />
                </svg>
              );
            })()}
          </div>

          {/* Right Concept & Interactive Stage Inspector */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {strings.diagramSection.inspectStageLabel}
              </h3>
              <div className="mt-3 flex flex-col gap-2">
                {(['reactants', 'transition', 'products'] as StageKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setInspectedStage(key)}
                    aria-pressed={inspectedStage === key}
                    className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:text-sm ${
                      inspectedStage === key
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {strings.diagramSection.stages[key]}
                  </button>
                ))}
              </div>
              <p className="mt-3 rounded-lg bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
                {stageNote[inspectedStage][lang]}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <h4 className="text-xs font-bold text-slate-900">
                {strings.diagramSection.simpleRuleTitle}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {isExo
                  ? strings.diagramSection.simpleRuleExo
                  : strings.diagramSection.simpleRuleEndo}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
