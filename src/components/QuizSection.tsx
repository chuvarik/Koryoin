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
    if (score === 5) {
      return 'Outstanding work! You know every chapter of the Koryo-saram story.';
    }
    if (score >= 3) {
      return 'Great job! You have a solid understanding of Koryo-saram history and figures.';
    }
    return 'Good effort! Review the timeline and biographies above, then try the quiz again.';
  };

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-heading"
      className="border-t border-[#D8CBB5] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Intro Column */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
              Part 03 · Knowledge Check
            </p>
            <h2
              id="quiz-heading"
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#261C18] sm:text-4xl text-balance"
            >
              Five-Question Review Quiz
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#463832]">
              Test what you learned about Koryo-saram history and the four famous figures. Each answer includes a short explanation in simple English.
            </p>

            {/* Score & Progress Summary */}
            <div className="mt-6 border border-[#DFD3BE] bg-[#FAF6EE] p-4">
              <div className="flex items-center justify-between text-xs text-[#5C4B43]">
                <span className="font-mono uppercase tracking-wider">Current Progress</span>
                <span className="font-mono font-medium text-[#7F1D1D] tabular-nums">
                  {isFinished
                    ? `Completed 5 / 5`
                    : `Question ${currentIndex + 1} / ${QUIZ_QUESTIONS.length}`}
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden bg-[#E5DAC6]">
                <div
                  className="h-full bg-[#7F1D1D] transition-all duration-200"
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
              <div className="mt-3 flex items-center justify-between border-t border-[#DFD3BE] pt-3 text-xs">
                <span className="text-[#5C4B43]">Correct Answers</span>
                <span className="font-mono font-semibold text-[#261C18] tabular-nums">
                  {correctCount} of {QUIZ_QUESTIONS.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Interactive Quiz Card */}
          <div className="lg:col-span-8">
            {!isFinished ? (
              <div className="border border-[#C7B79C] bg-[#FAF6EE] p-5 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFD3BE] pb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#7F1D1D]">
                    {currentQuestion.relatedTopic}
                  </span>
                  <span className="font-mono text-xs text-[#5C4B43] tabular-nums">
                    Question 0{currentIndex + 1} of 0{QUIZ_QUESTIONS.length}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-[#261C18] sm:text-2xl">
                  {currentQuestion.question}
                </h3>

                <div className="mt-6 space-y-3">
                  {currentQuestion.options.map((option, idx) => {
                    const isCorrectOption = idx === currentQuestion.correctIndex;
                    const isChosen = idx === chosenIndex;
                    const letter = String.fromCharCode(65 + idx);

                    let buttonStyle =
                      'border-[#D4C6AE] bg-[#F6F0E4] text-[#261C18] hover:border-[#7F1D1D] hover:bg-[#FAF6EE]';

                    if (hasAnsweredCurrent) {
                      if (isCorrectOption) {
                        buttonStyle =
                          'border-[#14532D] bg-[#ECFDF5] text-[#14532D]';
                      } else if (isChosen && !isCorrectOption) {
                        buttonStyle =
                          'border-[#991B1B] bg-[#FEF2F2] text-[#7F1D1D]';
                      } else {
                        buttonStyle =
                          'border-[#E5DAC6] bg-[#F6F0E4]/60 text-[#786860]';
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
                          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#14532D]">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>Correct</span>
                          </span>
                        )}

                        {hasAnsweredCurrent && isChosen && !isCorrectOption && (
                          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#7F1D1D]">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Not quite</span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation & Next Button */}
                {hasAnsweredCurrent && (
                  <div className="mt-6 border-t border-[#DFD3BE] pt-5">
                    <div className="border border-[#DFD3BE] bg-[#F6F0E4] p-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#7F1D1D]">
                        {chosenIndex === currentQuestion.correctIndex
                          ? 'Correct Answer'
                          : 'Explanation'}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#261C18]">
                        {currentQuestion.explanation}
                      </p>
                    </div>

                    <div className="mt-5 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex min-h-[44px] items-center gap-2 bg-[#7F1D1D] px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] transition-colors hover:bg-[#5E1414] whitespace-nowrap shrink-0"
                      >
                        <span>
                          {currentIndex < QUIZ_QUESTIONS.length - 1
                            ? 'Next Question'
                            : 'View Final Score'}
                        </span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="border border-[#C7B79C] bg-[#FAF6EE] p-5 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
                  Quiz Completed
                </p>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DFD3BE] pb-5">
                  <h3 className="font-serif text-3xl font-semibold text-[#261C18]">
                    Your Score: <span className="tabular-nums text-[#7F1D1D]">{correctCount} / {QUIZ_QUESTIONS.length}</span>
                  </h3>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#7F1D1D] px-4 py-2 text-xs font-semibold text-[#FAF6EE] transition-colors hover:bg-[#5E1414] whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Retake Quiz</span>
                  </button>
                </div>

                <p className="mt-4 text-base leading-relaxed text-[#261C18]">
                  {getResultMessage(correctCount)}
                </p>

                <div className="mt-6 divide-y divide-[#DFD3BE] border-t border-[#DFD3BE]">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const userChoice = selectedAnswers[q.id];
                    const isRight = userChoice === q.correctIndex;
                    return (
                      <div key={q.id} className="py-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#5C4B43] tabular-nums">
                            0{idx + 1} · {q.relatedTopic}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 font-mono text-xs font-semibold ${
                              isRight ? 'text-[#14532D]' : 'text-[#7F1D1D]'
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
                        <p className="mt-1.5 text-sm font-semibold text-[#261C18]">
                          {q.question}
                        </p>
                        <p className="mt-1 text-sm text-[#463832]">
                          Answer: <span className="font-medium text-[#261C18]">{q.options[q.correctIndex]}</span>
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
