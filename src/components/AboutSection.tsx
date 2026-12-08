"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Scroll-scrubbed masked reveal of the curved architectural frame
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: "inset(18% 0% 0% 0% round 0 360px 0 0)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0 360px 0 0)",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 92%",
              end: "center 45%",
              scrub: 0.7,
            },
          }
        );

        // 2. Reversible, scrubbed vertical translate + subtle scale shift across full section scroll
        gsap.fromTo(
          imgRef.current,
          { yPercent: -8, scale: 1.1 },
          {
            yPercent: 8,
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );

        // 3. Calm entrance for editorial typography
        gsap.from(
          textColRef.current?.children ? Array.from(textColRef.current.children) : [],
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 74%",
              once: true,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="bg-[#F7F2E9] text-[#1E2A1F] px-5 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24 lg:px-14 lg:pt-32 lg:pb-28"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left: Large-scale architectural photograph (7 cols) with curved top-right mask */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div
              ref={imageWrapRef}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-tr-[clamp(180px,28vw,420px)] bg-[#E5D6C3]"
            >
              <img
                ref={imgRef}
                src="/images/about-architecture.webp"
                alt="Auroville Town Hall terracotta and concrete architecture"
                loading="lazy"
                className="h-[112%] w-full -mt-[6%] object-cover object-center will-change-transform"
              />
            </div>
          </div>

          {/* Right: Oversized editorial heading, supporting copy, circular arrow */}
          <div
            ref={textColRef}
            className="order-1 lg:order-2 lg:col-span-4 lg:col-start-9 flex flex-col items-start gap-6"
          >
            <h2
              id="about-heading"
              className="font-display font-medium tracking-[-0.035em] leading-[1.0] text-[#1E2A1F]"
              style={{ fontSize: "clamp(2.35rem, 1.4rem + 2.8vw, 4.4rem)" }}
            >
              A central space for research and exploration
            </h2>

            <p
              className="leading-[1.6] text-[#1E2A1F]/88 max-w-[44ch]"
              style={{ fontSize: "var(--text-lead)" }}
            >
              Rooted in the ideals of Sri Aurobindo and The Mother, the
              Auroville Centre is a living experiment in higher education —
              bringing together students, researchers, mentors, and visionaries
              around integral growth and deep inquiry.
            </p>

            <p
              className="leading-[1.62] text-[#55594C] max-w-[46ch]"
              style={{ fontSize: "var(--text-body)" }}
            >
              Associated with SAIIER, it hosts thematic centres working across
              ecology, philosophy, architecture, technology, culture, and human
              development.
            </p>

            <div className="pt-2">
              <a
                href="https://aurovillecentre.org/about/"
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
                <span className="editorial-link">Read about the Centre</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
