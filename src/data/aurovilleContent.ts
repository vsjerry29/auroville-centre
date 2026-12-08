export interface AreaOfWork {
  id: string;
  title: string;
  themes: string;
  description: string;
  image: string;
  alt: string;
  /** Distinct organic curved silhouette */
  radiusClass: string;
}

export const AREAS_OF_WORK: AreaOfWork[] = [
  {
    id: "philosophy-peace",
    title: "Philosophy & Peace",
    themes: "Vision, Values, Inner Foundation",
    description:
      "At the heart of all work lies a quiet centre — a space of contemplation, clarity, and higher purpose. This stream anchors initiatives in the insights of Sri Aurobindo and The Mother, nurturing inner growth, integral psychology, and ethical leadership.",
    image: "/images/area-philosophy.webp",
    alt: "Golden concentric mosaic pattern at Matrimandir",
    radiusClass: "rounded-tl-[72%] rounded-br-[28%] rounded-tr-[14%] rounded-bl-[14%]",
  },
  {
    id: "people-society",
    title: "People & Society",
    themes: "Living, Collective, Wellbeing",
    description:
      "Exploring how we live well together — this stream investigates holistic health, community practices, inclusion, youth engagement, and compassionate care to reimagine the fabric of everyday social life.",
    image: "/images/area-people.webp",
    alt: "Banyan tree canopy with aerial roots",
    radiusClass: "rounded-t-[80%] rounded-b-[14%]",
  },
  {
    id: "planning-collaboration",
    title: "Planning & Collaboration",
    themes: "Organisation, Networking, Systems Design",
    description:
      "Collaboration as co-evolution — focusing on governance innovation, participatory design, ecosystem-building, and inter-organisational synergy inspired by Auroville's living township experiment.",
    image: "/images/area-planning.webp",
    alt: "Carved wooden Galaxy Plan architectural model of Auroville",
    radiusClass: "rounded-tl-[85%] rounded-tr-[12%] rounded-bl-[12%] rounded-br-[42%]",
  },
  {
    id: "prosperity-work",
    title: "Prosperity & Work",
    themes: "Abundance, Entrepreneurship, Innovation",
    description:
      "Aligning work with consciousness — supporting conscious entrepreneurship, skill-building, new economy models, and regenerative practices that serve both people and the planet.",
    image: "/images/area-prosperity.webp",
    alt: "Wind-sculpted sand ripples in warm sunlight",
    radiusClass: "rounded-tr-[82%] rounded-bl-[36%] rounded-tl-[16%] rounded-br-[16%]",
  },
  {
    id: "progress-culture",
    title: "Progress & Culture",
    themes: "Arts, Education, Inner Development",
    description:
      "Culture as a catalyst for growth — through creative expression, integral education, research in consciousness, and cultural exchange, nurturing the full flowering of human potential.",
    image: "/images/area-progress.webp",
    alt: "Close-up of sunlit golden discs on the Matrimandir dome",
    radiusClass: "rounded-tl-[55%] rounded-tr-[55%] rounded-br-[55%] rounded-bl-[12%]",
  },
  {
    id: "planet-future",
    title: "Planet & Future",
    themes: "Ecology, Green Practices, Sustainability",
    description:
      "Shaping the future through stewardship of the Earth — supporting regenerative agriculture, ecological restoration, water systems, and sustainable living rooted in harmony with nature.",
    image: "/images/area-planet.webp",
    alt: "Backlit green botanical leaf showing intricate veins",
    radiusClass: "rounded-tl-[16%] rounded-tr-[78%] rounded-br-[78%] rounded-bl-[16%]",
  },
];

