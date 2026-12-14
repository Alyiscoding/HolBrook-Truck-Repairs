"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

const leafletCdn = "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist";
const shopCoordinates: [number, number] = [34.9037024, -110.1806242];

type LeafletMap = {
  invalidateSize: () => void;
  remove: () => void;
};

type LeafletLayer = { addTo: (map: LeafletMap) => void };
type Leaflet = {
  map: (element: HTMLElement, options: {
    center: [number, number];
    zoom: number;
    scrollWheelZoom: boolean;
    trackResize: boolean;
  }) => LeafletMap;
  tileLayer: (url: string, options: { attribution: string; maxZoom: number }) => LeafletLayer;
  marker: (coordinates: [number, number], options: { title: string }) => LeafletLayer;
};

type MapProps = { className: string; directions: string };

export function ShopLocationMap({ className, directions }: MapProps) {
  const panel = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = panel.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNearby(true);
      else if (!element.clientWidth) setNearby(false);
    }, { rootMargin: "240px" });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = canvas.current;
    const leaflet = (window as Window & { L?: Leaflet }).L;
    if (!nearby || !ready || !element || !leaflet) return;

    const map = leaflet.map(element, {
      center: shopCoordinates,
      zoom: 16,
      scrollWheelZoom: false,
      trackResize: false,
    });
    leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    leaflet.marker(shopCoordinates, { title: "Holbrook Truck Repair" }).addTo(map);

    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(element);
    return () => {
      observer.disconnect();
      map.remove();
    };
  }, [nearby, ready]);

  return (
    <div ref={panel} className={className}>
      {nearby && (
        <>
          <link
            rel="stylesheet"
            href={`${leafletCdn}/leaflet.css`}
            integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
            crossOrigin="anonymous"
            precedence="map"
          />
          <Script
            id="shop-leaflet"
            src={`${leafletCdn}/leaflet.js`}
            integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
            crossOrigin="anonymous"
            onReady={() => setReady(true)}
            onError={() => setFailed(true)}
          />
        </>
      )}
      <div ref={canvas} className="h-full w-full" role="region" aria-label="Map of Holbrook Truck Repair" />
      <a
        href={directions}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-3 top-3 z-[500] rounded-sm border border-outline bg-surface px-3 py-2 text-label-md text-primary hover:bg-surface-secondary"
      >
        Open in Google Maps
      </a>
      {failed && <p className="absolute inset-x-4 bottom-4 text-body-sm text-on-surface-muted">The map is unavailable. Open Google Maps for directions.</p>}
    </div>
  );
}
