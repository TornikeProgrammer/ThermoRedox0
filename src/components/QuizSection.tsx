import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { Language, QuizQuestion } from '../types/chemistry';
import { UiStrings } from '../data/uiStrings';
import { calculateQuizResult } from '../utils/labSimulation';

interface QuizSectionProps {
  questions: QuizQuestion[];
  lang: Language;
  strings: UiStrings;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  questions,
  lang,
  strings,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenOption !== undefined;
  const isCorrect = hasAnsweredCurrent && chosenOption === currentQuestion.correctIndex;

  const result = calculateQuizResult(questions, selectedAnswers);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setIsCompleted(false);
  };

  return (
    <section id="quiz" className="scroll-mt-20 border-t border-slate-200 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              {strings.quizSection.heading}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600">
              {strings.quizSection.subheading}
            </p>
          </div>

          <div className="font-mono-tabular shrink-0 text-sm font-semibold text-slate-700">
            {strings.quizSection.scoreLabel}: {result.correctCount} / {questions.length}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          {!isCompleted ? (
            <div>
              {/* Progress & Topic Metadata (Zero-Pill clean text) */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 text-xs font-medium text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="font-mono-tabular font-semibold text-blue-700">
                    {strings.quizSection.questionCounter} {currentIndex + 1} / {questions.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{strings.quizSection.topicTags[currentQuestion.topicId]}</span>
                </div>
                <span className="font-mono-tabular">
                  {Math.round(((currentIndex + (hasAnsweredCurrent ? 1 : 0)) / questions.length) * 100)}%
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                {currentQuestion.question[lang]}
              </h3>

              {/* Answer Options */}
              <div className="mt-5 space-y-2.5">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = chosenOption === idx;
                  const isRightAnswer = idx === currentQuestion.correctIndex;

                  let buttonClasses =
                    'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-slate-50';
                  if (hasAnsweredCurrent) {
                    if (isRightAnswer) {
                      buttonClasses = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                    } else if (isSelected) {
                      buttonClasses = 'border-rose-400 bg-rose-50 text-rose-950';
                    } else {
                      buttonClasses = 'border-slate-200 bg-slate-50/50 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      disabled={hasAnsweredCurrent}
                      className={`flex w-full min-h-12 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${buttonClasses}`}
                    >
                      <span className="flex items-start gap-3">
                        <span className="font-mono-tabular mt-0.5 text-xs font-bold text-slate-500">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span>{option[lang]}</span>
                      </span>

                      {hasAnsweredCurrent && isRightAnswer && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                      )}
                      {hasAnsweredCurrent && isSelected && !isRightAnswer && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Explanation & Next Button */}
              {hasAnsweredCurrent && (
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <div
                    className={`rounded-xl border p-4 text-sm leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                        : 'border-rose-200 bg-rose-50/70 text-rose-950'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold">
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-700" aria-hidden="true" />
                      )}
                      <span>
                        {isCorrect
                          ? strings.quizSection.correctBadge
                          : strings.quizSection.incorrectBadge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-slate-800">
                      <span className="font-semibold">{strings.quizSection.explanationLabel} </span>
                      {currentQuestion.explanation[lang]}
                    </p>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="min-h-11 rounded-xl bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      {currentIndex + 1 < questions.length
                        ? strings.quizSection.nextButton
                        : strings.quizSection.finishButton}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Final Result View */
            <div className="py-4 text-center">
              <div className="font-mono-tabular text-4xl font-bold text-blue-700">
                {result.correctCount} / {result.totalCount} ({result.percentage}%)
              </div>
              <h3 className="mt-3 text-xl font-bold text-slate-900">
                {strings.quizSection.completedTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {strings.quizSection.tiers[result.tier]}
              </p>

              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{strings.quizSection.retryButton}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
