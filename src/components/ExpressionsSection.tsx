import { useState } from 'react';
import { CheckCircle2, MessageSquareText, XCircle } from 'lucide-react';
import { ENGLISH_EXPRESSIONS } from '../data/koryoData';

export function ExpressionsSection() {
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});

  const handlePracticeSelect = (expressionId: string, choiceIndex: number) => {
    setPracticeAnswers((prev) => ({
      ...prev,
      [expressionId]: choiceIndex,
    }));
  };

  return (
    <section
      id="expressions"
      aria-labelledby="expressions-heading"
      className="border-t border-[#D8CBB5] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
            Part 04 · Language Study
          </p>
          <h2
            id="expressions-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#261C18] sm:text-4xl text-balance"
          >
            Three Useful English Expressions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#463832] sm:text-lg">
            Practice three common English expressions inspired by the Koryo-saram stories. Read the meaning, study the examples, and try the quick check on each card.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ENGLISH_EXPRESSIONS.map((item, idx) => {
            const chosen = practiceAnswers[item.id];
            const hasAnswered = chosen !== undefined;
            const isCorrect = chosen === item.correctChoiceIndex;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between border border-[#C7B79C] bg-[#FAF6EE] p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#DFD3BE] pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#7F1D1D] tabular-nums">
                      Expression 0{idx + 1}
                    </span>
                    <span className="font-mono text-xs text-[#5C4B43]">
                      {item.pronunciation}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#261C18]">
                    “{item.phrase}”
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#261C18] sm:text-base">
                    {item.meaning}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-[#DFD3BE] pt-4 text-sm">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#7F1D1D]">
                        History Example
                      </p>
                      <p className="mt-1 leading-relaxed text-[#463832]">
                        {item.historicalExample}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C4B43]">
                        Campus Example
                      </p>
                      <p className="mt-1 leading-relaxed text-[#463832]">
                        {item.everydayExample}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Interactive Quick Check */}
                <div className="mt-6 border-t border-[#DFD3BE] pt-4">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#7F1D1D]">
                    <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Quick Practice</span>
                  </p>
                  <p className="mt-1.5 text-xs font-semibold leading-snug text-[#261C18]">
                    {item.practicePrompt}
                  </p>

                  <div className="mt-3 space-y-2">
                    {item.practiceChoices.map((choice, cIdx) => {
                      const selectedThis = chosen === cIdx;
                      const rightThis = cIdx === item.correctChoiceIndex;
                      let stateClass =
                        'border-[#D4C6AE] bg-[#F6F0E4] text-[#261C18] hover:border-[#7F1D1D]';
                      if (hasAnswered) {
                        if (rightThis) {
                          stateClass = 'border-[#14532D] bg-[#ECFDF5] text-[#14532D]';
                        } else if (selectedThis) {
                          stateClass = 'border-[#991B1B] bg-[#FEF2F2] text-[#7F1D1D]';
                        }
                      }

                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => handlePracticeSelect(item.id, cIdx)}
                          className={`min-h-[44px] w-full border px-3 py-2 text-left text-xs leading-snug transition-colors ${stateClass}`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>

                  {hasAnswered && (
                    <div className="mt-3 flex items-start gap-2 border border-[#DFD3BE] bg-[#F6F0E4] p-3 text-xs leading-relaxed text-[#261C18]">
                      {isCorrect ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#7F1D1D]"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        <strong className="mr-1 font-semibold">
                          {isCorrect ? 'Correct:' : 'Try noting:'}
                        </strong>
                        {item.practiceFeedback}
                      </span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
