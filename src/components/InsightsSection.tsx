import { INSIGHT_ITEMS } from "@/data/aurovilleContent";

export function InsightsSection() {
  const [featured, ...secondary] = INSIGHT_ITEMS;

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="bg-[#F7F2E9] text-[#1E2A1F] px-5 pt-4 pb-24 sm:px-8 sm:pb-32 lg:px-14 lg:pb-40"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="h-px w-full bg-[#1E2A1F]/14 mb-14 sm:mb-20" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-12 lg:mb-16">
          <div className="lg:col-span-6">
            <h2
              id="insights-heading"
              className="font-display font-medium tracking-[-0.035em] leading-[1.02] text-[#1E2A1F]"
              style={{ fontSize: "var(--text-h2)" }}
            >
              Research, publications and events
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p
              className="leading-[1.6] text-[#55594C] max-w-[44ch]"
              style={{ fontSize: "var(--text-body)" }}
            >
              Explorations into integral education, thematic centres,
              fellowships, and published monographs.
            </p>
          </div>
        </div>

        {/* Featured Research Spotlight (7 cols) + Two Stacked Editorial Entries (5 cols) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Featured item */}
          <article className="lg:col-span-7 flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5D6C3]">
              <img
                src={featured.image}
                alt={featured.alt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.02]"
              />
            </div>

            <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-[#1E2A1F]/14 pb-4">
              <div>
                <span className="text-[12px] font-medium text-[#B5643E]">
                  {featured.category}
                </span>
                <h3
                  className="mt-1 font-display font-medium tracking-[-0.025em] text-[#1E2A1F]"
                  style={{ fontSize: "var(--text-h3)" }}
                >
                  {featured.title}
                </h3>
              </div>

              <a
                href={featured.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Explore ${featured.category} on aurovillecentre.org`}
                className="circle-arrow-btn shrink-0 border-[#1E2A1F]/35 text-[#1E2A1F] hover:border-[#1E2A1F] hover:bg-[#1E2A1F] hover:text-[#F7F2E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A1F]"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 8H13M13 8L9 4M13 8L9 12"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                </svg>
              </a>
            </div>

            <p
              className="mt-4 leading-[1.62] text-[#55594C] max-w-[58ch]"
              style={{ fontSize: "var(--text-body)" }}
            >
              {featured.description}
            </p>
          </article>

          {/* Supporting editorial entries */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#1E2A1F]/14 border-t border-b border-[#1E2A1F]/14">
            {secondary.map((item) => (
              <article key={item.category} className="py-7 first:pt-0 lg:first:pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-5">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5D6C3]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-7 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-medium text-[#B5643E]">
                        {item.category}
                      </span>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Explore ${item.category} on aurovillecentre.org`}
                        className="circle-arrow-btn h-10 w-10 border-[#1E2A1F]/30 text-[#1E2A1F] hover:border-[#1E2A1F] hover:bg-[#1E2A1F] hover:text-[#F7F2E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A1F]"
                      >
                        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M3 8H13M13 8L9 4M13 8L9 12"
                            stroke="currentColor"
                            strokeWidth="1.25"
                          />
                        </svg>
                      </a>
                    </div>

                    <h3 className="font-display text-[19px] font-medium tracking-[-0.015em] text-[#1E2A1F] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[1.55] text-[#55594C]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
