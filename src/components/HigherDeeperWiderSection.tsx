"use client";

import { useState } from "react";
import { HIGHER_DEEPER_WIDER } from "@/data/aurovilleContent";

export function HigherDeeperWiderSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HIGHER_DEEPER_WIDER[activeIndex];

  return (
    <section
      id="higher-deeper-wider"
      aria-labelledby="hdw-heading"
      className="relative min-h-[76vh] sm:min-h-[82vh] w-full overflow-hidden bg-[#1E2A1F] text-[#FAF8F2] flex items-stretch"
    >
      {/* Full-width crossfading atmospheric photography */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {HIGHER_DEEPER_WIDER.map((item, idx) => (
          <img
            key={item.id}
            src={item.image}
            alt={item.alt}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
              idx === activeIndex ? "opacity-100 scale-100" : "opacity-0 scale-[1.03]"
            }`}
          />
        ))}
        {/* Architectural dark-green editorial scrim for crisp text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#131C14]/82 via-[#131C14]/45 to-[#131C14]/72" />
      </div>

      {/* Content integrated directly over full-width photography */}
      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-5 py-16 sm:px-8 sm:py-24 lg:px-14 lg:py-28 flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
        <h2 id="hdw-heading" className="sr-only">
          Higher, Deeper, Wider — Integral Education Framework
        </h2>

        {/* Left: Large stacked chapter typography */}
        <div
          role="tablist"
          aria-label="Integral Education Chapters"
          className="flex flex-col items-start gap-1 sm:gap-2"
        >
          {HIGHER_DEEPER_WIDER.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`text-left font-display font-medium tracking-[-0.04em] leading-[0.96] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF8F2] cursor-pointer ${
                  isSelected
                    ? "text-[#FAF8F2] translate-x-2"
                    : "text-[#FAF8F2]/42 hover:text-[#FAF8F2]/80"
                }`}
                style={{ fontSize: "clamp(3.25rem, 2rem + 4.8vw, 7.25rem)" }}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Right: Active chapter description & link */}
        <div
          aria-live="polite"
          className="max-w-[44ch] border-t border-[#FAF8F2]/25 pt-6 flex flex-col gap-5"
        >
          <div>
            <p className="text-[14px] font-medium text-[#E5D6C3]">
              {current.subtitle}
            </p>
            <p
              className="mt-2.5 leading-[1.62] text-[#FAF8F2]/92"
              style={{ fontSize: "var(--text-lead)" }}
            >
              {current.description}
            </p>
          </div>

          <div>
            <a
              href="https://aurovillecentre.org/about/approach/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3.5 text-[14px] font-medium text-[#FAF8F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF8F2]"
            >
              <span className="circle-arrow-btn border-[#FAF8F2]/45 text-[#FAF8F2] group-hover:border-[#FAF8F2] group-hover:bg-[#FAF8F2] group-hover:text-[#1E2A1F]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 8H13M13 8L9 4M13 8L9 12"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                </svg>
              </span>
              <span className="editorial-link">Explore our approach</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
