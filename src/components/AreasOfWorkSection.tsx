"use client";

import { useState } from "react";
import { AREAS_OF_WORK } from "@/data/aurovilleContent";

const RADIAL_COORDS = [
  { angleDeg: -90, x: 200, y: 56 },
  { angleDeg: -30, x: 325, y: 128 },
  { angleDeg: 30, x: 325, y: 272 },
  { angleDeg: 90, x: 200, y: 344 },
  { angleDeg: 150, x: 75, y: 272 },
  { angleDeg: -150, x: 75, y: 128 },
];

export function AreasOfWorkSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeArea = AREAS_OF_WORK[activeIdx];

  return (
    <section
      id="areas-of-work"
      aria-labelledby="areas-heading"
      className="bg-[#F7F2E9] text-[#1E2A1F] px-5 pt-8 pb-20 sm:px-8 sm:pb-28 lg:px-14 lg:pb-36"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="h-px w-full bg-[#1E2A1F]/14 mb-12 sm:mb-16" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-12 lg:mb-16">
          <div className="lg:col-span-6">
            <h2
              id="areas-heading"
              className="font-display font-medium tracking-[-0.035em] leading-[1.02] text-[#1E2A1F]"
              style={{ fontSize: "var(--text-h2)" }}
            >
              Six interconnected areas of work
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p
              className="text-[#55594C] leading-[1.6] max-w-[46ch]"
              style={{ fontSize: "var(--text-body)" }}
            >
              Inspired by the radial geometry of Auroville&apos;s Galaxy Plan,
              six interrelated streams weave inner inquiry with societal and
              ecological transformation.
            </p>
          </div>
        </div>

        {/* Galaxy-Plan Inspired Interactive Composition */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left: Interactive Galaxy Radial Constellation + Discipline List */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Radial Constellation SVG (visible on sm+) */}
            <div className="hidden sm:block relative mx-auto w-full max-w-[380px]">
              <svg
                viewBox="0 0 400 400"
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Radial diagram of the six areas of work"
              >
                {/* Concentric Galaxy rings */}
                <circle
                  cx="200"
                  cy="200"
                  r="144"
                  fill="none"
                  stroke="#1E2A1F"
                  strokeOpacity="0.14"
                  strokeWidth="1"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="92"
                  fill="none"
                  stroke="#1E2A1F"
                  strokeOpacity="0.1"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="24"
                  fill="#E5D6C3"
                  stroke="#1E2A1F"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />
                <circle cx="200" cy="200" r="5" fill="#B5643E" />

                {/* Connecting spokes & interactive nodes */}
                {AREAS_OF_WORK.map((area, idx) => {
                  const pt = RADIAL_COORDS[idx];
                  const isSelected = idx === activeIdx;
                  return (
                    <g key={area.id}>
                      <line
                        x1="200"
                        y1="200"
                        x2={pt.x}
                        y2={pt.y}
                        stroke={isSelected ? "#B5643E" : "#1E2A1F"}
                        strokeOpacity={isSelected ? 0.75 : 0.16}
                        strokeWidth={isSelected ? 1.5 : 1}
                      />
                      <g
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${area.title}`}
                        onClick={() => setActiveIdx(idx)}
                        onMouseEnter={() => setActiveIdx(idx)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveIdx(idx);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 32 : 24}
                          fill={isSelected ? "#1E2A1F" : "#F7F2E9"}
                          stroke={isSelected ? "#B5643E" : "#1E2A1F"}
                          strokeOpacity={isSelected ? 1 : 0.25}
                          strokeWidth="1.25"
                        />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 6 : 4}
                          fill={isSelected ? "#E5D6C3" : "#1E2A1F"}
                        />
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Accessible interactive discipline list (all 6 visible on every device) */}
            <div
              role="tablist"
              aria-label="Six interconnected areas of work"
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 border-t border-[#1E2A1F]/12"
            >
              {AREAS_OF_WORK.map((area, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={area.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="area-showcase-panel"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className={`min-h-[48px] flex items-center justify-between gap-3 border-b border-[#1E2A1F]/12 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A1F] cursor-pointer ${
                      isSelected
                        ? "text-[#1E2A1F] font-medium"
                        : "text-[#55594C] hover:text-[#1E2A1F]"
                    }`}
                  >
                    <span className="font-display text-[15px] sm:text-[16px] tracking-[-0.01em]">
                      {area.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-transform duration-200 ${
                        isSelected ? "bg-[#B5643E] scale-125" : "bg-[#1E2A1F]/20 scale-100"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Substantial Expanding Photographic & Editorial Experience */}
          <div
            id="area-showcase-panel"
            role="tabpanel"
            aria-live="polite"
            className="lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-tl-[clamp(64px,10vw,160px)] rounded-br-[clamp(64px,10vw,160px)] bg-[#E5D6C3]">
              {AREAS_OF_WORK.map((area, idx) => (
                <img
                  key={area.id}
                  src={area.image}
                  alt={area.alt}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-500 ease-out ${
                    idx === activeIdx
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-[1.03] pointer-events-none"
                  }`}
                />
              ))}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-4 border-t border-[#1E2A1F]/12 pt-5">
              <div>
                <h3
                  className="font-display font-medium tracking-[-0.025em] text-[#1E2A1F]"
                  style={{ fontSize: "var(--text-h3)" }}
                >
                  {activeArea.title}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[#B5643E]">
                  {activeArea.themes}
                </p>
              </div>

              <p
                className="leading-[1.62] text-[#1E2A1F]/85 max-w-[54ch]"
                style={{ fontSize: "var(--text-body)" }}
              >
                {activeArea.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
