"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  ATLAS_LANDMARKS,
  AUROVILLE_DEFAULT_VIEW,
  GALAXY_PLAN_GEOJSON,
  type AtlasLandmark,
} from "@/data/aurovilleAtlasData";

interface AurovilleAtlasMapProps {
  landmarks: AtlasLandmark[];
  selectedId: string;
  onSelect: (id: string) => void;
  showGalaxyOverlay: boolean;
  resetSignal: number;
}

const EDITORIAL_BASE_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  name: "Auroville Editorial Atlas",
  sources: {
    openfreemap: {
      type: "vector",
      url: "https://tiles.openfreemap.org/planet",
    },
  },
  layers: [
    {
      id: "background",
      type: "background",
      paint: { "background-color": "#F7F2E9" },
    },
    {
      id: "landcover-vegetation",
      type: "fill",
      source: "openfreemap",
      "source-layer": "landcover",
      paint: {
        "fill-color": "#656B3B",
        "fill-opacity": 0.14,
      },
    },
    {
      id: "landuse-park",
      type: "fill",
      source: "openfreemap",
      "source-layer": "park",
      paint: {
        "fill-color": "#656B3B",
        "fill-opacity": 0.12,
      },
    },
    {
      id: "water",
      type: "fill",
      source: "openfreemap",
      "source-layer": "water",
      paint: { "fill-color": "#DFD8C8" },
    },
    {
      id: "buildings",
      type: "fill",
      source: "openfreemap",
      "source-layer": "building",
      paint: {
        "fill-color": "#E5D6C3",
        "fill-outline-color": "#1E2A1F",
        "fill-opacity": 0.65,
      },
    },
    {
      id: "roads",
      type: "line",
      source: "openfreemap",
      "source-layer": "transportation",
      paint: {
        "line-color": "#1E2A1F",
        "line-opacity": 0.28,
        "line-width": 1,
      },
    },
  ],
};

