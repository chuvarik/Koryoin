import { useRef, useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { BIOGRAPHIES, type BiographyChapter } from '../data/koryoData';
import { ArchivalImage } from './ArchivalImage';

interface BiographyGalleryProps {
  onJumpToMapStop: (mapStopId: string) => void;
}

export function BiographyGallery({ onJumpToMapStop }: BiographyGalleryProps) {
  const [selectedPersonId, setSelectedPersonId] = useState(BIOGRAPHIES[0].id);
  const [activeChapterId, setActiveChapterId] =
    useState<BiographyChapter['id']>('roots');
  const readerRef = useRef<HTMLElement | null>(null);

  const selectedPerson =
    BIOGRAPHIES.find((person) => person.id === selectedPersonId) || BIOGRAPHIES[0];

  const activeChapter =
    selectedPerson.chapters.find((c) => c.id === activeChapterId) ||
    selectedPerson.chapters[0];

  const handleSelectPerson = (personId: string) => {
    setSelectedPersonId(personId);
    setActiveChapterId('roots');
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && readerRef.current) {
      readerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="biographies"
      aria-labelledby="biographies-heading"
      className="border-t border-[#D8CBB5] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
            Part 02 · Interactive Biographies
          </p>
          <h2
            id="biographies-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#261C18] sm:text-4xl text-balance"
          >
            Four Famous Koryo-saram Figures
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#463832] sm:text-lg">
            Select a portrait below to read their life story in three short chapters: early roots, main achievement, and lasting legacy.
          </p>
        </div>

        {/* Four Portrait Selector Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BIOGRAPHIES.map((person) => {
            const isSelected = person.id === selectedPerson.id;
            return (
              <button
                key={person.id}
                type="button"
                onClick={() => handleSelectPerson(person.id)}
                aria-pressed={isSelected}
                className={`group flex flex-col border text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7F1D1D] ${
                  isSelected
                    ? 'border-[#7F1D1D] bg-[#FAF6EE]'
                    : 'border-[#D4C6AE] bg-[#F6F0E4] hover:border-[#7F1D1D] hover:bg-[#FAF6EE]'
                }`}
              >
                <div className="p-3 pb-0">
                  <div className="aspect-[3/4] w-full overflow-hidden border border-[#CFC1A8] bg-[#E8DEC9] p-1">
                    <img
                      src={person.imagePath}
                      alt={`Archival portrait of ${person.name}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover archival-photo transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5C4B43]">
                      <span className="font-mono text-[#7F1D1D] tabular-nums">
                        {person.years}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{person.field}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#261C18]">
                      {person.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-snug text-[#463832]">
                      {person.shortRole}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#DFD3BE] pt-3">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        isSelected ? 'text-[#7F1D1D]' : 'text-[#5C4B43] group-hover:text-[#7F1D1D]'
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isSelected ? 'Currently Reading' : 'Read Biography'}</span>
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Biography Dossier Reader */}
        <article
          ref={readerRef}
          aria-live="polite"
          className="mt-8 scroll-mt-16 border border-[#C7B79C] bg-[#FAF6EE] p-5 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Archival Portrait & Timeline Milestones */}
            <div className="lg:col-span-4">
              <ArchivalImage
                src={selectedPerson.imagePath}
                alt={`Archival portrait of ${selectedPerson.name}`}
                caption={selectedPerson.imageCaption}
                archiveNumber={selectedPerson.archiveNumber}
                aspectClass="aspect-[3/4]"
              />

              <div className="mt-6 border-t border-[#DFD3BE] pt-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#7F1D1D]">
                  Key Life Dates
                </h4>
                <dl className="mt-3 divide-y divide-[#E5DAC6]">
                  {selectedPerson.milestones.map((item) => (
                    <div key={item.year} className="flex gap-3 py-2.5 text-sm">
                      <dt className="w-14 shrink-0 font-mono text-xs font-medium text-[#7F1D1D] tabular-nums">
                        {item.year}
                      </dt>
                      <dd className="text-[#463832] leading-snug">{item.event}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right: Bio Header, Quote, Interactive Chapter Switcher */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFD3BE] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C4B43]">
                    <span className="font-mono font-medium text-[#7F1D1D] tabular-nums">
                      {selectedPerson.years}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedPerson.birthplace}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedPerson.field}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-3xl font-semibold text-[#261C18] sm:text-4xl">
                    {selectedPerson.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToMapStop(selectedPerson.mapStopId)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#C7B79C] bg-[#F6F0E4] px-3.5 py-2 text-xs font-semibold text-[#261C18] transition-colors hover:border-[#7F1D1D] hover:text-[#7F1D1D] whitespace-nowrap shrink-0"
                >
                  <span>View Region on Map</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Editorial Pull Quote (top & bottom hairline rules, no thick left bar) */}
              <blockquote className="my-6 border-y border-[#DFD3BE] py-4 font-serif text-lg italic leading-relaxed text-[#261C18] sm:text-xl">
                “{selectedPerson.quote}”
              </blockquote>

              {/* Interactive Chapter Tabs */}
              <div
                role="tablist"
                aria-label={`${selectedPerson.name} biography chapters`}
                className="flex flex-wrap gap-2"
              >
                {selectedPerson.chapters.map((chapter, idx) => {
                  const isActive = chapter.id === activeChapter.id;
                  return (
                    <button
                      key={chapter.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveChapterId(chapter.id)}
                      className={`min-h-[44px] border px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'border-[#7F1D1D] bg-[#7F1D1D] text-[#FAF6EE]'
                          : 'border-[#D4C6AE] bg-[#F6F0E4] text-[#261C18] hover:border-[#7F1D1D]'
                      }`}
                    >
                      0{idx + 1}. {chapter.label}
                    </button>
                  );
                })}
              </div>

              {/* Chapter Content */}
              <div className="mt-6">
                <h4 className="font-serif text-2xl font-semibold text-[#261C18]">
                  {activeChapter.heading}
                </h4>
                <p className="mt-3 max-w-prose text-base leading-relaxed text-[#261C18] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#7F1D1D]">
                  {activeChapter.text}
                </p>

                <div className="mt-6 border border-[#DFD3BE] bg-[#F6F0E4] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7F1D1D]">
                    Study Note
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#463832]">
                    {activeChapter.highlightFact}
                  </p>
                </div>
              </div>

              {/* Quick Chapter Navigation Footer */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFD3BE] pt-4">
                <span className="font-mono text-xs text-[#5C4B43]">
                  Select another chapter or person to continue exploring
                </span>
                <div className="flex items-center gap-2">
                  {selectedPerson.chapters.map((chapter, idx) => (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setActiveChapterId(chapter.id)}
                      className={`min-h-[40px] px-3 py-1.5 font-mono text-xs tabular-nums transition-colors ${
                        chapter.id === activeChapter.id
                          ? 'bg-[#261C18] text-[#FAF6EE]'
                          : 'bg-[#EFE7D6] text-[#463832] hover:bg-[#DFD3BE]'
                      }`}
                    >
                      Ch. {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
