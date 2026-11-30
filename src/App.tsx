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
    <div className="archival-paper min-h-screen pb-16 text-[#261C18] md:pb-0">
      {/* Top Navigation Bar — 3-Zone Contract */}
      <header className="border-b border-[#D8CBB5] bg-[#FAF6EE]/95 backdrop-blur-sm md:sticky md:top-0 md:z-40">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-serif text-lg font-bold tracking-tight text-[#7F1D1D] whitespace-nowrap shrink-0 sm:text-xl"
          >
            Beyond Korea
          </a>

          {/* Zone 2: 4 Concise Single-line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-[#463832] md:flex"
          >
            <a
              href="#history"
              className="hover:text-[#7F1D1D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              History
            </a>
            <a
              href="#biographies"
              className="hover:text-[#7F1D1D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Biographies
            </a>
            <a
              href="#quiz"
              className="hover:text-[#7F1D1D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Quiz
            </a>
            <a
              href="#expressions"
              className="hover:text-[#7F1D1D] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Expressions
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('quiz')}
              className="min-h-[40px] bg-[#7F1D1D] px-4 py-2 text-xs font-semibold text-[#FAF6EE] transition-colors hover:bg-[#5E1414] whitespace-nowrap shrink-0"
            >
              Take Quiz
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Exhibition Section */}
        <section className="py-10 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              {/* Left Editorial Copy */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
                    Archival Study Guide · 1863–Present
                  </p>
                  <h1 className="mt-3 font-serif text-4xl font-bold leading-tight tracking-tight text-[#261C18] sm:text-5xl text-balance">
                    Beyond Korea: Famous Koryo-saram
                  </h1>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[#463832] sm:text-lg">
                    Discover how Korean families migrated across the Russian Far East and Central Asia, and meet four remarkable people of Korean descent who shaped Soviet music, sports, farming, and literature.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('biographies')}
                    className="min-h-[44px] bg-[#7F1D1D] px-6 py-2.5 text-sm font-semibold text-[#FAF6EE] transition-colors hover:bg-[#5E1414] whitespace-nowrap shrink-0"
                  >
                    Meet the Four Figures
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('history')}
                    className="min-h-[44px] border border-[#C7B79C] bg-[#FAF6EE] px-5 py-2.5 text-sm font-semibold text-[#261C18] transition-colors hover:border-[#7F1D1D] hover:text-[#7F1D1D] whitespace-nowrap shrink-0"
                  >
                    Explore Map & Timeline
                  </button>
                </div>
              </div>

              {/* Right Archival Photograph */}
              <div className="lg:col-span-6">
                <ArchivalImage
                  src={HERO_BANNER_IMAGE}
                  alt="Archival photograph of early Soviet Korean families with luggage at a steppe railway station in the 1930s"
                  caption="Archival Plate I: Koryo-saram travelers waiting beside a wooden railway platform on the Eurasian steppe, 1930s."
                  archiveNumber="EXH-1937-01"
                  aspectClass="aspect-[16/9] lg:h-full lg:aspect-auto"
                  className="h-full"
                />
              </div>
            </div>

            {/* 4-Column Study Overview Strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-y border-[#D8CBB5] py-5 lg:grid-cols-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#7F1D1D] tabular-nums">
                  01 · History
                </p>
                <p className="mt-1 font-serif text-base font-semibold text-[#261C18]">
                  Map & 5 Historical Eras
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#7F1D1D] tabular-nums">
                  02 · Biographies
                </p>
                <p className="mt-1 font-serif text-base font-semibold text-[#261C18]">
                  4 Famous Koryo-saram
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#7F1D1D] tabular-nums">
                  03 · Review Quiz
                </p>
                <p className="mt-1 font-serif text-base font-semibold text-[#261C18]">
                  5 Interactive Questions
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#7F1D1D] tabular-nums">
                  04 · English Study
                </p>
                <p className="mt-1 font-serif text-base font-semibold text-[#261C18]">
                  3 Everyday Expressions
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Koryo-saram History & Map */}
        <HistoryExplorer
          activeMapStopId={activeMapStopId}
          onSelectMapStop={setActiveMapStopId}
        />

        {/* Section 2: Interactive Biographies */}
        <BiographyGallery onJumpToMapStop={handleJumpToMapStop} />

        {/* Section 3: Five-Question Quiz */}
        <QuizSection />

        {/* Section 4: Three English Expressions */}
        <ExpressionsSection />
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#D8CBB5] bg-[#EFE7D6] py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-serif text-lg font-semibold text-[#7F1D1D]">
              Beyond Korea: Famous Koryo-saram
            </p>
            <p className="mt-1 text-xs text-[#5C4B43]">
              An educational history and English study guide for Korean and international university students.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#463832]">
            <a href="#history" className="hover:text-[#7F1D1D] whitespace-nowrap">
              History
            </a>
            <a href="#biographies" className="hover:text-[#7F1D1D] whitespace-nowrap">
              Biographies
            </a>
            <a href="#quiz" className="hover:text-[#7F1D1D] whitespace-nowrap">
              Quiz
            </a>
            <a href="#expressions" className="hover:text-[#7F1D1D] whitespace-nowrap">
              Expressions
            </a>
            <a href="#top" className="font-semibold text-[#7F1D1D] hover:underline whitespace-nowrap">
              Back to Top
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (under 15% sticky height cap) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 grid h-14 grid-cols-4 border-t border-[#C7B79C] bg-[#FAF6EE]/95 backdrop-blur-md md:hidden"
      >
        <a
          href="#history"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#463832] hover:text-[#7F1D1D]"
        >
          <Compass className="h-4 w-4 text-[#7F1D1D]" aria-hidden="true" />
          <span>History</span>
        </a>
        <a
          href="#biographies"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#463832] hover:text-[#7F1D1D]"
        >
          <BookOpen className="h-4 w-4 text-[#7F1D1D]" aria-hidden="true" />
          <span>People</span>
        </a>
        <a
          href="#quiz"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#463832] hover:text-[#7F1D1D]"
        >
          <HelpCircle className="h-4 w-4 text-[#7F1D1D]" aria-hidden="true" />
          <span>Quiz</span>
        </a>
        <a
          href="#expressions"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#463832] hover:text-[#7F1D1D]"
        >
          <MessageSquare className="h-4 w-4 text-[#7F1D1D]" aria-hidden="true" />
          <span>Phrases</span>
        </a>
      </nav>
    </div>
  );
}
