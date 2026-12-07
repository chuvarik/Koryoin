import { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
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
      className="border-t border-[#C4B7A1] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 border-b border-[#C4B7A1] pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#5B1214]">
              Section 01 · Historical Atlas
            </p>
            <h2
              id="history-heading"
              className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#1C1613] sm:text-4xl text-balance"
            >
              History of the Koryo-saram
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3F3530]">
            “Koryo-saram” refers to ethnic Koreans of the former Soviet Union. Select a marker or era to follow their route.
          </p>
        </div>

        {/* Interactive Map Plate */}
        <div className="mt-8 border border-[#B5A791] bg-[#F2ECE1] p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Map Canvas */}
            <div className="lg:col-span-8">
              <div className="relative overflow-hidden border border-[#B5A791] bg-[#DFD4BF] p-1.5">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#DDD0B8]">
                  {!mapImageError ? (
                    <img
                      src={HISTORICAL_MAP_IMAGE}
                      alt="Archival Eurasian map showing the Koryo-saram migration route"
                      referrerPolicy="no-referrer"
                      onError={() => setMapImageError(true)}
                      className="h-full w-full object-cover archival-photo"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#DDD0B8] p-6 text-center text-[#3F3530]">
                      <MapPin className="mb-2 h-7 w-7 text-[#5B1214]" aria-hidden="true" />
                      <p className="font-serif text-lg font-semibold">
                        Eurasian Migration Route (1863–1937)
                      </p>
                    </div>
                  )}

                  <svg
                    viewBox="0 0 100 56.25"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <path
                      d="M 58.5 38.5 Q 61.5 36.5 63.5 34.6 Q 55 24 44 23.9 Q 30 23.5 16.5 29.2"
                      fill="none"
                      stroke="#5B1214"
                      strokeWidth="0.7"
                      strokeDasharray="1.4 1.1"
                      strokeLinecap="round"
                    />
                  </svg>

                  {MAP_STOPS.map((stop) => {
                    const isSelected = stop.id === selectedStop.id;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        onClick={() => onSelectMapStop(stop.id)}
                        aria-label={`Stage ${stop.stepNumber}: ${stop.name}`}
                        aria-pressed={isSelected}
                        style={{
                          left: `${stop.xPercent}%`,
                          top: `${stop.yPercent}%`,
                        }}
                        className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B1214] focus-visible:ring-offset-2"
                      >
                        <span
                          className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 font-mono text-xs sm:text-sm font-semibold transition-transform duration-150 tabular-nums ${
                            isSelected
                              ? 'scale-110 border-[#F2ECE1] bg-[#5B1214] text-[#F2ECE1]'
                              : 'border-[#5B1214] bg-[#F2ECE1] text-[#5B1214] group-hover:scale-105 group-hover:bg-[#5B1214] group-hover:text-[#F2ECE1]'
                          }`}
                        >
                          {stop.stepNumber}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {MAP_STOPS.map((stop) => {
                  const isSelected = stop.id === selectedStop.id;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => onSelectMapStop(stop.id)}
                      className={`min-h-[44px] border px-3 py-2 text-left transition-colors duration-150 ${
                        isSelected
                          ? 'border-[#5B1214] bg-[#5B1214] text-[#F2ECE1]'
                          : 'border-[#C4B7A1] bg-[#EBE3D3] text-[#1C1613] hover:border-[#5B1214]'
                      }`}
                    >
                      <span
                        className={`block font-mono text-[11px] tabular-nums ${
                          isSelected ? 'text-[#DFC8C0]' : 'text-[#5B1214]'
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

            {/* Map Record Card */}
            <div className="flex flex-col justify-between border border-[#C4B7A1] bg-[#EBE3D3] p-5 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#C4B7A1] pb-2.5 font-mono text-xs text-[#5B1214] tabular-nums">
                  <span>STAGE 0{selectedStop.stepNumber}</span>
                  <span className="text-[#4E423B]">{selectedStop.years}</span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1C1613]">
                  {selectedStop.name}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#4E423B]">
                  {selectedStop.region}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#1C1613]">
                  {selectedStop.summary}
                </p>

                <div className="mt-4 border-t border-[#C4B7A1] pt-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5B1214]">
                    Key Connection
                  </p>
                  <p className="mt-1 text-sm leading-snug text-[#3F3530]">
                    {selectedStop.connection}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#C4B7A1] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    const idx = MAP_STOPS.findIndex((s) => s.id === selectedStop.id);
                    const prevIdx = idx > 0 ? idx - 1 : MAP_STOPS.length - 1;
                    onSelectMapStop(MAP_STOPS[prevIdx].id);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1 border border-[#B5A791] bg-[#F2ECE1] px-3 py-2 text-xs font-semibold text-[#1C1613] transition-colors hover:border-[#5B1214] hover:text-[#5B1214] whitespace-nowrap shrink-0"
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
                  className="inline-flex min-h-[44px] items-center gap-1 bg-[#5B1214] px-4 py-2 text-xs font-semibold text-[#F2ECE1] transition-colors hover:bg-[#430D0E] whitespace-nowrap shrink-0"
                >
                  <span>Next Stop</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Chronological Archive Bar */}
        <div className="mt-6 border border-[#B5A791] bg-[#F2ECE1] p-4 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold text-[#1C1613]">
              Chronology: Five Historical Eras
            </h3>
            <span className="font-mono text-xs text-[#4E423B] tabular-nums">
              {activeEraIndex + 1} / {TIMELINE_ERAS.length}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Historical eras"
            className="mt-4 flex gap-2 overflow-x-auto pb-1"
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
                  className={`min-h-[44px] shrink-0 border px-3.5 py-2 text-left transition-colors duration-150 ${
                    isActive
                      ? 'border-[#5B1214] bg-[#5B1214] text-[#F2ECE1]'
                      : 'border-[#C4B7A1] bg-[#EBE3D3] text-[#1C1613] hover:border-[#5B1214]'
                  }`}
                >
                  <span
                    className={`block font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#DFC8C0]' : 'text-[#5B1214]'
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

          <div className="mt-4 flex flex-col justify-between gap-4 border-t border-[#C4B7A1] pt-4 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#4E423B]">
                <span className="font-medium text-[#5B1214] tabular-nums">{activeEra.period}</span>
                <span aria-hidden="true">·</span>
                <span>{activeEra.location}</span>
              </div>
              <p className="mt-1.5 text-base leading-relaxed text-[#1C1613]">
                {activeEra.summary} <span className="text-[#3F3530]">{activeEra.keyDetail}</span>
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handlePrevEra}
                className="inline-flex min-h-[44px] items-center gap-1 border border-[#B5A791] bg-[#EBE3D3] px-3 py-2 text-xs font-semibold text-[#1C1613] hover:border-[#5B1214] hover:text-[#5B1214] whitespace-nowrap"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Earlier</span>
              </button>
              <button
                type="button"
                onClick={handleNextEra}
                className="inline-flex min-h-[44px] items-center gap-1 border border-[#5B1214] bg-[#5B1214] px-3.5 py-2 text-xs font-semibold text-[#F2ECE1] hover:bg-[#430D0E] whitespace-nowrap"
              >
                <span>Later Era</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
