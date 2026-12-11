"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BedDouble,
  Clock,
  Compass,
  Layers,
  MapPin,
  Palette,
  Play,
  RotateCcw,
  Route,
  Ship,
  Sparkles,
  Utensils,
  Waves,
} from "lucide-react";

import {
  Map,
  MapControls,
  MapMarker,
  MapRoute,
  MarkerContent,
  MarkerTooltip,
  useMap,
} from "@/components/ui/map";
import {
  BASILAN_PLACES,
  ISLAND_HERITAGE_ROUTE,
  ZAMBOANGA_TO_ISABELA_ROUTE,
  type BasilanPlace,
  type MapCategory,
} from "@/lib/basilan-data";
import { useLanding } from "./landing-context";

const filters: { id: MapCategory; label: string; icon: LucideIcon }[] = [
  { id: "all", label: "All places", icon: Compass },
  { id: "beach", label: "Beaches & Falls", icon: Waves },
  { id: "food", label: "Local food", icon: Utensils },
  { id: "stay", label: "Ports & Stays", icon: BedDouble },
  { id: "culture", label: "Culture", icon: Palette },
];

type MapStyleId = "voyager" | "light" | "dark";

const mapStyles: { id: MapStyleId; label: string; url: string }[] = [
  {
    id: "voyager",
    label: "Terrain",
    url: "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json",
  },
  {
    id: "light",
    label: "Minimal",
    url: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
  },
  {
    id: "dark",
    label: "Night",
    url: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
  },
];

const categoryMeta: Record<
  BasilanPlace["category"],
  { icon: LucideIcon; pin: string }
> = {
  beach: { icon: Waves, pin: "bg-brand-blue" },
  food: { icon: Utensils, pin: "bg-brand-orange" },
  stay: { icon: BedDouble, pin: "bg-brand-navy" },
  culture: { icon: Palette, pin: "bg-brand-teal" },
};

const islandBounds: [[number, number], [number, number]] = [
  [121.82, 6.5],
  [122.24, 6.93],
];

const straitBounds: [[number, number], [number, number]] = [
  [121.88, 6.66],
  [122.14, 6.94],
];

