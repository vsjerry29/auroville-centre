"use client";

import { useState } from "react";
import { SAIIER_UNFOLDS_EDITIONS } from "@/data/aurovilleContent";

const FOLIO_ROTATIONS = ["-3.5deg", "-1.2deg", "1.4deg", "3.6deg"];

export function SaiierUnfoldsSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [unfolded, setUnfolded] = useState(false);
  const active = SAIIER_UNFOLDS_EDITIONS[selectedIdx];

  return (
    <section
      id="saiier-unfolds"
      aria-labelledby="saiier-heading"
      className="bg-[#F7F2E9] text-[#1E2A1F] px-5 pt-4 pb-20 sm:px-8 sm:pb-28 lg:px-14 lg:pb-36"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="h-px w-full bg-[#1E2A1F]/14 mb-14 sm:mb-20" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          {/* Left: Heading, supporting copy, edition rows, CTA */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <h2
              id="saiier-heading"
              className="font-display font-medium tracking-[-0.035em] leading-[1.02] text-[#1E2A1F]"
              style={{ fontSize: "var(--text-h2)" }}
            >
              SAIIER Unfolds
            </h2>

            <p
              className="leading-[1.6] text-[#55594C] max-w-[46ch]"
              style={{ fontSize: "var(--text-lead)" }}
            >
              SAIIER&apos;s monthly publication sharing updates, essays on
              Integral Education, and community dialogues across Auroville&apos;s
              schools and research centres.
            </p>

            {/* Interactive edition rows (hover, focus, or click updates featured preview smoothly) */}
            <div
              role="tablist"
              aria-label="SAIIER Unfolds Editions"
              className="w-full border-t border-[#1E2A1F]/12"
            >
              {SAIIER_UNFOLDS_EDITIONS.map((ed, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={ed.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onMouseEnter={() => {
                      setSelectedIdx(idx);
                      setUnfolded(true);
                    }}
                    onFocus={() => setSelectedIdx(idx)}
                    onClick={() => {
                      setSelectedIdx(idx);
                      setUnfolded(true);
                    }}
                    className={`group w-full min-h-[50px] flex items-baseline justify-between gap-4 border-b border-[#1E2A1F]/12 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A1F] cursor-pointer ${
                      isSelected
                        ? "text-[#1E2A1F]"
                        : "text-[#55594C] hover:text-[#1E2A1F]"
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span
                        className={`font-display text-[15px] transition-transform duration-200 ${
                          isSelected ? "font-medium translate-x-1" : "font-normal group-hover:translate-x-0.5"
                        }`}
                      >
                        {ed.edition}
                      </span>
                      <span className="text-[13px] opacity-80 hidden sm:inline">
                        {ed.title}
                      </span>
                    </span>
                    <span
                      className={`text-[12px] shrink-0 transition-colors duration-200 ${
                        isSelected ? "text-[#B5643E] font-medium" : "text-[#55594C]"
                      }`}
                    >
                      {ed.date}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <a
                href="https://saiier.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 text-[14px] font-medium text-[#1E2A1F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E2A1F]"
              >
                <span className="circle-arrow-btn border-[#1E2A1F]/35 text-[#1E2A1F] group-hover:border-[#1E2A1F] group-hover:bg-[#1E2A1F] group-hover:text-[#F7F2E9]">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3 8H13M13 8L9 4M13 8L9 12"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                  </svg>
                </span>
                <span className="editorial-link">Visit SAIIER archive</span>
              </a>
            </div>
          </div>

          {/* Right: Top row of 4 small angled edition covers + larger featured editorial spread below */}
          <div className="lg:col-span-7">
            <div
              className="relative mx-auto max-w-[660px]"
              style={{ perspective: "1400px" }}
            >
              {/* Top row of 4 interactive edition covers */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
                {SAIIER_UNFOLDS_EDITIONS.map((ed, idx) => {
                  const isSelected = idx === selectedIdx;
                  return (
                    <button
                      key={ed.id}
                      type="button"
                      onMouseEnter={() => {
                        setSelectedIdx(idx);
                        setUnfolded(true);
                      }}
                      onFocus={() => setSelectedIdx(idx)}
                      onClick={() => {
                        setSelectedIdx(idx);
                        setUnfolded((prev) => (isSelected ? !prev : true));
                      }}
                      style={{
                        transform: isSelected
                          ? "translateY(-8px) rotate(0deg)"
                          : `rotate(${FOLIO_ROTATIONS[idx]})`,
                      }}
                      className={`group relative text-left rounded-[2px] border p-3 transition-all duration-300 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A1F] ${
                        isSelected
                          ? "z-20 border-[#1E2A1F]/30 bg-[#FAF8F2] shadow-[0_18px_34px_rgba(30,42,31,0.14)]"
                          : "z-10 border-[#1E2A1F]/12 bg-[#EFE7D8] shadow-[0_8px_18px_rgba(30,42,31,0.07)] hover:-translate-y-1 hover:bg-[#FAF8F2]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-2 w-px bg-[#1E2A1F]/10"
                      />
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E5D6C3] mb-2.5">
                        <img
                          src={ed.coverImage}
                          alt={`${ed.edition} cover`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <span className="block font-display text-[12px] font-medium text-[#1E2A1F]">
                        {ed.edition}
                      </span>
                      <span className="block text-[11px] text-[#55594C] mt-0.5">
                        {ed.date}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Featured editorial spread below */}
              <div
                onMouseEnter={() => setUnfolded(true)}
                onMouseLeave={() => setUnfolded(false)}
                className="relative"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-3 -bottom-2 top-2 rounded-[2px] border border-[#1E2A1F]/10 bg-[#E5D6C3] shadow-[0_14px_30px_rgba(30,42,31,0.08)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-1.5 -bottom-1 top-1 rounded-[2px] border border-[#1E2A1F]/10 bg-[#F3ECE0]"
                />

                <article
                  aria-live="polite"
                  className={`relative rounded-[2px] border border-[#1E2A1F]/14 bg-[#FAF8F2] p-6 sm:p-8 shadow-[0_20px_44px_rgba(30,42,31,0.12)] transition-transform duration-500 ease-out ${
                    unfolded ? "-translate-y-1" : ""
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="hidden sm:block pointer-events-none absolute inset-y-4 left-1/2 w-px bg-gradient-to-b from-transparent via-[#1E2A1F]/12 to-transparent"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-stretch">
                    <div className="sm:col-span-6 flex flex-col justify-between">
                      <div>
                        <p className="font-display text-[24px] sm:text-[28px] font-medium tracking-[-0.025em] leading-[1.02] text-[#1E2A1F]">
                          SAIIER
                          <span className="block">Unfolds</span>
                        </p>
                        <p className="mt-2 text-[13px] font-medium text-[#B5643E] transition-opacity duration-300">
                          {active.edition} — {active.date}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#1E2A1F]/10">
                        <h3 className="font-display text-[17px] font-medium text-[#1E2A1F] leading-snug">
                          {active.title}
                        </h3>
                        <p className="mt-2 text-[14px] leading-[1.58] text-[#55594C]">
                          {active.summary}
                        </p>
                      </div>
                    </div>

                    <div className="sm:col-span-6 flex flex-col justify-between gap-4">
                      {/* Crossfading edition cover inside the spread */}
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E5D6C3]">
                        {SAIIER_UNFOLDS_EDITIONS.map((ed, idx) => (
                          <img
                            key={ed.id}
                            src={ed.coverImage}
                            alt={ed.title}
                            loading="lazy"
                            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ease-out ${
                              idx === selectedIdx ? "opacity-100" : "opacity-0 pointer-events-none"
                            }`}
                          />
                        ))}
                      </div>
                      <ul className="flex flex-col gap-1 text-[12px] text-[#55594C] border-t border-[#1E2A1F]/10 pt-3">
                        {active.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
