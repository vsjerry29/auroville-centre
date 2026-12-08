export function IvoryTransitionPreview() {
  return (
    <section
      id="about-section"
      aria-labelledby="about-heading"
      className="relative z-10 min-h-[85vh] bg-[#F6F2E9] text-[#1C1A16] px-5 pt-24 pb-32 sm:px-8 sm:pt-32 sm:pb-40 lg:px-12 lg:pt-40 lg:pb-48"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left column: Section anchor */}
          <div className="lg:col-span-5">
            <h2
              id="about-heading"
              className="font-sans font-medium tracking-[-0.025em] leading-[1.08] text-[#1C1A16]"
              style={{ fontSize: "var(--text-h2)" }}
            >
              A Living Lab for Conscious Evolution
            </h2>
            <div
              aria-hidden="true"
              className="mt-6 h-px w-16 bg-[#A85438]"
            />
          </div>

          {/* Right column: Authentic institutional narrative from aurovillecentre.org */}
          <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-6 max-w-[65ch]">
            <p
              className="font-serif leading-[1.62] text-[#1C1A16]"
              style={{ fontSize: "var(--text-lead)" }}
            >
              The Auroville Centre is a transformative space for integral
              education, lifelong learning, research, and innovation, rooted in
              the ideals of Sri Aurobindo and The Mother.
            </p>
            <p
              className="font-sans leading-[1.62] text-[#5C5549]"
              style={{ fontSize: "var(--text-body)" }}
            >
              Based in Auroville and associated with SAIIER, it brings together
              students, researchers, mentors, artists, and thinkers to explore
              human development, practical action, and deep inquiry across
              disciplines — where learning is rooted in both self-mastery and
              collective contribution.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
