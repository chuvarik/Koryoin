import { useState } from 'react';
import { BookOpen, Compass, HelpCircle, MessageSquare } from 'lucide-react';
import { ArchivalImage } from './components/ArchivalImage';
import { BiographyGallery } from './components/BiographyGallery';
import { ExpressionsSection } from './components/ExpressionsSection';
import { HistoryExplorer } from './components/HistoryExplorer';
import { QuizSection } from './components/QuizSection';
import { HERO_BANNER_IMAGE } from './data/koryoData';

export default function App() {
  const [activeMapStopId, setActiveMapStopId] = useState('korea');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToMapStop = (mapStopId: string) => {
    setActiveMapStopId(mapStopId);
    scrollToSection('history');
  };

  return (
    <div className="archival-paper min-h-screen pb-14 text-[#1C1613] md:pb-0">
      {/* Top Bar — 3-Zone Broadsheet Contract */}
      <header className="border-b-2 border-[#5B1214] bg-[#F2ECE1]/95 backdrop-blur-sm md:sticky md:top-0 md:z-40">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="font-serif text-lg font-bold tracking-tight text-[#5B1214] whitespace-nowrap shrink-0 sm:text-xl"
          >
            Beyond Korea
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-[#3F3530] md:flex"
          >
            <a
              href="#history"
              className="hover:text-[#5B1214] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              History
            </a>
            <a
              href="#biographies"
              className="hover:text-[#5B1214] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Biographies
            </a>
            <a
              href="#quiz"
              className="hover:text-[#5B1214] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Quiz
            </a>
            <a
              href="#expressions"
              className="hover:text-[#5B1214] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Expressions
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('quiz')}
              className="min-h-[40px] bg-[#5B1214] px-4 py-2 text-xs font-semibold text-[#F2ECE1] transition-colors hover:bg-[#430D0E] whitespace-nowrap shrink-0"
            >
              Take Quiz
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Serious Monograph Hero */}
        <section className="py-10 sm:py-12 lg:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#5B1214]">
                    Historical Study Archive · 1863–Present
                  </p>
                  <h1 className="mt-2.5 font-serif text-4xl font-bold leading-tight tracking-tight text-[#1C1613] sm:text-5xl text-balance">
                    Beyond Korea: Famous Koryo-saram
                  </h1>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-[#3F3530]">
                    Explore the Soviet Korean diaspora and meet four figures who shaped music, sport, farming, and literature.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('biographies')}
                    className="min-h-[44px] bg-[#5B1214] px-5 py-2.5 text-sm font-semibold text-[#F2ECE1] transition-colors hover:bg-[#430D0E] whitespace-nowrap shrink-0"
                  >
                    Read Biographies
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('history')}
                    className="min-h-[44px] border border-[#B5A791] bg-[#F2ECE1] px-5 py-2.5 text-sm font-semibold text-[#1C1613] transition-colors hover:border-[#5B1214] hover:text-[#5B1214] whitespace-nowrap shrink-0"
                  >
                    View Map & Timeline
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ArchivalImage
                  src={HERO_BANNER_IMAGE}
                  alt="Archival photograph of early Soviet Korean families at a railway station in the 1930s"
                  caption="Plate 00 · Koryo-saram travelers at a wooden railway station, 1930s."
                  archiveNumber="EXH-1937"
                  aspectClass="aspect-[16/9] lg:h-full lg:aspect-auto"
                  className="h-full"
                />
              </div>
            </div>

            {/* Concise 4-Part Index */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-y border-[#C4B7A1] py-4 lg:grid-cols-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5B1214] tabular-nums">
                  01 · History
                </p>
                <p className="mt-0.5 font-serif text-sm font-semibold text-[#1C1613] sm:text-base">
                  Route Map & 5 Eras
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5B1214] tabular-nums">
                  02 · Biographies
                </p>
                <p className="mt-0.5 font-serif text-sm font-semibold text-[#1C1613] sm:text-base">
                  4 Archival Dossiers
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5B1214] tabular-nums">
                  03 · Quiz
                </p>
                <p className="mt-0.5 font-serif text-sm font-semibold text-[#1C1613] sm:text-base">
                  5 Review Questions
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5B1214] tabular-nums">
                  04 · Idioms
                </p>
                <p className="mt-0.5 font-serif text-sm font-semibold text-[#1C1613] sm:text-base">
                  3 English Expressions
                </p>
              </div>
            </div>
          </div>
        </section>

        <HistoryExplorer
          activeMapStopId={activeMapStopId}
          onSelectMapStop={setActiveMapStopId}
        />

        <BiographyGallery onJumpToMapStop={handleJumpToMapStop} />

        <QuizSection />

        <ExpressionsSection />
      </main>

      <footer className="border-t border-[#C4B7A1] bg-[#E2D8C5] py-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-serif text-base font-semibold text-[#5B1214]">
              Beyond Korea: Famous Koryo-saram
            </p>
            <p className="mt-0.5 text-xs text-[#4E423B]">
              University study archive in simple English.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#3F3530]">
            <a href="#history" className="hover:text-[#5B1214] whitespace-nowrap">
              History
            </a>
            <a href="#biographies" className="hover:text-[#5B1214] whitespace-nowrap">
              Biographies
            </a>
            <a href="#quiz" className="hover:text-[#5B1214] whitespace-nowrap">
              Quiz
            </a>
            <a href="#expressions" className="hover:text-[#5B1214] whitespace-nowrap">
              Expressions
            </a>
            <a href="#top" className="font-semibold text-[#5B1214] hover:underline whitespace-nowrap">
              Top
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 grid h-14 grid-cols-4 border-t border-[#B5A791] bg-[#F2ECE1]/95 backdrop-blur-md md:hidden"
      >
        <a
          href="#history"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#3F3530] hover:text-[#5B1214]"
        >
          <Compass className="h-4 w-4 text-[#5B1214]" aria-hidden="true" />
          <span>History</span>
        </a>
        <a
          href="#biographies"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#3F3530] hover:text-[#5B1214]"
        >
          <BookOpen className="h-4 w-4 text-[#5B1214]" aria-hidden="true" />
          <span>People</span>
        </a>
        <a
          href="#quiz"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#3F3530] hover:text-[#5B1214]"
        >
          <HelpCircle className="h-4 w-4 text-[#5B1214]" aria-hidden="true" />
          <span>Quiz</span>
        </a>
        <a
          href="#expressions"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#3F3530] hover:text-[#5B1214]"
        >
          <MessageSquare className="h-4 w-4 text-[#5B1214]" aria-hidden="true" />
          <span>Idioms</span>
        </a>
      </nav>
    </div>
  );
}