function interpolatePoint(
  a: [number, number],
  b: [number, number],
  t: number
): [number, number] {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

function interpolatePolyline(
  points: [number, number][],
  t: number
): [number, number] {
  if (points.length === 0) return [121.9710604, 6.7053597];
  if (points.length === 1) return points[0];
  const scaled = Math.min(Math.max(t, 0), 1) * (points.length - 1);
  const idx = Math.min(Math.floor(scaled), points.length - 2);
  const localT = scaled - idx;
  return interpolatePoint(points[idx], points[idx + 1], localT);
}

function getBoundsForPlaces(
  places: BasilanPlace[]
): [[number, number], [number, number]] {
  if (places.length === 0) return islandBounds;
  let minLng = Infinity;
  let maxLng = -Infinity;
  let minLat = Infinity;
  let maxLat = -Infinity;
  for (const p of places) {
    minLng = Math.min(minLng, p.longitude);
    maxLng = Math.max(maxLng, p.longitude);
    minLat = Math.min(minLat, p.latitude);
    maxLat = Math.max(maxLat, p.latitude);
  }
  const padLng = Math.max((maxLng - minLng) * 0.25, 0.035);
  const padLat = Math.max((maxLat - minLat) * 0.25, 0.035);
  return [
    [minLng - padLng, minLat - padLat],
    [maxLng + padLng, maxLat + padLat],
  ];
}

function MapCameraController({
  selected,
  flyTrigger,
  resetTrigger,
  straitTrigger,
  dayPlaces,
  activeDayNumber,
}: {
  selected: BasilanPlace;
  flyTrigger: number;
  resetTrigger: number;
  straitTrigger: number;
  dayPlaces?: BasilanPlace[];
  activeDayNumber?: number;
}) {
  const { map, isLoaded } = useMap();
  const hasMounted = useRef(false);

  useEffect(() => {
    if (!map || !isLoaded) return;
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    if (selected.id === "zamboanga-port") {
      map.fitBounds(straitBounds, {
        padding: 40,
        pitch: 18,
        duration: 1000,
      });
      return;
    }

    map.flyTo({
      center: [selected.longitude, selected.latitude],
      zoom: 12.4,
      pitch: 28,
      duration: 1050,
      essential: true,
    });
  }, [map, isLoaded, selected.id, selected.longitude, selected.latitude, flyTrigger]);

  useEffect(() => {
    if (!map || !isLoaded || !dayPlaces?.length || activeDayNumber === undefined)
      return;
    map.fitBounds(getBoundsForPlaces(dayPlaces), {
      padding: 46,
      pitch: 18,
      duration: 950,
    });
  }, [map, isLoaded, dayPlaces, activeDayNumber]);

  useEffect(() => {
    if (!map || !isLoaded || resetTrigger === 0) return;

    map.fitBounds(
      dayPlaces?.length ? getBoundsForPlaces(dayPlaces) : islandBounds,
      {
        padding: 38,
        pitch: 0,
        duration: 900,
      }
    );
  }, [map, isLoaded, resetTrigger, dayPlaces]);

  useEffect(() => {
    if (!map || !isLoaded || straitTrigger === 0) return;

    map.fitBounds(straitBounds, {
      padding: 40,
      pitch: 20,
      duration: 950,
    });
  }, [map, isLoaded, straitTrigger]);

  return null;
}

export function BasilanMap({
  dayPlaces,
  activeDayNumber,
}: {
  dayPlaces?: BasilanPlace[];
  activeDayNumber?: number;
}) {
  const {
    selectedPlaceId,
    setSelectedPlaceId,
    activeFilter,
    setActiveFilter,
    showRoute,
    setShowRoute,
    flyRequestCount,
  } = useLanding();

  const [mapStyleId, setMapStyleId] = useState<MapStyleId>("voyager");
  const [localFlyTrigger, setLocalFlyTrigger] = useState(0);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [straitTrigger, setStraitTrigger] = useState(0);

  // Boat / Day route animation state
  const [isAnimatingBoat, setIsAnimatingBoat] = useState(false);
  const [boatProgress, setBoatProgress] = useState(0);

  const isDayMode = Boolean(dayPlaces && dayPlaces.length > 0);
  const basePlaces = isDayMode ? dayPlaces! : BASILAN_PLACES;

  const visiblePlaces =
    isDayMode || activeFilter === "all"
      ? basePlaces
      : basePlaces.filter((place) => place.category === activeFilter);

  const selected =
    visiblePlaces.find((place) => place.id === selectedPlaceId) ??
    visiblePlaces[0];

  const selectedMeta = categoryMeta[selected.category];
  const SelectedIcon = selectedMeta.icon;
  const activeStyleUrl =
    mapStyles.find((s) => s.id === mapStyleId)?.url ?? mapStyles[0].url;

  const activeRouteCoords: [number, number][] = isDayMode
    ? visiblePlaces.map((p) => [p.longitude, p.latitude])
    : ZAMBOANGA_TO_ISABELA_ROUTE;

  const startBoatAnimation = () => {
    setShowRoute(true);
    if (!isDayMode) {
      setStraitTrigger((c) => c + 1);
    } else {
      setResetTrigger((c) => c + 1);
    }
    setBoatProgress(0);
    setIsAnimatingBoat(true);
  };

  // Automatically animate day route when switching days in /plan
  useEffect(() => {
    if (!isDayMode || activeDayNumber === undefined) return;
    const t = window.setTimeout(() => {
      setShowRoute(true);
      setBoatProgress(0);
      setIsAnimatingBoat(true);
    }, 180);
    return () => window.clearTimeout(t);
  }, [isDayMode, activeDayNumber, setShowRoute]);

  useEffect(() => {
    if (!isAnimatingBoat) return;

    let frameId = 0;
    const duration = isDayMode ? 3200 : 3600;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      setBoatProgress(t);
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setIsAnimatingBoat(false);
        if (!isDayMode) {
          setSelectedPlaceId("isabela-city");
          setLocalFlyTrigger((c) => c + 1);
        }
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isAnimatingBoat, isDayMode, setSelectedPlaceId]);

  const handleSelectPlace = (id: string) => {
    setSelectedPlaceId(id);
    setLocalFlyTrigger((c) => c + 1);
    if (!isDayMode && id === "zamboanga-port") {
      startBoatAnimation();
    }
  };

  const boatCoords = isDayMode
    ? interpolatePolyline(activeRouteCoords, boatProgress)
    : interpolatePoint(
        ZAMBOANGA_TO_ISABELA_ROUTE[0],
        ZAMBOANGA_TO_ISABELA_ROUTE[2],
        boatProgress
      );

  return (
    <div className="w-full min-w-0 max-w-full overflow-hidden rounded-3xl border border-brand-border bg-white shadow-[0_30px_80px_-30px_rgba(11,43,91,0.38)]">
      {/* Panel header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-border bg-white px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-brand-blue text-white shadow-sm">
            <MapPin size={18} />
          </span>

          <div>
            <p className="text-[13px] font-extrabold leading-tight text-brand-navy">
              {isDayMode
                ? `Day ${activeDayNumber} Route Map`
                : "Basilan Interactive Route Map"}
            </p>
            <p className="text-[11px] font-medium text-brand-muted">
              {isDayMode
                ? `Showing ${visiblePlaces.length} stops in order for Day ${activeDayNumber}`
                : "Numbered stops (1, 2, 3...) · Tap Pin 1 for ferry animation"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={startBoatAnimation}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy px-3 py-1 text-[11px] font-bold text-white shadow-xs transition-colors hover:bg-brand-blue"
          >
            <Play size={11} className="text-brand-orange" />
            {isDayMode ? `Animate Day ${activeDayNumber}` : "Play 1 → 2 Boat"}
          </button>

          <button
            type="button"
            onClick={() => setShowRoute(!showRoute)}
            aria-pressed={showRoute}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-all duration-200 ${
              showRoute
                ? "border-brand-orange/40 bg-brand-orange-light text-brand-orange-dark"
                : "border-brand-border bg-white text-brand-muted hover:text-brand-navy"
            }`}
          >
            <Route size={12} />
            Route
          </button>

          <button
            type="button"
            onClick={() => setResetTrigger((c) => c + 1)}
            title="Reset to full Zamboanga & Basilan view"
            className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-blue-soft px-2.5 py-1 text-[11px] font-bold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
          >
            <RotateCcw size={11} />
            Full view
          </button>
        </div>
      </div>

      {/* Category filters + Map style switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border bg-brand-blue-soft/40 px-4 py-2.5 sm:px-5">
        <div
          role="group"
          aria-label="Filter places on the Basilan map"
          className="no-scrollbar flex gap-1.5 overflow-x-auto"
        >
          {filters.map((filter) => {
            const Icon = filter.icon;
            const isActive = filter.id === activeFilter;

            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={isActive}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold transition-all duration-200 ${
                  isActive
                    ? "border-brand-blue bg-brand-blue text-white shadow-sm"
                    : "border-brand-border bg-white text-slate-600 hover:border-brand-blue/30 hover:text-brand-blue"
                }`}
              >
                <Icon size={13} />
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Style switcher */}
        <div
          role="group"
          aria-label="Map style"
          className="hidden items-center gap-1 rounded-full border border-brand-border bg-white p-0.5 sm:inline-flex"
        >
          <span className="pl-2 pr-1 text-brand-muted" aria-hidden="true">
            <Layers size={12} />
          </span>
          {mapStyles.map((style) => (
            <button
              key={style.id}
              type="button"
              onClick={() => setMapStyleId(style.id)}
              aria-pressed={mapStyleId === style.id}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors ${
                mapStyleId === style.id
                  ? "bg-brand-navy text-white"
                  : "text-brand-muted hover:text-brand-navy"
              }`}
            >
              {style.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive MapLibre Canvas */}
      <div className="relative h-[320px] w-full bg-brand-blue-light sm:h-[410px] lg:h-[440px]">
        <Map
          theme={mapStyleId === "dark" ? "dark" : "light"}
          bounds={islandBounds}
          fitBoundsOptions={{ padding: 36 }}
          className="h-full w-full"
          styles={{
            light: activeStyleUrl,
            dark: activeStyleUrl,
          }}
        >
          <MapCameraController
            selected={selected}
            flyTrigger={flyRequestCount + localFlyTrigger}
            resetTrigger={resetTrigger}
            straitTrigger={straitTrigger}
            dayPlaces={dayPlaces}
            activeDayNumber={activeDayNumber}
          />

          <MapControls
            position="top-right"
            showZoom
            showCompass
            showFullscreen
          />

          {showRoute && isDayMode && activeRouteCoords.length > 1 && (
            <MapRoute
              id={`day-route-${activeDayNumber ?? 1}`}
              coordinates={activeRouteCoords}
              color="#FF8A00"
              width={4}
              opacity={0.92}
              dashArray={[2.5, 1.5]}
            />
          )}

          {showRoute && !isDayMode && (
            <>
              {/* Sea crossing: Zamboanga Port (1) -> Isabela Port (2) */}
              <MapRoute
                id="zamboanga-isabela-sea-route"
                coordinates={ZAMBOANGA_TO_ISABELA_ROUTE}
                color="#0A56D4"
                width={3.5}
                opacity={0.9}
                dashArray={[2.5, 2]}
              />

              {/* Island heritage loop inside Basilan */}
              <MapRoute
                id="basilan-heritage-loop"
                coordinates={ISLAND_HERITAGE_ROUTE}
                color="#FF8A00"
                width={3.5}
                opacity={0.85}
                dashArray={[2, 1.5]}
              />
            </>
          )}

          {/* Animated Moving Marker */}
          {isAnimatingBoat && (
            <MapMarker longitude={boatCoords[0]} latitude={boatCoords[1]}>
              <MarkerContent>
                <div className="flex items-center gap-1.5 rounded-full border-2 border-white bg-brand-navy px-2.5 py-1 text-white shadow-xl">
                  <Ship size={14} className="text-brand-orange" />
                  <span className="text-[10px] font-extrabold whitespace-nowrap">
                    {isDayMode ? `Day ${activeDayNumber} Route` : "Ferry 1 → 2"}
                  </span>
                </div>
              </MarkerContent>
            </MapMarker>
          )}

          {visiblePlaces.map((place, idx) => {
            const globalIndex = isDayMode
              ? idx + 1
              : BASILAN_PLACES.findIndex((p) => p.id === place.id) + 1;
            const meta = categoryMeta[place.category];
            const isSelected = place.id === selected.id;

            return (
              <MapMarker
                key={place.id}
                longitude={place.longitude}
                latitude={place.latitude}
              >
                <MarkerContent>
                  <button
                    type="button"
                    onClick={() => handleSelectPlace(place.id)}
                    aria-label={`Stop ${globalIndex}: ${place.name}, ${place.area}`}
                    aria-pressed={isSelected}
                    className={`relative flex size-9 items-center justify-center rounded-full border-2 border-white font-heading text-xs font-black text-white shadow-[0_10px_22px_-4px_rgba(11,43,91,0.6)] transition-all duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange ${
                      meta.pin
                    } ${
                      isSelected
                        ? "scale-115 ring-3 ring-brand-orange ring-offset-2 ring-offset-white"
                        : "opacity-95"
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 animate-ping rounded-full bg-brand-orange/45"
                      />
                    )}
                    <span className="relative z-10">{globalIndex}</span>
                  </button>
                </MarkerContent>

                <MarkerTooltip className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 text-[11px] font-bold text-brand-navy shadow-lg">
                  <span className="block">
                    {globalIndex}. {place.name}
                  </span>
                  <span className="block text-[10px] font-medium text-brand-muted">
                    {place.travelTime}
                  </span>
                </MarkerTooltip>
              </MapMarker>
            );
          })}
        </Map>

        {/* Live Ferry / Day Route Animation Status Pill */}
        {isAnimatingBoat && (
          <div className="pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center gap-2 rounded-full border border-brand-blue/30 bg-white/95 px-3.5 py-1.5 text-[11px] font-extrabold text-brand-navy shadow-lg backdrop-blur-md">
            <Ship size={14} className="animate-bounce text-brand-orange" />
            <span>
              {isDayMode
                ? `Animating Day ${activeDayNumber} stops (${visiblePlaces.length} waypoints)`
                : "1 → 2 Boat Crossing: Zamboanga Port to Isabela Port (~28 km)"}
            </span>
          </div>
        )}

        {/* Floating coordinate badge */}
        <div className="pointer-events-none absolute bottom-3 left-3 hidden rounded-full border border-white/70 bg-white/90 px-3 py-1 text-[10px] font-bold text-brand-navy shadow-sm backdrop-blur-md sm:inline-flex sm:items-center sm:gap-1.5">
          <span className="size-1.5 rounded-full bg-brand-teal" />
          {selected.latitude.toFixed(4)}° N, {selected.longitude.toFixed(4)}° E
        </div>
      </div>

      {/* Interactive Numbered Place Rail */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-brand-border bg-white px-4 py-2.5 sm:px-5">
        {visiblePlaces.map((place, idx) => {
          const globalIndex = isDayMode
            ? idx + 1
            : BASILAN_PLACES.findIndex((p) => p.id === place.id) + 1;
          const isSelected = place.id === selected.id;
          return (
            <button
              key={place.id}
              type="button"
              onClick={() => handleSelectPlace(place.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left transition-all duration-200 ${
                isSelected
                  ? "border-brand-blue bg-brand-blue-soft text-brand-navy shadow-xs"
                  : "border-brand-border bg-white text-brand-muted hover:border-brand-blue/30 hover:text-brand-navy"
              }`}
            >
              <span
                className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-black text-white ${
                  categoryMeta[place.category].pin
                }`}
              >
                {globalIndex}
              </span>
              <span className="text-[11px] font-bold">{place.name}</span>
            </button>
          );
        })}
      </div>

      {/* Selected place rich detail card */}
      <div
        key={selected.id}
        aria-live="polite"
        className="animate-fade-in border-t border-brand-border bg-brand-blue-soft/60 p-4 sm:p-5"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl border border-brand-border bg-brand-blue-light sm:h-24 sm:w-32">
            <Image
              src={selected.image}
              alt={selected.name}
              fill
              sizes="140px"
              className="object-cover"
            />
            <span
              className={`absolute left-2 top-2 flex size-6 items-center justify-center rounded-lg text-white shadow ${selectedMeta.pin}`}
            >
              <SelectedIcon size={13} strokeWidth={2.3} />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-extrabold leading-snug text-brand-navy">
                {BASILAN_PLACES.findIndex((p) => p.id === selected.id) + 1}.{" "}
                {selected.name}
              </h3>

              <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-blue ring-1 ring-brand-blue/15">
                {selected.badge}
              </span>
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-brand-muted">
              <span className="inline-flex items-center gap-1">
                <MapPin size={11} className="text-brand-orange" />
                {selected.area}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock size={11} className="text-brand-blue" />
                {selected.travelTime}
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {selected.description}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-brand-border/70 pt-2.5">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-brand-teal">
                <Sparkles size={12} className="shrink-0" />
                {selected.culturalNote}
              </p>

              <button
                type="button"
                onClick={() => handleSelectPlace(selected.id)}
                className="group/link inline-flex shrink-0 items-center gap-1 text-[11px] font-extrabold text-brand-blue transition-colors hover:text-brand-orange"
              >
                {selected.id === "zamboanga-port"
                  ? "Replay boat crossing"
                  : "Zoom to pin"}
                <Compass size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Panel footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-border bg-white px-4 py-3 sm:px-5">
        <p className="text-[11px] font-medium text-brand-muted">
          Showing{" "}
          <span className="font-bold text-brand-navy">
            {visiblePlaces.length}
          </span>{" "}
          numbered waypoints
        </p>

        <Link
          href="/plan"
          className="group inline-flex items-center gap-1.5 text-[11px] font-extrabold text-brand-blue transition-colors duration-200 hover:text-brand-orange"
        >
          Plan a trip with these stops
          <ArrowRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  );
}
