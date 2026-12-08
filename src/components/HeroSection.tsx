"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const titleGroupRef = useRef<HTMLHeadingElement>(null);
  const titleMaskRef = useRef<HTMLSpanElement>(null);
  const supportLeftRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLButtonElement>(null);
  const introPanelRef = useRef<HTMLDivElement>(null);

  const scrollToAbout = () => {
    const target = document.getElementById("about");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          motionOK: "(prefers-reduced-motion: no-preference)",
          motionReduce: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { motionOK } = context.conditions ?? { motionOK: true };

          if (motionOK) {
            // Fast, calm entrance — photograph stays completely static
            const introTl = gsap.timeline({
              defaults: { ease: "power3.out" },
            });

            introTl
              .from(titleMaskRef.current, {
                yPercent: 18,
                opacity: 0,
                duration: 0.45,
                clearProps: "transform",
              })
              .from(
                [supportLeftRef.current, introPanelRef.current, scrollCueRef.current],
                {
                  y: 10,
                  opacity: 0,
                  duration: 0.35,
                  stagger: 0.04,
                  clearProps: "transform",
                },
                "-=0.25"
              );

            // Scroll-linked motion: ONLY the main heading moves gently upward & scales slightly;
            // photograph, golden sphere, trees, sky, and foreground remain completely stationary.
            const scrollTl = gsap.timeline({
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 0.4,
              },
            });

            scrollTl
              .to(
                titleGroupRef.current,
                {
                  yPercent: -14,
                  scale: 0.92,
                  ease: "none",
                },
                0
              )
              .to(
                [supportLeftRef.current, introPanelRef.current, scrollCueRef.current],
                {
                  opacity: 0,
                  ease: "power1.in",
                  duration: 0.3,
                },
                0
              );
          } else {
            gsap.from(
              [
                titleMaskRef.current,
                supportLeftRef.current,
                introPanelRef.current,
                scrollCueRef.current,
              ],
              {
                opacity: 0,
                duration: 0.15,
                ease: "none",
              }
            );
          }
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      aria-label="Auroville Centre Hero"
      className="relative h-[100svh] min-h-[600px] max-h-[1160px] w-full overflow-hidden bg-[#1E2A1F]"
    >
      {/* LAYER 1: Static Background Matrimandir Photograph */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/images/matrimandir-bg.webp"
          alt=""
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover object-center select-none"
        />
      </div>

      {/* LAYER 2: Actual HTML Oversized Typography
          - Desktop (1280px+) & Landscape Tablet (1024px): Single-line ~90% content width,
            positioned high immediately below the header so only the bottom ~10% of central
            letters overlaps behind the top crown of the golden sphere.
          - Portrait Tablet (768px) & Mobile (360-430px): Two-line stacked above the sphere. */}
      <h1
        ref={titleGroupRef}
        className="pointer-events-none absolute inset-x-0 top-[11.5%] sm:top-[11%] lg:top-[12.5%] xl:top-[13%] z-10 m-0 flex justify-center px-5 sm:px-8 lg:px-12 select-none will-change-transform"
      >
        <span
          ref={titleMaskRef}
          className="block w-full max-w-[1680px] text-left lg:text-center font-display font-bold tracking-[-0.032em] leading-[0.88] text-[#FAF8F2] drop-shadow-[0_2px_18px_rgba(14,20,24,0.14)]"
        >
          <span className="block lg:inline text-[clamp(3.35rem,14.5vw,6rem)] md:text-[clamp(4.5rem,12vw,6.25rem)] lg:text-[clamp(4.8rem,9.6vw,10.75rem)]">
            Auroville
          </span>
          <span className="block lg:inline lg:ml-[0.09em] text-[clamp(3.35rem,14.5vw,6rem)] md:text-[clamp(4.5rem,12vw,6.25rem)] lg:text-[clamp(4.8rem,9.6vw,10.75rem)]">
            Centre
          </span>
        </span>
      </h1>

      {/* LAYER 3: Static Transparent Architectural Foreground (Locked 1:1 with Layer 1) */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        aria-hidden="true"
      >
        <img
          src="/images/matrimandir-fg.webp"
          alt="Matrimandir golden sphere and terracotta petals in Auroville"
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover object-center select-none"
        />
      </div>

      {/* Subtle bottom dark-botanical scrim for supporting text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 sm:h-36 bg-gradient-to-t from-[#0D130E]/55 via-[#0D130E]/18 to-transparent"
      />

      {/* LAYER 4: Supporting Content */}
      <div className="relative z-30 mx-auto flex h-full max-w-[1680px] flex-col justify-end px-5 pb-6 sm:px-8 sm:pb-8 lg:px-12 lg:pb-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          {/* Bottom-Left: Institutional pillars (Tablet & Desktop) */}
          <div
            ref={supportLeftRef}
            className="hidden sm:flex flex-col gap-2 text-[#FAF8F2]"
          >
            <ul className="flex flex-col gap-0.5 text-[13px] lg:text-[14px] font-medium tracking-[0.01em] leading-snug drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]">
              <li>Research</li>
              <li>Education</li>
              <li>Human Development</li>
            </ul>
            <span
              aria-hidden="true"
              className="mt-1 block h-[1.5px] w-7 bg-[#FAF8F2]/80"
            />
          </div>

          {/* Bottom-Center: Minimal Scroll Indicator (Tablet & Desktop) */}
          <button
            ref={scrollCueRef}
            type="button"
            onClick={scrollToAbout}
            aria-label="Scroll to About Auroville Centre"
            className="group hidden sm:inline-flex absolute left-1/2 -translate-x-1/2 bottom-8 lg:bottom-10 min-h-[44px] min-w-[44px] flex-col items-center justify-end gap-2 pb-1 text-[#FAF8F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF8F2] cursor-pointer"
          >
            <span className="text-[10px] font-medium tracking-[0.22em] uppercase opacity-85">
              Scroll
            </span>
            <svg
              width="12"
              height="24"
              viewBox="0 0 12 24"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-200 ease-out group-hover:translate-y-1"
            >
              <line
                x1="6"
                y1="0"
                x2="6"
                y2="21"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.8"
              />
              <path
                d="M2 17.5L6 21.5L10 17.5"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </button>

          {/* Bottom-Right (Desktop/Tablet) & Lower Panel (Mobile): Translucent Institutional Panel */}
          <div
            ref={introPanelRef}
            className="w-full sm:w-[290px] md:w-[305px] lg:w-[350px] xl:w-[365px] rounded-xl border border-[#FAF8F2]/18 bg-[#151D16]/48 p-5 sm:p-6 text-[#FAF8F2] backdrop-blur-md"
          >
            <p className="text-[14px] sm:text-[15px] font-normal leading-[1.55] text-[#FAF8F2]/95">
              A think tank from Auroville for humanity as a whole — a
              transformative space for integral education, lifelong learning,
              and research.
            </p>

            <div className="mt-4 pt-3 border-t border-[#FAF8F2]/14">
              <button
                type="button"
                onClick={scrollToAbout}
                className="group inline-flex min-h-[44px] items-center gap-3 text-[13px] font-medium text-[#FAF8F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF8F2] cursor-pointer"
              >
                <span className="circle-arrow-btn h-9 w-9 border-[#FAF8F2]/45 text-[#FAF8F2] group-hover:border-[#FAF8F2] group-hover:bg-[#FAF8F2]/10">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3 8H13M13 8L9 4M13 8L9 12"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                  </svg>
                </span>
                <span className="relative after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-px after:bg-[#FAF8F2] after:scale-x-0 after:origin-left after:transition-transform after:duration-200 group-hover:after:scale-x-100">
                  Explore the Centre
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
