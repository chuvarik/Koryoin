import { useState } from 'react';
import { CheckCircle2, ChevronRight, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/koryoData';

export function QuizSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const chosenIndex = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenIndex !== undefined;

  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setIsFinished(false);
  };

  const getResultMessage = (score: number) => {
    if (score === 5) return 'Excellent result. All five questions answered correctly.';
    if (score >= 3) return 'Solid result. You know the main history and figures well.';
    return 'Review the map and biographies above, then try again.';
  };

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-heading"
      className="border-t border-[#C4B7A1] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#5B1214]">
              Section 03 · Review Assessment
            </p>
            <h2
              id="quiz-heading"
              className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#1C1613] sm:text-4xl text-balance"
            >
              Five-Question Quiz
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3F3530]">
              Check your understanding of Koryo-saram history and the four figures.
            </p>

            <div className="mt-5 border border-[#B5A791] bg-[#F2ECE1] p-4">
              <div className="flex items-center justify-between font-mono text-xs text-[#4E423B]">
                <span>PROGRESS</span>
                <span className="font-medium text-[#5B1214] tabular-nums">
                  {isFinished
                    ? '5 / 5 Done'
                    : `${currentIndex + 1} / ${QUIZ_QUESTIONS.length}`}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden bg-[#DDD0B8]">
                <div
                  className="h-full bg-[#5B1214] transition-all duration-200"
                  style={{
                    width: `${
                      isFinished
                        ? 100
                        : ((currentIndex + (hasAnsweredCurrent ? 1 : 0)) /
                            QUIZ_QUESTIONS.length) *
                          100
                    }%`,
                  }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#C4B7A1] pt-2.5 text-xs">
                <span className="text-[#4E423B]">Score</span>
                <span className="font-mono font-semibold text-[#1C1613] tabular-nums">
                  {correctCount} / {QUIZ_QUESTIONS.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Question Plate */}
          <div className="lg:col-span-8">
            {!isFinished ? (
              <div className="border border-[#B5A791] bg-[#F2ECE1] p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C4B7A1] pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#5B1214]">
                    {currentQuestion.relatedTopic}
                  </span>
                  <span className="font-mono text-xs text-[#4E423B] tabular-nums">
                    Question 0{currentIndex + 1} of 0{QUIZ_QUESTIONS.length}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-[#1C1613] sm:text-2xl">
                  {currentQuestion.question}
                </h3>

                <div className="mt-5 space-y-2.5">
                  {currentQuestion.options.map((option, idx) => {
                    const isCorrectOption = idx === currentQuestion.correctIndex;
                    const isChosen = idx === chosenIndex;
                    const letter = String.fromCharCode(65 + idx);

                    let buttonStyle =
                      'border-[#C4B7A1] bg-[#EBE3D3] text-[#1C1613] hover:border-[#5B1214] hover:bg-[#F7F3EA]';

                    if (hasAnsweredCurrent) {
                      if (isCorrectOption) {
                        buttonStyle =
                          'border-[#1C4532] bg-[#E3EBE4] text-[#1C4532]';
                      } else if (isChosen && !isCorrectOption) {
                        buttonStyle =
                          'border-[#5B1214] bg-[#EFE0DF] text-[#5B1214]';
                      } else {
                        buttonStyle =
                          'border-[#D4C8B4] bg-[#EBE3D3]/60 text-[#72655C]';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={hasAnsweredCurrent}
                        onClick={() => handleSelectOption(idx)}
                        className={`flex min-h-[48px] w-full items-center justify-between gap-3 border px-4 py-3 text-left text-sm sm:text-base transition-colors duration-150 ${buttonStyle}`}
                      >
                        <span className="flex items-start gap-3">
                          <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums">
                            {letter}.
                          </span>
                          <span className="leading-snug">{option}</span>
                        </span>

                        {hasAnsweredCurrent && isCorrectOption && (
                          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#1C4532]">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>Correct</span>
                          </span>
                        )}

                        {hasAnsweredCurrent && isChosen && !isCorrectOption && (
                          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#5B1214]">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Incorrect</span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasAnsweredCurrent && (
                  <div className="mt-5 border-t border-[#C4B7A1] pt-4">
                    <div className="border border-[#C4B7A1] bg-[#EBE3D3] p-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#5B1214]">
                        Note
                      </p>
                      <p className="mt-1 text-sm leading-snug text-[#1C1613]">
                        {currentQuestion.explanation}
                      </p>
                    </div>

                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex min-h-[44px] items-center gap-2 bg-[#5B1214] px-5 py-2.5 text-xs font-semibold text-[#F2ECE1] transition-colors hover:bg-[#430D0E] whitespace-nowrap shrink-0"
                      >
                        <span>
                          {currentIndex < QUIZ_QUESTIONS.length - 1
                            ? 'Next Question'
                            : 'View Score'}
                        </span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="border border-[#B5A791] bg-[#F2ECE1] p-5 sm:p-7">
                <p className="font-mono text-xs uppercase tracking-widest text-[#5B1214]">
                  Assessment Summary
                </p>
                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#C4B7A1] pb-4">
                  <h3 className="font-serif text-3xl font-semibold text-[#1C1613]">
                    Final Score:{' '}
                    <span className="tabular-nums text-[#5B1214]">
                      {correctCount} / {QUIZ_QUESTIONS.length}
                    </span>
                  </h3>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#5B1214] px-4 py-2 text-xs font-semibold text-[#F2ECE1] transition-colors hover:bg-[#430D0E] whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Retake Quiz</span>
                  </button>
                </div>

                <p className="mt-4 text-base text-[#1C1613]">
                  {getResultMessage(correctCount)}
                </p>

                <div className="mt-5 divide-y divide-[#C4B7A1] border-t border-[#C4B7A1]">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const userChoice = selectedAnswers[q.id];
                    const isRight = userChoice === q.correctIndex;
                    return (
                      <div key={q.id} className="py-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#4E423B] tabular-nums">
                            0{idx + 1} · {q.relatedTopic}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 font-mono text-xs font-semibold ${
                              isRight ? 'text-[#1C4532]' : 'text-[#5B1214]'
                            }`}
                          >
                            {isRight ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Correct</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Review</span>
                              </>
                            )}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[#1C1613]">
                          {q.question}
                        </p>
                        <p className="mt-0.5 text-sm text-[#3F3530]">
                          Answer: {q.options[q.correctIndex]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
