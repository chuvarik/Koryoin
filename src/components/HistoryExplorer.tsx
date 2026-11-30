import { useState } from 'react';
import { ChevronLeft, ChevronRight, Compass, MapPin } from 'lucide-react';
import {
  HISTORICAL_MAP_IMAGE,
  MAP_STOPS,
  TIMELINE_ERAS,
  type MapStop,
} from '../data/koryoData';

interface HistoryExplorerProps {
  activeMapStopId: string;
  onSelectMapStop: (id: string) => void;
}

export function HistoryExplorer({
  activeMapStopId,
  onSelectMapStop,
}: HistoryExplorerProps) {
  const [activeEraIndex, setActiveEraIndex] = useState(0);
  const [mapImageError, setMapImageError] = useState(false);

  const activeEra = TIMELINE_ERAS[activeEraIndex];
  const selectedStop: MapStop =
    MAP_STOPS.find((stop) => stop.id === activeMapStopId) || MAP_STOPS[0];

  const handlePrevEra = () => {
    setActiveEraIndex((prev) => (prev > 0 ? prev - 1 : TIMELINE_ERAS.length - 1));
  };

  const handleNextEra = () => {
    setActiveEraIndex((prev) => (prev < TIMELINE_ERAS.length - 1 ? prev + 1 : 0));
  };

  return (
    <section
      id="history"
      aria-labelledby="history-heading"
      className="border-t border-[#D8CBB5] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#7F1D1D]">
            Part 01 · Historical Background
          </p>
          <h2
            id="history-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#261C18] sm:text-4xl text-balance"
          >
            Who Are the Koryo-saram?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#463832] sm:text-lg">
            “Koryo-saram” means “people of Korea” in an old northern Korean dialect. Today, it is the name for ethnic Koreans who lived in the former Soviet Union and their families. Their journey across mountains, railways, and deserts is a story of courage and rebuilding.
          </p>
        </div>

        {/* Interactive Historical Migration Map */}
        <div className="mt-10 border border-[#D4C6AE] bg-[#FAF6EE] p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col gap-3 border-b border-[#DFD3BE] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#7F1D1D]">
                Interactive Historical Map · 1863–Present
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#261C18] sm:text-2xl">
                The 6,000-Kilometer Migration Route
              </h3>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-[#5C4B43]">
              <Compass className="h-4 w-4 text-[#7F1D1D]" aria-hidden="true" />
              <span>Tap any numbered marker on the map to read its story</span>
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Map Canvas */}
            <div className="lg:col-span-8">
              <div className="relative overflow-hidden border border-[#C7B79C] bg-[#EAE0CC] p-1.5 sm:p-2">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E5D8BF]">
                  {!mapImageError ? (
                    <img
                      src={HISTORICAL_MAP_IMAGE}
                      alt="Vintage archival map of East Asia, Siberia, and Central Asia showing the Koryo-saram migration route"
                      referrerPolicy="no-referrer"
                      onError={() => setMapImageError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#E5D8BF] p-6 text-center text-[#463832]">
                      <MapPin className="mb-2 h-8 w-8 text-[#7F1D1D]" aria-hidden="true" />
                      <p className="font-serif text-lg font-semibold">
                        Eurasian Migration Map (1863–1937)
                      </p>
                      <p className="mt-1 text-sm text-[#5C4B43]">
                        Korean Peninsula → Russian Far East → Siberia → Central Asia
                      </p>
                    </div>
                  )}

                  {/* Interactive Route Lines SVG */}
                  <svg
                    viewBox="0 0 100 56.25"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <path
                      d="M 58.5 38.5 Q 61.5 36.5 63.5 34.6 Q 55 24 44 23.9 Q 30 23.5 16.5 29.2"
                      fill="none"
                      stroke="#7F1D1D"
                      strokeWidth="0.65"
                      strokeDasharray="1.4 1.1"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Interactive Map Pins */}
                  {MAP_STOPS.map((stop) => {
                    const isSelected = stop.id === selectedStop.id;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        onClick={() => onSelectMapStop(stop.id)}
                        aria-label={`Stop ${stop.stepNumber}: ${stop.name}`}
                        aria-pressed={isSelected}
                        style={{
                          left: `${stop.xPercent}%`,
                          top: `${stop.yPercent}%`,
                        }}
                        className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7F1D1D] focus-visible:ring-offset-2"
                      >
                        <span
                          className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 font-mono text-xs sm:text-sm font-semibold shadow-sm transition-transform duration-150 tabular-nums ${
                            isSelected
                              ? 'scale-110 border-[#FAF6EE] bg-[#7F1D1D] text-[#FAF6EE]'
                              : 'border-[#7F1D1D] bg-[#FAF6EE]/95 text-[#7F1D1D] group-hover:scale-105 group-hover:bg-[#7F1D1D] group-hover:text-[#FAF6EE]'
                          }`}
                        >
                          {stop.stepNumber}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stop Quick Selector Row (accessible on small touch screens) */}
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {MAP_STOPS.map((stop) => {
                  const isSelected = stop.id === selectedStop.id;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => onSelectMapStop(stop.id)}
                      className={`min-h-[44px] border px-3 py-2 text-left transition-colors duration-150 ${
                        isSelected
                          ? 'border-[#7F1D1D] bg-[#7F1D1D] text-[#FAF6EE]'
                          : 'border-[#D4C6AE] bg-[#F6F0E4] text-[#261C18] hover:border-[#7F1D1D]'
                      }`}
                    >
                      <span
                        className={`block font-mono text-[11px] tabular-nums ${
                          isSelected ? 'text-[#EAD7C5]' : 'text-[#7F1D1D]'
                        }`}
                      >
                        0{stop.stepNumber} · {stop.years}
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-semibold">
                        {stop.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Map Inspector Panel */}
            <div className="flex flex-col justify-between border border-[#DFD3BE] bg-[#F6F0E4] p-5 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#DFD3BE] pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#7F1D1D] tabular-nums">
                    Stage 0{selectedStop.stepNumber} of 04
                  </span>
                  <span className="font-mono text-xs text-[#5C4B43] tabular-nums">
                    {selectedStop.years}
                  </span>
                </div>

                <h4 className="mt-4 font-serif text-2xl font-semibold text-[#261C18]">
                  {selectedStop.name}
                </h4>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#5C4B43]">
                  {selectedStop.region}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#261C18] sm:text-base">
                  {selectedStop.summary}
                </p>

                <div className="mt-5 border-t border-[#DFD3BE] pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#7F1D1D]">
                    People Connection
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#463832]">
                    {selectedStop.connection}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#DFD3BE] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    const idx = MAP_STOPS.findIndex((s) => s.id === selectedStop.id);
                    const prevIdx = idx > 0 ? idx - 1 : MAP_STOPS.length - 1;
                    onSelectMapStop(MAP_STOPS[prevIdx].id);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#C7B79C] bg-[#FAF6EE] px-3 py-2 text-xs font-semibold text-[#261C18] transition-colors hover:border-[#7F1D1D] hover:text-[#7F1D1D] whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = MAP_STOPS.findIndex((s) => s.id === selectedStop.id);
                    const nextIdx = idx < MAP_STOPS.length - 1 ? idx + 1 : 0;
                    onSelectMapStop(MAP_STOPS[nextIdx].id);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#7F1D1D] px-4 py-2 text-xs font-semibold text-[#FAF6EE] transition-colors hover:bg-[#5E1414] whitespace-nowrap shrink-0"
                >
                  <span>Next Stop</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Historical Timeline */}
        <div className="mt-10 border border-[#D4C6AE] bg-[#FAF6EE] p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#7F1D1D]">
                Chronological Archive
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#261C18] sm:text-2xl">
                Five Key Chapters in Koryo-saram History
              </h3>
            </div>
            <p className="font-mono text-xs text-[#5C4B43] tabular-nums">
              Era {activeEraIndex + 1} of {TIMELINE_ERAS.length}
            </p>
          </div>

          {/* Horizontal Era Tabs */}
          <div
            role="tablist"
            aria-label="Historical eras"
            className="mt-6 flex gap-2 overflow-x-auto pb-2"
          >
            {TIMELINE_ERAS.map((era, index) => {
              const isActive = index === activeEraIndex;
              return (
                <button
                  key={era.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveEraIndex(index)}
                  className={`min-h-[44px] shrink-0 border px-4 py-2 text-left transition-colors duration-150 ${
                    isActive
                      ? 'border-[#7F1D1D] bg-[#7F1D1D] text-[#FAF6EE]'
                      : 'border-[#D4C6AE] bg-[#F6F0E4] text-[#261C18] hover:border-[#7F1D1D]'
                  }`}
                >
                  <span
                    className={`block font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#EAD7C5]' : 'text-[#7F1D1D]'
                    }`}
                  >
                    {era.period}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold whitespace-nowrap">
                    {era.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Era Detail */}
          <div className="mt-5 grid grid-cols-1 gap-6 border-t border-[#DFD3BE] pt-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C4B43]">
                <span className="font-mono font-medium text-[#7F1D1D] tabular-nums">
                  {activeEra.period}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeEra.location}</span>
              </div>
              <h4 className="mt-2 font-serif text-2xl font-semibold text-[#261C18]">
                {activeEra.title}
              </h4>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-[#261C18]">
                {activeEra.summary}
              </p>
            </div>

            <div className="border border-[#DFD3BE] bg-[#F6F0E4] p-4 md:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#7F1D1D]">
                Archival Fact
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#463832]">
                {activeEra.keyDetail}
              </p>
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#DFD3BE] pt-3">
                <button
                  type="button"
                  onClick={handlePrevEra}
                  className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[#5C4B43] hover:text-[#7F1D1D]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Earlier</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextEra}
                  className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-[#7F1D1D] hover:text-[#5E1414]"
                >
                  <span>Later Era</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
