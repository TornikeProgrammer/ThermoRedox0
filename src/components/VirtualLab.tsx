import React, { useEffect, useState } from 'react';
import { Play, RotateCcw, Flame, Snowflake } from 'lucide-react';
import {
  EverydaySubMode,
  Language,
  TopicId,
} from '../types/chemistry';
import { UiStrings } from '../data/uiStrings';
import {
  computeLabSnapshot,
  getBoostLabelKey,
  getLabLogEntries,
} from '../utils/labSimulation';
import { LabApparatusSvg } from './LabApparatusSvg';

interface VirtualLabProps {
  topicId: TopicId;
  lang: Language;
  strings: UiStrings;
}

export const VirtualLab: React.FC<VirtualLabProps> = ({
  topicId,
  lang,
  strings,
}) => {
  const [reagentAmount, setReagentAmount] = useState(3);
  const [catalystOrBoost, setCatalystOrBoost] = useState(false);
  const [everydaySubMode, setEverydaySubMode] = useState<EverydaySubMode>('rusting');
  const [progress, setProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Reset simulation cleanly when user switches active topic
  useEffect(() => {
    setIsRunning(false);
    setProgress(0);
  }, [topicId, everydaySubMode]);

  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsRunning(false);
          return 100;
        }
        const next = Math.min(100, prev + 5);
        if (next === 100) {
          setIsRunning(false);
        }
        return next;
      });
    }, 180);

    return () => window.clearInterval(timer);
  }, [isRunning]);

  const params = {
    topicId,
    reagentAmount,
    catalystOrBoost,
    everydaySubMode,
  };

  const snapshot = computeLabSnapshot(params, progress);
  const allLogs = getLabLogEntries(params);
  const visibleLogs = allLogs.filter((entry) => progress >= entry.threshold);
  const boostLabel = strings.labSection[getBoostLabelKey(topicId, everydaySubMode)];

  const handleStart = () => {
    if (progress >= 100) {
      setProgress(0);
    }
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setProgress(0);
  };

  const isAbsorbed = snapshot.heatDirection === 'absorbed';

  return (
    <section id="lab" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            {strings.labSection.heading}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            {strings.labSection.subheading}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Interactive Stage */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
            <LabApparatusSvg
              topicId={topicId}
              everydaySubMode={everydaySubMode}
              snapshot={snapshot}
              isRunning={isRunning}
              lang={lang}
              strings={strings}
            />

            {/* Live Telemetry Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="text-xs font-medium text-slate-500">
                  {strings.labSection.tempLabel}
                </div>
                <div
                  data-testid="lab-temp-readout"
                  className={`mt-1 font-mono-tabular text-xl font-bold ${
                    isAbsorbed ? 'text-sky-700' : 'text-amber-700'
                  }`}
                >
                  {snapshot.temperatureC.toFixed(1)} °C
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  {strings.labSection.startTempLabel}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="text-xs font-medium text-slate-500">
                  {strings.labSection.progressLabel}
                </div>
                <div
                  data-testid="lab-progress-readout"
                  className="mt-1 font-mono-tabular text-xl font-bold text-slate-900"
                >
                  {snapshot.progress}%
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full bg-blue-700 transition-transform origin-left duration-150"
                    style={{ transform: `scaleX(${snapshot.progress / 100})` }}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="text-xs font-medium text-slate-500">
                  {topicId === 'fuel_cell'
                    ? strings.labSection.voltageLabel
                    : strings.labSection.yieldLabel}
                </div>
                <div className="mt-1 font-mono-tabular text-xl font-bold text-emerald-700">
                  {topicId === 'fuel_cell'
                    ? `${snapshot.voltageV.toFixed(2)} V`
                    : `${snapshot.productYieldPercent}%`}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="text-xs font-medium text-slate-500">
                  {strings.labSection.heatFlowLabel}
                </div>
                <div
                  className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold ${
                    isAbsorbed ? 'text-sky-800' : 'text-amber-800'
                  }`}
                >
                  {isAbsorbed ? (
                    <Snowflake className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {isAbsorbed
                      ? strings.labSection.heatAbsorbedTag
                      : strings.labSection.heatReleasedTag}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Control Deck & Logs */}
          <div className="flex min-w-0 flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <div className="space-y-5">
              {/* Topic 3 Sub-mode Selector */}
              {topicId === 'everyday_redox' && (
                <div>
                  <div className="text-xs font-bold text-slate-700">
                    {strings.labSection.everydayModeLabel}
                  </div>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setEverydaySubMode('rusting')}
                      aria-pressed={everydaySubMode === 'rusting'}
                      className={`min-h-10 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                        everydaySubMode === 'rusting'
                          ? 'border-blue-700 bg-blue-50 text-blue-900'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {strings.labSection.everydayModeRust}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEverydaySubMode('combustion')}
                      aria-pressed={everydaySubMode === 'combustion'}
                      className={`min-h-10 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                        everydaySubMode === 'combustion'
                          ? 'border-blue-700 bg-blue-50 text-blue-900'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {strings.labSection.everydayModeCombustion}
                    </button>
                  </div>
                </div>
              )}

              {/* Reagent Amount Slider */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="reagent-amount-slider"
                    className="text-sm font-semibold text-slate-900"
                  >
                    {strings.labSection.amountLabel}
                  </label>
                  <span className="font-mono-tabular text-sm font-bold text-blue-700">
                    {reagentAmount} {strings.labSection.amountUnit}
                  </span>
                </div>
                <input
                  id="reagent-amount-slider"
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={reagentAmount}
                  onChange={(e) => setReagentAmount(Number(e.target.value))}
                  className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-700"
                />
                <div className="mt-1 flex justify-between font-mono-tabular text-[11px] text-slate-400">
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5</span>
                </div>
              </div>

              {/* Condition / Catalyst Checkbox */}
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 hover:bg-slate-100/80">
                <input
                  type="checkbox"
                  checked={catalystOrBoost}
                  onChange={(e) => setCatalystOrBoost(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                />
                <span className="text-sm font-medium text-slate-800">{boostLabel}</span>
              </label>

              {/* Primary Action Controls */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleStart}
                  disabled={isRunning}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isRunning
                      ? strings.labSection.runningButton
                      : strings.labSection.startButton}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{strings.labSection.resetButton}</span>
                </button>
              </div>
            </div>

            {/* Step-by-Step Observation Log */}
            <div className="border-t border-slate-100 pt-4">
              <h3 className="text-xs font-bold text-slate-900">
                {strings.labSection.logsTitle}
              </h3>
              <div
                data-testid="lab-logs-container"
                className="mt-2.5 space-y-2"
              >
                {visibleLogs.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-500">
                    {strings.labSection.logsEmpty}
                  </p>
                ) : (
                  visibleLogs.map((entry) => (
                    <div
                      key={entry.threshold}
                      className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 text-xs leading-relaxed text-slate-700"
                    >
                      <span className="font-mono-tabular shrink-0 font-semibold text-blue-700">
                        {entry.timeLabel}
                      </span>
                      <span>{entry.message[lang]}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
