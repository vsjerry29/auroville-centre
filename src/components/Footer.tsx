"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const parallaxImgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          parallaxImgRef.current,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.5,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: footerRef }
  );

  return (
    <footer ref={footerRef} className="bg-[#1E2A1F] text-[#FAF8F2]">
      {/* Large top portion featuring Matrimandir with subtle vertical parallax */}
      <div className="relative h-60 sm:h-76 lg:h-96 w-full overflow-hidden">
        <img
          ref={parallaxImgRef}
          src="/images/footer-horizon.webp"
          alt="Matrimandir golden sphere framed by lush green trees in Auroville"
          loading="lazy"
          className="h-[124%] w-full -mt-[6%] object-cover object-center will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-b from-transparent via-[#1E2A1F]/70 to-[#1E2A1F]"
        />
      </div>

      {/* Main Editorial Deep Green Footer */}
      <div className="mx-auto max-w-[1680px] px-5 pt-4 pb-14 sm:px-8 sm:pt-8 sm:pb-16 lg:px-14">
        {/* Oversized closing typography */}
        <div className="border-b border-[#FAF8F2]/14 pb-8 sm:pb-12 mb-10 sm:mb-12">
          <p
            className="font-display font-medium tracking-[-0.04em] leading-[0.9] text-[#FAF8F2]"
            style={{ fontSize: "clamp(2.75rem, 1.4rem + 6.5vw, 8.25rem)" }}
          >
            Auroville Centre
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Institutional statement */}
          <div className="lg:col-span-4">
            <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#FAF8F2]/80 max-w-[36ch]">
              A think tank from Auroville for humanity as a whole — associated
              with the Sri Aurobindo International Institute of Educational
              Research (SAIIER).
            </p>
          </div>

          {/* Explore navigation */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-display text-[14px] font-medium text-[#E5D6C3] mb-3.5">
              Explore
            </h3>
            <ul className="flex flex-col gap-2 text-[14px] text-[#FAF8F2]/80">
              <li>
                <a href="#about" className="hover:text-[#FAF8F2] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#areas-of-work" className="hover:text-[#FAF8F2] transition-colors">
                  Areas of Work
                </a>
              </li>
              <li>
                <a href="#higher-deeper-wider" className="hover:text-[#FAF8F2] transition-colors">
                  Higher, Deeper, Wider
                </a>
              </li>
              <li>
                <a href="#explore-auroville" className="hover:text-[#FAF8F2] transition-colors">
                  Explore Auroville
                </a>
              </li>
              <li>
                <a href="#saiier-unfolds" className="hover:text-[#FAF8F2] transition-colors">
                  SAIIER Unfolds
                </a>
              </li>
            </ul>
          </div>

          {/* Institutional Ecosystem */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[14px] font-medium text-[#E5D6C3] mb-3.5">
              Resources &amp; Ecosystem
            </h3>
            <ul className="flex flex-col gap-2 text-[14px] text-[#FAF8F2]/80">
              <li>
                <a
                  href="https://aurovillecentre.org/centres/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF8F2] transition-colors"
                >
                  Auroville Centres
                </a>
              </li>
              <li>
                <a
                  href="https://aurovillecentre.org/publications/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF8F2] transition-colors"
                >
                  Publications
                </a>
              </li>
              <li>
                <a
                  href="https://aurovillecentre.org/fellowship/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF8F2] transition-colors"
                >
                  Fellowship
                </a>
              </li>
              <li>
                <a
                  href="https://saiier.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF8F2] transition-colors"
                >
                  SAIIER
                </a>
              </li>
              <li>
                <a
                  href="https://auroville.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF8F2] transition-colors"
                >
                  Auroville Official Website
                </a>
              </li>
            </ul>
          </div>

          {/* Official Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[14px] font-medium text-[#E5D6C3] mb-3.5">
              Contact
            </h3>
            <ul className="flex flex-col gap-2 text-[14px] text-[#FAF8F2]/80">
              <li>Auroville, Tamil Nadu, India</li>
              <li>
                <a
                  href="mailto:saiier@auroville.org.in"
                  className="hover:text-[#FAF8F2] transition-colors"
                >
                  saiier@auroville.org.in
                </a>
              </li>
              <li>0413 262 2210</li>
              <li>076395 16999</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#FAF8F2]/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[12px] text-[#FAF8F2]/55">
          <p>Auroville Centre — Independent Homepage Demonstration</p>
          <p>Associated with SAIIER, Auroville</p>
        </div>
      </div>
    </footer>
  );
}
