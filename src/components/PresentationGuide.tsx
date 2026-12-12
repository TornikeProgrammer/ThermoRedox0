import React from 'react';
import { Language, TopicData } from '../types/chemistry';
import { UiStrings } from '../data/uiStrings';

interface PresentationGuideProps {
  topic: TopicData;
  lang: Language;
  strings: UiStrings;
}

export const PresentationGuide: React.FC<PresentationGuideProps> = ({
  topic,
  lang,
  strings,
}) => {
  const guide = topic.presentationGuide;

  return (
    <section id="guide" className="scroll-mt-20 border-t border-slate-200 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            {strings.guideSection.heading}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            {strings.guideSection.subheading}
          </p>
        </div>

        {/* Active Topic Pitch Script */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <div className="text-xs font-semibold text-blue-700">
                {topic.number}. {topic.shortTitle[lang]} — {strings.guideSection.hookLabel}
              </div>
              <p className="mt-2 text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
                {guide.hookQuestion[lang]}
              </p>
              <div className="mt-4 border-t border-slate-200 pt-4">
                <div className="text-xs font-semibold text-slate-500">
                  {strings.guideSection.takeawayLabel}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {guide.keyTakeaway[lang]}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {guide.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                      <span>{step.phase[lang]}</span>
                      <span className="font-mono-tabular text-blue-700">{step.duration[lang]}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">
                      {step.script[lang]}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <div className="text-[11px] font-bold text-slate-500">
                      {strings.guideSection.demoTipLabel}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {step.demoTip[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Judge Q&A + 10-Point Rubric Coverage */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-bold text-slate-900">
                {strings.guideSection.judgeTitle}
              </h3>
              <div className="mt-3 space-y-3 text-sm leading-relaxed">
                <div>
                  <span className="font-semibold text-slate-900">
                    {strings.guideSection.judgeQuestionLabel}{' '}
                  </span>
                  <span className="text-slate-700">{guide.judgeQuestion[lang]}</span>
                </div>
                <div className="rounded-lg bg-slate-50 p-3.5 text-slate-700">
                  <span className="font-semibold text-emerald-800">
                    {strings.guideSection.judgeAnswerLabel}{' '}
                  </span>
                  <span>{guide.judgeAnswer[lang]}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="text-sm font-bold text-slate-900">
                {strings.guideSection.rubricOverviewTitle}
              </h3>
              <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-700">
                {strings.guideSection.rubricCriteria.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="font-mono-tabular font-bold text-blue-700">
                      0{idx + 1}.
                    </span>
                    <div>
                      <span className="font-semibold text-slate-900">{item.title}: </span>
                      <span>{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
