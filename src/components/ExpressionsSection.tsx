import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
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
      className="border-t border-[#C4B7A1] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 border-b border-[#C4B7A1] pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#5B1214]">
              Section 04 · Language Study
            </p>
            <h2
              id="expressions-heading"
              className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#1C1613] sm:text-4xl text-balance"
            >
              Three English Expressions
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3F3530]">
            Study each idiom from our course list, read two examples, and complete the quick check.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {ENGLISH_EXPRESSIONS.map((item, idx) => {
            const chosen = practiceAnswers[item.id];
            const hasAnswered = chosen !== undefined;
            const isCorrect = chosen === item.correctChoiceIndex;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between border border-[#B5A791] bg-[#F2ECE1] p-5"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#C4B7A1] pb-2.5">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#5B1214] tabular-nums">
                      Idiom 0{idx + 1}
                    </span>
                    <span className="font-mono text-[11px] text-[#4E423B]">
                      {item.pronunciation}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1C1613]">
                    “{item.phrase}”
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#1C1613]">
                    {item.meaning}
                  </p>

                  <div className="mt-4 space-y-2.5 border-t border-[#C4B7A1] pt-3.5 text-sm">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#5B1214]">
                        History
                      </p>
                      <p className="mt-0.5 leading-snug text-[#3F3530]">
                        {item.historicalExample}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#4E423B]">
                        Everyday
                      </p>
                      <p className="mt-0.5 leading-snug text-[#3F3530]">
                        {item.everydayExample}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Check */}
                <div className="mt-5 border-t border-[#C4B7A1] pt-4">
                  <p className="text-xs font-semibold leading-snug text-[#1C1613]">
                    {item.practicePrompt}
                  </p>

                  <div className="mt-2.5 space-y-2">
                    {item.practiceChoices.map((choice, cIdx) => {
                      const selectedThis = chosen === cIdx;
                      const rightThis = cIdx === item.correctChoiceIndex;
                      let stateClass =
                        'border-[#C4B7A1] bg-[#EBE3D3] text-[#1C1613] hover:border-[#5B1214]';
                      if (hasAnswered) {
                        if (rightThis) {
                          stateClass = 'border-[#1C4532] bg-[#E3EBE4] text-[#1C4532]';
                        } else if (selectedThis) {
                          stateClass = 'border-[#5B1214] bg-[#EFE0DF] text-[#5B1214]';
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
                    <div className="mt-3 flex items-start gap-2 border border-[#C4B7A1] bg-[#EBE3D3] p-2.5 text-xs leading-snug text-[#1C1613]">
                      {isCorrect ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1C4532]"
                          aria-hidden="true"
                        />
                      ) : (
                        <XCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#5B1214]"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.practiceFeedback}</span>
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
