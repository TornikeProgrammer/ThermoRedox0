import React from 'react';
import { Flame, Snowflake, ArrowRightLeft } from 'lucide-react';
import { Language, TopicData, TopicId } from '../types/chemistry';
import { UiStrings } from '../data/uiStrings';
import { ChemicalEquation } from './ChemicalEquation';

interface TopicExplorerProps {
  topics: TopicData[];
  activeTopicId: TopicId;
  onSelectTopic: (id: TopicId) => void;
  lang: Language;
  strings: UiStrings;
}

export const TopicExplorer: React.FC<TopicExplorerProps> = ({
  topics,
  activeTopicId,
  onSelectTopic,
  lang,
  strings,
}) => {
  const activeTopic = topics.find((t) => t.id === activeTopicId) ?? topics[0];
  const isEndo = activeTopic.thermalType === 'endothermic';

  return (
    <section id="topics" className="scroll-mt-20 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            {strings.topicsSection.heading}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            {strings.topicsSection.subheading}
          </p>
        </div>

        {/* Interactive 4-Topic Selector */}
        <div
          role="tablist"
          aria-label={strings.topicsSection.heading}
          className="mt-6 grid grid-cols-1 gap-2 rounded-xl border border-slate-200 bg-slate-100 p-1.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {topics.map((topic) => {
            const selected = topic.id === activeTopic.id;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectTopic(topic.id)}
                className={`flex min-h-12 items-center justify-between gap-2 rounded-lg px-4 py-2.5 text-left text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                  selected
                    ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200'
                    : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
                }`}
              >
                <span className="truncate">
                  <span className="mr-1.5 font-mono-tabular text-xs text-blue-700">
                    {topic.number}.
                  </span>
                  {topic.shortTitle[lang]}
                </span>
                {topic.thermalType === 'endothermic' ? (
                  <Snowflake className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
                ) : (
                  <Flame className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Main Academic Topic Card */}
        <article className="mt-6 min-w-0 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-6 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="font-mono-tabular text-blue-700">
                  {activeTopic.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeTopic.reactionName[lang]}</span>
              </div>
              <h3 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl text-balance">
                {activeTopic.title[lang]}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {activeTopic.subtitle[lang]}
              </p>
            </div>

            {/* Dual-coded Thermal Classification Marker (Icon + Explicit Text) */}
            <div
              className={`inline-flex max-w-full items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold sm:shrink-0 sm:whitespace-nowrap ${
                isEndo
                  ? 'border-sky-200 bg-sky-50 text-sky-800'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              {isEndo ? (
                <Snowflake className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
              ) : (
                <Flame className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              )}
              <span>{activeTopic.thermalBadge[lang]}</span>
            </div>
          </div>

          {/* Balanced Equation & Oxidation Numbers */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/80 p-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs font-semibold text-slate-700">
                {strings.topicsSection.equationLabel}
              </span>
              <span className="text-xs text-slate-500">
                {strings.topicsSection.oxidationNote}
              </span>
            </div>
            <div className="mt-4 overflow-x-auto pb-1">
              <ChemicalEquation tokens={activeTopic.equationTokens} showOxidationStates />
            </div>
          </div>

          {/* Criteria 1 & 3: Chemical Process + Thermal Effect */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="min-w-0 space-y-3">
              <h4 className="text-sm font-bold text-slate-900">
                {strings.topicsSection.criteriaLabels.process}
              </h4>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                {activeTopic.processExplanation[lang]}
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {activeTopic.whyEnergyChanges[lang]}
              </p>
            </div>

            <div className="min-w-0 space-y-3 border-t border-slate-100 pt-5 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
              <h4 className="text-sm font-bold text-slate-900">
                {strings.topicsSection.criteriaLabels.thermal}
              </h4>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                {activeTopic.thermalExplanation[lang]}
              </p>

              {/* Redox Summary Grid */}
              <div className="pt-2">
                <h4 className="text-sm font-bold text-slate-900">
                  {strings.topicsSection.criteriaLabels.redox}
                </h4>
                <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <dt className="text-xs font-semibold text-amber-800">
                      {strings.topicsSection.redoxLabels.oxidized}
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-slate-700">
                      {activeTopic.redoxSummary.oxidized[lang]}
                    </dd>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <dt className="text-xs font-semibold text-blue-800">
                      {strings.topicsSection.redoxLabels.reduced}
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-slate-700">
                      {activeTopic.redoxSummary.reduced[lang]}
                    </dd>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-3">
                    <dt className="text-xs font-semibold text-slate-500">
                      {strings.topicsSection.redoxLabels.reductant}
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-slate-900">
                      {activeTopic.redoxSummary.reductant[lang]}
                    </dd>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-3">
                    <dt className="text-xs font-semibold text-slate-500">
                      {strings.topicsSection.redoxLabels.oxidant}
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-slate-900">
                      {activeTopic.redoxSummary.oxidant[lang]}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Criterion 2: Electron Balance Table */}
          <div className="mt-8 border-t border-slate-100 pt-6">
            <div className="flex items-center gap-2">
              <ArrowRightLeft className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <h4 className="text-sm font-bold text-slate-900">
                {strings.topicsSection.criteriaLabels.balance}
              </h4>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {activeTopic.electronBalanceIntro[lang]}
            </p>

            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-4 py-3 whitespace-nowrap">
                      {strings.topicsSection.balanceHeaders.halfReaction}
                    </th>
                    <th className="px-4 py-3 whitespace-nowrap">
                      {strings.topicsSection.balanceHeaders.change}
                    </th>
                    <th className="px-4 py-3 whitespace-nowrap">
                      {strings.topicsSection.balanceHeaders.electrons}
                    </th>
                    <th className="px-4 py-3 whitespace-nowrap">
                      {strings.topicsSection.balanceHeaders.multiplier}
                    </th>
                    <th className="px-4 py-3 whitespace-nowrap">
                      {strings.topicsSection.balanceHeaders.process}
                    </th>
                    <th className="px-4 py-3 whitespace-nowrap">
                      {strings.topicsSection.balanceHeaders.role}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {activeTopic.electronBalanceRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-mono-tabular font-semibold text-slate-900 whitespace-nowrap">
                        {row.halfReaction}
                      </td>
                      <td className="px-4 py-3 font-mono-tabular text-slate-700 whitespace-nowrap">
                        {row.elementChange}
                      </td>
                      <td className="px-4 py-3 text-slate-700 whitespace-nowrap">
                        {row.electronsLabel[lang]}
                      </td>
                      <td className="px-4 py-3 font-mono-tabular font-bold text-blue-700 whitespace-nowrap">
                        ×{row.multiplier}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-800 whitespace-nowrap">
                        {row.processName[lang]}
                      </td>
                      <td className="px-4 py-3 text-slate-700 whitespace-nowrap">
                        {row.roleName[lang]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-3 text-xs font-medium leading-relaxed text-slate-600 sm:text-sm">
              {activeTopic.electronLcmNote[lang]}
            </p>
          </div>

          {/* Optional Companion Redox Comparison (Topic 2 accuracy note & Topic 3 combustion) */}
          {activeTopic.companionRedox && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="text-xs font-bold text-blue-800">
                {activeTopic.companionRedox.intro[lang]}
              </div>
              <div className="mt-3 overflow-x-auto">
                <ChemicalEquation
                  tokens={activeTopic.companionRedox.equationTokens}
                  showOxidationStates
                />
              </div>
              {activeTopic.companionRedox.rows.length > 0 && (
                <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
                    <tbody className="divide-y divide-slate-100">
                      {activeTopic.companionRedox.rows.map((row, idx) => (
                        <tr key={idx}>
                          <td className="px-3 py-2.5 font-mono-tabular font-semibold text-slate-900 whitespace-nowrap">
                            {row.halfReaction}
                          </td>
                          <td className="px-3 py-2.5 text-slate-700 whitespace-nowrap">
                            {row.electronsLabel[lang]}
                          </td>
                          <td className="px-3 py-2.5 font-mono-tabular font-bold text-blue-700 whitespace-nowrap">
                            ×{row.multiplier}
                          </td>
                          <td className="px-3 py-2.5 text-slate-800 whitespace-nowrap">
                            {row.processName[lang]}
                          </td>
                          <td className="px-3 py-2.5 text-slate-700 whitespace-nowrap">
                            {row.roleName[lang]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {activeTopic.companionRedox.summary[lang]}
              </p>
            </div>
          )}
        </article>
      </div>
    </section>
  );
};