export function AurovilleAtlasMap({
  landmarks,
  selectedId,
  onSelect,
  showGalaxyOverlay,
  resetSignal,
}: AurovilleAtlasMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Map<string, maplibregl.Marker>>(new Map());
  const [scrollZoomEnabled, setScrollZoomEnabled] = useState(false);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    maplibregl.setWorkerUrl("/maplibre-gl-csp-worker.js");

    const isMobile = window.innerWidth < 640;
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: EDITORIAL_BASE_STYLE,
      center: AUROVILLE_DEFAULT_VIEW.center,
      zoom: isMobile ? 13.6 : AUROVILLE_DEFAULT_VIEW.zoom,
      minZoom: 12.5,
      maxZoom: 17.5,
      maxBounds: [
        [79.75, 11.96],
        [79.87, 12.06],
      ],
      pitch: AUROVILLE_DEFAULT_VIEW.pitch,
      bearing: AUROVILLE_DEFAULT_VIEW.bearing,
      scrollZoom: false,
      doubleClickZoom: true,
      dragPan: true,
      touchZoomRotate: true,
      keyboard: true,
      attributionControl: { compact: true },
    });

    // Allow Ctrl + mouse wheel zoom without trapping normal page scrolling
    const el = containerRef.current;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || scrollZoomEnabled) {
        e.preventDefault();
        const delta = -e.deltaY * 0.004;
        const targetZoom = Math.min(17.5, Math.max(12.5, map.getZoom() + delta));
        map.easeTo({ zoom: targetZoom, duration: 120 });
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });

    map.on("load", () => {
      map.addSource("galaxy-plan", {
        type: "geojson",
        data: GALAXY_PLAN_GEOJSON,
      });

      map.addLayer({
        id: "galaxy-plan-rings",
        type: "line",
        source: "galaxy-plan",
        layout: {
          visibility: showGalaxyOverlay ? "visible" : "none",
        },
        paint: {
          "line-color": "#B5643E",
          "line-width": 1.25,
          "line-opacity": 0.65,
          "line-dasharray": [4, 4],
        },
      });

      setMapReady(true);
    });

    mapRef.current = map;
    const markers = markersRef.current;

    return () => {
      el.removeEventListener("wheel", onWheel);
      markers.forEach((m) => m.remove());
      markers.clear();
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || !map.getLayer("galaxy-plan-rings")) return;
    map.setLayoutProperty(
      "galaxy-plan-rings",
      "visibility",
      showGalaxyOverlay ? "visible" : "none"
    );
  }, [showGalaxyOverlay, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (scrollZoomEnabled) {
      map.scrollZoom.enable();
    } else {
      map.scrollZoom.disable();
    }
  }, [scrollZoomEnabled]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current.clear();

    for (const lm of landmarks) {
      const isSelected = lm.id === selectedId;
      const el = document.createElement("button");
      el.type = "button";
      el.setAttribute("aria-label", `Select ${lm.name}`);
      el.className =
        "group relative flex items-center justify-center w-9 h-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none";

      const ring = document.createElement("span");
      ring.className = `absolute inset-0 rounded-full transition-transform duration-200 ${
        isSelected
          ? "bg-[#B5643E]/25 scale-110"
          : "bg-[#1E2A1F]/10 group-hover:scale-110"
      }`;

      const dot = document.createElement("span");
      dot.className = `relative h-3.5 w-3.5 rounded-full border-[1.5px] border-[#F7F2E9] transition-colors duration-200 ${
        isSelected ? "bg-[#B5643E]" : "bg-[#1E2A1F] group-hover:bg-[#B5643E]"
      }`;

      // Place Town Hall label to the left so it never overlaps SAIIER to its east
      const labelLeft = lm.id === "town-hall";
      const label = document.createElement("span");
      label.textContent = lm.name;
      label.className = `pointer-events-none absolute ${
        labelLeft ? "right-full mr-2" : "left-full ml-2"
      } whitespace-nowrap px-2 py-0.5 text-[11px] font-medium tracking-[0.01em] rounded-[2px] transition-opacity duration-200 ${
        isSelected
          ? "bg-[#1E2A1F] text-[#F7F2E9] opacity-100"
          : "bg-[#F7F2E9]/92 text-[#1E2A1F] border border-[#1E2A1F]/15 opacity-90 group-hover:opacity-100"
      }`;

      el.appendChild(ring);
      el.appendChild(dot);
      el.appendChild(label);
      el.addEventListener("click", () => onSelect(lm.id));

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat(lm.coordinates)
        .addTo(map);
      markersRef.current.set(lm.id, marker);
    }
  }, [landmarks, selectedId, onSelect]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;
    const target = ATLAS_LANDMARKS.find((l) => l.id === selectedId);
    if (!target) return;

    map.flyTo({
      center: target.coordinates,
      zoom: 15.2,
      duration: 850,
      essential: true,
    });
  }, [selectedId, mapReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady || resetSignal === 0) return;
    const isMobile = window.innerWidth < 640;
    map.flyTo({
      center: AUROVILLE_DEFAULT_VIEW.center,
      zoom: isMobile ? 13.6 : AUROVILLE_DEFAULT_VIEW.zoom,
      duration: 850,
      essential: true,
    });
  }, [resetSignal, mapReady]);

  return (
    <div className="relative h-[440px] sm:h-[520px] lg:h-[600px] w-full overflow-hidden border border-[#1E2A1F]/15 bg-[#F7F2E9]">
      <div
        ref={containerRef}
        tabIndex={0}
        aria-label="Interactive geographical map of Auroville"
        className="h-full w-full focus:outline-2 focus:outline-offset-[-2px] focus:outline-[#1E2A1F]"
      />

      <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setScrollZoomEnabled((v) => !v)}
          className={`min-h-[44px] px-3.5 text-[11px] font-medium border transition-colors cursor-pointer ${
            scrollZoomEnabled
              ? "bg-[#1E2A1F] text-[#F7F2E9] border-[#1E2A1F]"
              : "bg-[#F7F2E9]/92 text-[#1E2A1F] border-[#1E2A1F]/20 hover:border-[#1E2A1F]"
          }`}
        >
          {scrollZoomEnabled ? "Scroll Zoom: On" : "Ctrl + Scroll"}
        </button>

        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => mapRef.current?.zoomIn({ duration: 250 })}
          className="h-11 w-11 flex items-center justify-center bg-[#F7F2E9]/92 text-[#1E2A1F] border border-[#1E2A1F]/20 hover:border-[#1E2A1F] text-[16px] font-medium cursor-pointer"
        >
          +
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => mapRef.current?.zoomOut({ duration: 250 })}
          className="h-11 w-11 flex items-center justify-center bg-[#F7F2E9]/92 text-[#1E2A1F] border border-[#1E2A1F]/20 hover:border-[#1E2A1F] text-[16px] font-medium cursor-pointer"
        >
          −
        </button>
      </div>
    </div>
  );
}