export interface PrincipleItem {
  id: "higher" | "deeper" | "wider";
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export const HIGHER_DEEPER_WIDER: PrincipleItem[] = [
  {
    id: "higher",
    title: "Higher",
    subtitle: "Conscious Aspiration",
    description:
      "Moving upward in consciousness, transcending ordinary mental limitations, and aligning research and education with spiritual purpose, clarity, and self-mastery.",
    image: "/images/hdw-higher.webp",
    alt: "Ancient Banyan tree spreading its canopy under open sky",
  },
  {
    id: "deeper",
    title: "Deeper",
    subtitle: "Integral Exploration",
    description:
      "Turning inward toward the psychic centre — diving beneath surface metrics to understand inner motivation, psychological growth, and lived inquiry.",
    image: "/images/hdw-deeper.webp",
    alt: "Sunlit pathway winding into quiet forest trees",
  },
  {
    id: "wider",
    title: "Wider",
    subtitle: "Collective Impact & Human Unity",
    description:
      "Expanding outward to embrace humanity — bridging disciplines, cultures, and communities in the shared experiment of human unity.",
    image: "/images/hdw-wider.webp",
    alt: "Matrimandir golden sphere surrounded by green lawns and trees",
  },
];

export interface MapPoint {
  id: string;
  name: string;
  zone: string;
  summary: string;
  x: number;
  y: number;
}

export const CONCEPTUAL_MAP_POINTS: MapPoint[] = [
  {
    id: "matrimandir",
    name: "Matrimandir",
    zone: "Peace Area",
    summary: "The golden central sphere and gardens at the heart of Auroville's Galaxy Plan.",
    x: 52,
    y: 44,
  },
  {
    id: "saiier",
    name: "SAIIER & Auroville Centre",
    zone: "Educational Research",
    summary: "Sri Aurobindo International Institute of Educational Research — coordinating integral learning and research.",
    x: 34,
    y: 56,
  },
  {
    id: "savitri-bhavan",
    name: "Savitri Bhavan",
    zone: "Cultural Zone",
    summary: "Centre for the study of Sri Aurobindo's vision, Savitri, and cultural exchange.",
    x: 68,
    y: 34,
  },
  {
    id: "town-hall",
    name: "Town Hall & Visitors Centre",
    zone: "Administrative & Public",
    summary: "Gathering spaces for township planning, exhibitions, and public orientation.",
    x: 64,
    y: 66,
  },
];

export interface NewsletterEdition {
  id: string;
  edition: string;
  date: string;
  title: string;
  highlights: string[];
  summary: string;
  coverImage: string;
}

export const SAIIER_UNFOLDS_EDITIONS: NewsletterEdition[] = [
  {
    id: "ed-001",
    edition: "Edition 001",
    date: "September 2026",
    title: "Inaugural Issue — Mapping Integral Learning",
    highlights: ["Tat Tvam Asi programme", "Lifelong education pathways", "SAIIER ecosystem updates"],
    summary:
      "Marks the launch of SAIIER Unfolds, sharing progress across Auroville's schools, research centres, and integral education frameworks.",
    coverImage: "/images/saiier-unfolds-01.webp",
  },
  {
    id: "ed-002",
    edition: "Edition 002",
    date: "October 2026",
    title: "Towards Synthesis — Collective Dialogues",
    highlights: ["Auroville-Outreach school exchanges", "Singing Festival at Cripa", "IEPG #8 reflections"],
    summary:
      "Chronicles outreach school collaborations, community arts gatherings, and insights from the Integral Education Practitioners Gathering.",
    coverImage: "/images/saiier-unfolds-02.webp",
  },
  {
    id: "ed-003",
    edition: "Edition 003",
    date: "November 2026",
    title: "Living Laboratories & Youth Stewardship",
    highlights: ["Pranashakti Vital Education", "Field research notes", "Mentor reflections"],
    summary:
      "Documents action-based learning, youth stewardship, and ongoing educational experiments across SAIIER units.",
    coverImage: "/images/saiier-unfolds-03.webp",
  },
  {
    id: "ed-004",
    edition: "Edition 004",
    date: "December 2026",
    title: "Year-End Synthesis & Reflections",
    highlights: ["Community learning dialogues", "Research & arts showcases", "Looking ahead to 2027"],
    summary:
      "Gathers reflections from educators, researchers, and students across Auroville's integral education ecosystem.",
    coverImage: "/images/saiier-unfolds-04.webp",
  },
];

export const INSIGHT_ITEMS = [
  {
    category: "Research",
    title: "Twelve Thematic Centres of Excellence",
    description:
      "Spanning planning and architecture, sustainable development, Sri Aurobindo studies, environmental science, and applied technology.",
    image: "/images/insight-research.webp",
    alt: "Architectural studio workbench with radial wooden model and rolled site drawings",
    href: "https://aurovillecentre.org/centres/",
  },
  {
    category: "Publications",
    title: "Papers, Monographs & Course Modules",
    description:
      "Bridging academic inquiry with lived experimentation through policy briefs, case studies, and open educational resources.",
    image: "/images/insight-publications.webp",
    alt: "Open illustrated research volume on a quiet reading table",
    href: "https://aurovillecentre.org/publications/",
  },
  {
    category: "Fellowship",
    title: "Auroville Centre Fellowship (ACF)",
    description:
      "A year-long immersive opportunity for Research, Senior, Distinguished, and Honorary Fellows to co-create within Auroville.",
    image: "/images/insight-fellowship.webp",
    alt: "Terracotta and concrete pavilion at Auroville surrounded by trees",
    href: "https://aurovillecentre.org/fellowship/",
  },
];
