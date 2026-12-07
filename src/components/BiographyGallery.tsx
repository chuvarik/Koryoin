import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
      className="border-t border-[#C4B7A1] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 border-b border-[#C4B7A1] pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#5B1214]">
              Section 02 · Biographical Dossiers
            </p>
            <h2
              id="biographies-heading"
              className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#1C1613] sm:text-4xl text-balance"
            >
              Four Notable Figures
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3F3530]">
            Select a portrait to inspect key life dates and read their three-part archival record.
          </p>
        </div>

        {/* Four Portrait Cards */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {BIOGRAPHIES.map((person) => {
            const isSelected = person.id === selectedPerson.id;
            return (
              <button
                key={person.id}
                type="button"
                onClick={() => handleSelectPerson(person.id)}
                aria-pressed={isSelected}
                className={`group flex flex-col border text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1214] ${
                  isSelected
                    ? 'border-[#5B1214] bg-[#F2ECE1]'
                    : 'border-[#C4B7A1] bg-[#EBE3D3] hover:border-[#5B1214] hover:bg-[#F2ECE1]'
                }`}
              >
                <div className="p-2.5 pb-0 sm:p-3 sm:pb-0">
                  <div className="aspect-[3/4] w-full overflow-hidden border border-[#B5A791] bg-[#DFD4BF] p-1">
                    <img
                      src={person.imagePath}
                      alt={`Archival portrait of ${person.name}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover archival-photo transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
                  <div>
                    <p className="font-mono text-[11px] text-[#5B1214] tabular-nums">
                      {person.years}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-[#1C1613] sm:text-xl">
                      {person.name}
                    </h3>
                    <p className="mt-1 text-xs leading-snug text-[#3F3530] sm:text-sm">
                      {person.shortRole}
                    </p>
                  </div>

                  <div className="mt-3 border-t border-[#C4B7A1] pt-2.5">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-wider ${
                        isSelected ? 'font-semibold text-[#5B1214]' : 'text-[#4E423B] group-hover:text-[#5B1214]'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Open Dossier'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Biography Dossier */}
        <article
          ref={readerRef}
          aria-live="polite"
          className="mt-6 scroll-mt-16 border border-[#B5A791] bg-[#F2ECE1] p-5 sm:p-7"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Plate & Chronology */}
            <div className="lg:col-span-4">
              <ArchivalImage
                src={selectedPerson.imagePath}
                alt={`Archival portrait of ${selectedPerson.name}`}
                caption={selectedPerson.imageCaption}
                archiveNumber={selectedPerson.archiveNumber}
                aspectClass="aspect-[3/4]"
              />

              <div className="mt-5 border-t border-[#C4B7A1] pt-4">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5B1214]">
                  Chronology
                </h4>
                <dl className="mt-2 divide-y divide-[#D7CBB6]">
                  {selectedPerson.milestones.map((item) => (
                    <div key={item.year} className="flex gap-3 py-2 text-xs sm:text-sm">
                      <dt className="w-12 shrink-0 font-mono text-xs font-medium text-[#5B1214] tabular-nums">
                        {item.year}
                      </dt>
                      <dd className="text-[#3F3530] leading-snug">{item.event}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right Record Content */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C4B7A1] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#4E423B]">
                    <span className="font-medium text-[#5B1214] tabular-nums">
                      {selectedPerson.years}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedPerson.birthplace}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedPerson.field}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-3xl font-semibold text-[#1C1613]">
                    {selectedPerson.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToMapStop(selectedPerson.mapStopId)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#B5A791] bg-[#EBE3D3] px-3.5 py-2 text-xs font-semibold text-[#1C1613] transition-colors hover:border-[#5B1214] hover:text-[#5B1214] whitespace-nowrap shrink-0"
                >
                  <span>Locate on Map</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <blockquote className="my-5 border-y border-[#C4B7A1] py-3.5 font-serif text-lg italic leading-relaxed text-[#1C1613]">
                “{selectedPerson.quote}”
              </blockquote>

              <div
                role="tablist"
                aria-label={`${selectedPerson.name} chapters`}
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
                          ? 'border-[#5B1214] bg-[#5B1214] text-[#F2ECE1]'
                          : 'border-[#C4B7A1] bg-[#EBE3D3] text-[#1C1613] hover:border-[#5B1214]'
                      }`}
                    >
                      0{idx + 1}. {chapter.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5">
                <h4 className="font-serif text-2xl font-semibold text-[#1C1613]">
                  {activeChapter.heading}
                </h4>
                <p className="mt-3 max-w-prose text-base leading-relaxed text-[#1C1613] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#5B1214]">
                  {activeChapter.text}
                </p>

                <div className="mt-5 border border-[#C4B7A1] bg-[#EBE3D3] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5B1214]">
                    Archival Note
                  </p>
                  <p className="mt-1 text-sm leading-snug text-[#3F3530]">
                    {activeChapter.highlightFact}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
