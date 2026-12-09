"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import {
  ATLAS_LANDMARKS,
  type AtlasCategory,
} from "@/data/aurovilleAtlasData";

const AurovilleAtlasMap = dynamic(
  () => import("@/components/AurovilleAtlasMap").then((m) => m.AurovilleAtlasMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[440px] sm:h-[520px] lg:h-[600px] w-full border border-[#1E2A1F]/15 bg-[#EFE7D8] flex items-center justify-center text-[13px] text-[#55594C]">
        Loading Auroville Atlas…
      </div>
    ),
  }
);

const CATEGORIES: AtlasCategory[] = [
  "All",
  "Peace Area",
  "Civic & Public",
  "Culture & Research",
];

export function ExploreAurovilleSection() {
  const [activeCategory, setActiveCategory] = useState<AtlasCategory>("All");
  const [selectedId, setSelectedId] = useState<string>(ATLAS_LANDMARKS[0].id);
  const [showGalaxyOverlay, setShowGalaxyOverlay] = useState<boolean>(true);
  const [resetSignal, setResetSignal] = useState<number>(0);

  const filteredLandmarks = useMemo(() => {
    if (activeCategory === "All") return ATLAS_LANDMARKS;
    return ATLAS_LANDMARKS.filter((l) => l.category === activeCategory);
  }, [activeCategory]);

  const selected =
    ATLAS_LANDMARKS.find((l) => l.id === selectedId) ?? ATLAS_LANDMARKS[0];

  const handleCategoryChange = (cat: AtlasCategory) => {
    setActiveCategory(cat);
    const nextList =
      cat === "All"
        ? ATLAS_LANDMARKS
        : ATLAS_LANDMARKS.filter((l) => l.category === cat);
    if (nextList.length > 0 && !nextList.some((l) => l.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section
      id="explore-auroville"
      aria-labelledby="explore-heading"
      className="bg-[#F7F2E9] text-[#1E2A1F] px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36"
    >
      <div className="mx-auto max-w-[1680px]">
        {/* Section header & map controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8 sm:mb-10">
          <div>
            <h2
              id="explore-heading"
              className="font-display font-medium tracking-[-0.035em] leading-[1.02] text-[#1E2A1F]"
              style={{ fontSize: "var(--text-h2)" }}
            >
              Explore Auroville
            </h2>
            <p
              className="mt-3 leading-[1.6] text-[#55594C] max-w-[54ch]"
              style={{ fontSize: "var(--text-body)" }}
            >
              An interactive geographical atlas of verified Auroville landmarks
              and existing infrastructure, paired with an optional Galaxy Plan
              concept overlay.
            </p>
          </div>

          {/* Category filter, Galaxy overlay toggle & Reset */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-b border-[#1E2A1F]/12 py-2.5">
            {CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`min-h-[38px] text-[13px] transition-colors cursor-pointer ${
                    active
                      ? "font-medium text-[#1E2A1F] underline underline-offset-4 decoration-[#B5643E]"
                      : "text-[#55594C] hover:text-[#1E2A1F]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}

            <span aria-hidden="true" className="h-4 w-px bg-[#1E2A1F]/15 hidden sm:inline-block" />

            <button
              type="button"
              onClick={() => setShowGalaxyOverlay((v) => !v)}
              className={`min-h-[38px] inline-flex items-center gap-2 text-[13px] cursor-pointer ${
                showGalaxyOverlay ? "font-medium text-[#B5643E]" : "text-[#55594C]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full border border-[#B5643E] ${
                  showGalaxyOverlay ? "bg-[#B5643E]" : "bg-transparent"
                }`}
              />
              <span>Galaxy Plan Overlay</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedId(ATLAS_LANDMARKS[0].id);
                setResetSignal((n) => n + 1);
              }}
              className="min-h-[38px] text-[13px] text-[#55594C] hover:text-[#1E2A1F] underline underline-offset-4 cursor-pointer"
            >
              Reset View
            </button>
          </div>
        </div>

        {/* Dominant Atlas Map (8 cols) + Contextual Information Panel (4 cols) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-start">
          <div className="lg:col-span-8">
            <AurovilleAtlasMap
              landmarks={filteredLandmarks}
              selectedId={selectedId}
              onSelect={setSelectedId}
              showGalaxyOverlay={showGalaxyOverlay}
              resetSignal={resetSignal}
            />

            {/* Legend clearly distinguishing Existing Infrastructure vs Proposed Concept */}
            <div className="hidden mt-3 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#55594C]">
              <div className="flex flex-wrap items-center gap-5">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1E2A1F]" />
                  <span>Existing Infrastructure (OpenStreetMap)</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-0.5 w-5 border-t border-dashed border-[#B5643E]" />
                  <span>Proposed Galaxy Concept Rings</span>
                </span>
              </div>
              <span>Data © OpenStreetMap contributors · Tiles via OpenFreeMap</span>
            </div>
          </div>

          {/* Contextual Information Panel */}
          <aside
            aria-live="polite"
            className="lg:col-span-4 flex flex-col gap-5 border-t border-[#1E2A1F]/15 pt-6 lg:border-t-0 lg:pt-0"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5D6C3]">
              <img
                src={selected.image}
                alt={selected.alt}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="border-b border-[#1E2A1F]/12 pb-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[12px] font-medium text-[#B5643E]">
                  {selected.category}
                </span>
                <span className="text-[11px] text-[#55594C]">
                  {selected.status}
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-[24px] sm:text-[26px] font-medium tracking-[-0.02em] text-[#1E2A1F]">
                {selected.name}
              </h3>
              <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.6] text-[#55594C]">
                {selected.description}
              </p>
              <p className="mt-3 text-[11px] text-[#55594C]/80">
                {selected.osmSource}
              </p>
            </div>

            {/* Landmark quick-select list */}
            <div className="flex flex-col divide-y divide-[#1E2A1F]/10">
              {filteredLandmarks.map((lm) => {
                const active = lm.id === selectedId;
                return (
                  <button
                    key={lm.id}
                    type="button"
                    onClick={() => setSelectedId(lm.id)}
                    className={`min-h-[42px] flex items-center justify-between py-2 text-left text-[13px] transition-colors cursor-pointer ${
                      active
                        ? "font-medium text-[#1E2A1F]"
                        : "text-[#55594C] hover:text-[#1E2A1F]"
                    }`}
                  >
                    <span>{lm.name}</span>
                    <span className="text-[11px] text-[#55594C]">
                      {lm.category}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
