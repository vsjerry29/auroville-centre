export type AtlasCategory =
  | "All"
  | "Peace Area"
  | "Civic & Public"
  | "Culture & Research";

export interface AtlasLandmark {
  id: string;
  name: string;
  category: Exclude<AtlasCategory, "All">;
  status: "Existing Infrastructure";
  coordinates: [number, number]; // [lng, lat] verified via OpenStreetMap Nominatim
  description: string;
  image: string;
  alt: string;
  osmSource: string;
}

export const AUROVILLE_DEFAULT_VIEW = {
  center: [79.8082, 12.0068] as [number, number],
  zoom: 14.3,
  pitch: 0,
  bearing: 0,
};

export const ATLAS_LANDMARKS: AtlasLandmark[] = [
  {
    id: "matrimandir",
    name: "Matrimandir",
    category: "Peace Area",
    status: "Existing Infrastructure",
    coordinates: [79.810634, 12.0070259],
    description:
      "The golden spherical centre of Auroville's Peace Area, surrounded by twelve gardens and the Amphitheatre.",
    image: "/images/matrimandir-bg.webp",
    alt: "Matrimandir golden sphere and terracotta petals in Auroville",
    osmSource: "OpenStreetMap (12.0070° N, 79.8106° E)",
  },
  {
    id: "saiier",
    name: "SAIIER",
    category: "Culture & Research",
    status: "Existing Infrastructure",
    coordinates: [79.8121154, 12.0093249],
    description:
      "Sri Aurobindo International Institute of Educational Research — coordinating Auroville's schools, research units, and the Auroville Centre.",
    image: "/images/saiier-unfolds-01.webp",
    alt: "SAIIER Unfolds inaugural edition cover",
    osmSource: "OpenStreetMap (12.0093° N, 79.8121° E)",
  },
  {
    id: "town-hall",
    name: "Town Hall",
    category: "Civic & Public",
    status: "Existing Infrastructure",
    coordinates: [79.8110256, 12.0095376],
    description:
      "Administrative and civic gathering building in the Crown Area, supporting township coordination and community assemblies.",
    image: "/images/about-architecture.webp",
    alt: "Town Hall of Auroville terracotta and concrete architecture",
    osmSource: "OpenStreetMap (12.0095° N, 79.8110° E)",
  },
  {
    id: "visitors-centre",
    name: "Visitors Centre",
    category: "Civic & Public",
    status: "Existing Infrastructure",
    coordinates: [79.8008369, 12.0038283],
    description:
      "Public orientation hub on the western approach to the Peace Area, hosting exhibitions on Auroville's history and architecture.",
    image: "/images/landmark-visitors-centre.webp",
    alt: "Auroville Visitors Centre architectural model and exhibition hall",
    osmSource: "OpenStreetMap (12.0038° N, 79.8008° E)",
  },
  {
    id: "savitri-bhavan",
    name: "Savitri Bhavan",
    category: "Culture & Research",
    status: "Existing Infrastructure",
    coordinates: [79.8042608, 12.0065005],
    description:
      "Centre for the study of Sri Aurobindo's epic Savitri, housing a library, exhibition hall, and cultural programmes along Crown Road.",
    image: "/images/landmark-savitri-bhavan.webp",
    alt: "Savitri Bhavan main building designed by Helmut Schmid in Auroville",
    osmSource: "OpenStreetMap (12.0065° N, 79.8043° E)",
  },
  {
    id: "solar-kitchen",
    name: "Solar Kitchen",
    category: "Civic & Public",
    status: "Existing Infrastructure",
    coordinates: [79.8110106, 12.0015256],
    description:
      "Community dining facility along Crown Road utilizing a rooftop solar bowl concentrator for daily meal preparation.",
    image: "/images/landmark-solar-kitchen.webp",
    alt: "Solar Kitchen Dining Hall entrance with circular doors in Auroville",
    osmSource: "OpenStreetMap (12.0015° N, 79.8110° E)",
  },
];

/**
 * Generates GeoJSON concentric rings for the proposed Galaxy Plan geometry
 * centered on Matrimandir [79.810634, 12.0070259], per auroville.org/page/city-layout.
 */
function createCircleRing(
  center: [number, number],
  radiusMeters: number,
  steps = 96
): [number, number][] {
  const [lng, lat] = center;
  const latRad = (lat * Math.PI) / 180;
  const degLat = radiusMeters / 111320;
  const degLng = radiusMeters / (111320 * Math.cos(latRad));
  const coords: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * 2 * Math.PI;
    coords.push([lng + degLng * Math.cos(theta), lat + degLat * Math.sin(theta)]);
  }
  return coords;
}

export const GALAXY_PLAN_GEOJSON: GeoJSON.FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Peace Area Core", status: "Proposed Galaxy Concept" },
      geometry: {
        type: "LineString",
        coordinates: createCircleRing([79.810634, 12.0070259], 260),
      },
    },
    {
      type: "Feature",
      properties: { name: "Crown Area Ring", status: "Proposed Galaxy Concept" },
      geometry: {
        type: "LineString",
        coordinates: createCircleRing([79.810634, 12.0070259], 740),
      },
    },
    {
      type: "Feature",
      properties: { name: "Township Urban Boundary", status: "Proposed Galaxy Concept" },
      geometry: {
        type: "LineString",
        coordinates: createCircleRing([79.810634, 12.0070259], 1250),
      },
    },
    {
      type: "Feature",
      properties: { name: "Green Belt Perimeter (5 km)", status: "Proposed Galaxy Concept" },
      geometry: {
        type: "LineString",
        coordinates: createCircleRing([79.810634, 12.0070259], 2500),
      },
    },
  ],
};
