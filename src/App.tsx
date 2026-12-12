import { useEffect, useState } from 'react';
import { ArrowDown, FlaskConical } from 'lucide-react';
import { Language, TopicId } from './types/chemistry';
import { UI_STRINGS } from './data/uiStrings';
import { TOPICS } from './data/topics';
import { QUIZ_QUESTIONS } from './data/quiz';
import { Header } from './components/Header';
import { TopicExplorer } from './components/TopicExplorer';
import { EnergyDiagram } from './components/EnergyDiagram';
import { VirtualLab } from './components/VirtualLab';
import { QuizSection } from './components/QuizSection';

export default function App() {
  const [lang, setLang] = useState<Language>('ka');
  const [activeTopicId, setActiveTopicId] = useState<TopicId>('exothermic');

  const strings = UI_STRINGS[lang];
  const activeTopic = TOPICS.find((t) => t.id === activeTopicId) ?? TOPICS[0];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'ka'
        ? 'ქიმია და ენერგია — სამეცნიერო გამოფენა'
        : 'Chemistry & Energy — Science Exhibition';
  }, [lang]);

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <Header lang={lang} onChangeLang={setLang} strings={strings} />

      <main>
        {/* Hero / Exhibition Anchor */}
        <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h1 className="max-w-4xl text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl text-balance leading-[1.15]">
              {strings.hero.title}
            </h1>

            <div className="mt-6 max-w-3xl rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <div className="text-xs font-bold text-blue-700">
                {strings.hero.keyQuestionLabel}
              </div>
              <p className="mt-1 text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
                {strings.hero.keyQuestion}
              </p>
            </div>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600">
              {strings.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#lab"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{strings.hero.ctaLab}</span>
              </a>
              <a
                href="#topics"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>{strings.hero.ctaTopics}</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* 4-Column Exhibition Highlights Strip */}
            <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-4">
              {strings.hero.highlights.map((item, idx) => (
                <div key={idx}>
                  <dt className="text-xs font-medium text-slate-500">{item.label}</dt>
                  <dd className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <TopicExplorer
          topics={TOPICS}
          activeTopicId={activeTopicId}
          onSelectTopic={setActiveTopicId}
          lang={lang}
          strings={strings}
        />

        <EnergyDiagram topic={activeTopic} lang={lang} strings={strings} />

        <VirtualLab topicId={activeTopicId} lang={lang} strings={strings} />

        <QuizSection questions={QUIZ_QUESTIONS} lang={lang} strings={strings} />
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="font-semibold text-slate-900">{strings.footer.title}</div>
            <div className="mt-0.5 text-xs text-slate-500">{strings.footer.subtitle}</div>
          </div>
          <a
            href="#top"
            className="text-xs font-semibold text-blue-700 hover:underline underline-offset-4 whitespace-nowrap"
          >
            {strings.footer.backToTop}
          </a>
        </div>
      </footer>
    </div>
  );
}
