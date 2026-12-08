"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Areas of Work", href: "#areas-of-work" },
  { label: "Explore", href: "#explore-auroville" },
  { label: "SAIIER Unfolds", href: "#saiier-unfolds" },
  { label: "Insights", href: "#insights" },
];

export function Header() {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > window.innerHeight * 0.68);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(dividerRef.current, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.8,
          ease: "power3.out",
        });
      });
      return () => mm.revert();
    },
    { scope: headerRef }
  );

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolledPastHero || menuOpen
            ? "bg-[#F7F2E9]/94 text-[#1E2A1F] backdrop-blur-md"
            : "bg-gradient-to-b from-[#0E151B]/52 via-[#0E151B]/20 to-transparent text-[#FAF8F2]"
        }`}
      >
        <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-14">
          <div className="flex items-center justify-between pt-4 pb-3 sm:pt-5 sm:pb-3.5">
            {/* Refined institutional wordmark */}
            <div className="flex items-baseline gap-4">
              <Link
                href="/"
                className="font-display text-[15px] sm:text-[16px] font-medium tracking-[-0.01em] leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              >
                Auroville Centre
              </Link>
              <span
                className={`hidden sm:inline text-[12px] font-normal transition-colors duration-300 ${
                  scrolledPastHero || menuOpen ? "text-[#55594C]" : "text-[#FAF8F2]/75"
                }`}
              >
                Auroville, Tamil Nadu
              </span>
            </div>

            {/* Desktop navigation (1280px+); compact menu at 1024px and below per responsive reference */}
            <nav
              aria-label="Primary navigation"
              className="hidden xl:flex items-center gap-9 2xl:gap-12"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="editorial-link text-[13px] xl:text-[14px] font-normal tracking-[0.005em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Tablet (1024px & 768px) & Mobile compact menu toggle */}
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="xl:hidden inline-flex h-11 w-11 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current cursor-pointer"
            >
              <svg
                width="24"
                height="16"
                viewBox="0 0 24 16"
                fill="none"
                aria-hidden="true"
                className="overflow-visible"
              >
                <line
                  x1="0"
                  y1={menuOpen ? "8" : "3"}
                  x2="24"
                  y2={menuOpen ? "8" : "3"}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="transition-transform duration-200 origin-center"
                  style={{
                    transform: menuOpen ? "rotate(45deg)" : "none",
                  }}
                />
                <line
                  x1="6"
                  y1={menuOpen ? "8" : "13"}
                  x2="24"
                  y2={menuOpen ? "8" : "13"}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="transition-transform duration-200 origin-center"
                  style={{
                    transform: menuOpen ? "rotate(-45deg) translateX(-3px)" : "none",
                  }}
                />
              </svg>
            </button>
          </div>

          {/* Thin horizontal divider */}
          <div
            ref={dividerRef}
            className={`h-px w-full transition-colors duration-300 ${
              scrolledPastHero || menuOpen ? "bg-[#1E2A1F]/14" : "bg-[#FAF8F2]/35"
            }`}
          />
        </div>
      </header>

      {/* Tablet & Mobile full-screen ivory drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden fixed inset-0 z-40 bg-[#F7F2E9] text-[#1E2A1F] px-6 sm:px-10 pt-24 pb-10 flex flex-col justify-between overflow-y-auto"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="min-h-[56px] flex items-center justify-between border-b border-[#1E2A1F]/12 font-display text-[26px] sm:text-[30px] font-medium tracking-[-0.02em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A1F]"
              >
                <span>{item.label}</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M4 10H16M16 10L10.5 4.5M16 10L10.5 15.5"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                </svg>
              </a>
            ))}
          </nav>

          <p className="text-[14px] text-[#55594C] leading-relaxed max-w-[38ch]">
            A think tank from Auroville for humanity as a whole, associated with SAIIER in Auroville, Tamil Nadu, India.
          </p>
        </div>
      )}
    </>
  );
}
