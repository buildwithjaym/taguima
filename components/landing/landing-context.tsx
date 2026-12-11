"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { BASILAN_PLACES, type MapCategory } from "@/lib/basilan-data";

type LandingContextValue = {
  selectedPlaceId: string;
  setSelectedPlaceId: (id: string) => void;
  activeFilter: MapCategory;
  setActiveFilter: (filter: MapCategory) => void;
  showRoute: boolean;
  setShowRoute: (show: boolean) => void;
  flyRequestCount: number;
  focusPlaceOnMap: (placeId: string, options?: { showRoute?: boolean }) => void;
};

const LandingContext = createContext<LandingContextValue | null>(null);

export function LandingProvider({ children }: { children: ReactNode }) {
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(
    BASILAN_PLACES[0].id
  );
  const [activeFilter, setActiveFilter] = useState<MapCategory>("all");
  const [showRoute, setShowRoute] = useState<boolean>(true);
  const [flyRequestCount, setFlyRequestCount] = useState<number>(0);

  const focusPlaceOnMap = useCallback(
    (placeId: string, options?: { showRoute?: boolean }) => {
      setActiveFilter("all");
      setSelectedPlaceId(placeId);
      if (options?.showRoute !== undefined) {
        setShowRoute(options.showRoute);
      }
      setFlyRequestCount((c) => c + 1);

      const mapSection = document.getElementById("map");
      if (mapSection) {
        mapSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    []
  );

  return (
    <LandingContext.Provider
      value={{
        selectedPlaceId,
        setSelectedPlaceId,
        activeFilter,
        setActiveFilter,
        showRoute,
        setShowRoute,
        flyRequestCount,
        focusPlaceOnMap,
      }}
    >
      {children}
    </LandingContext.Provider>
  );
}

export function useLanding() {
  const ctx = useContext(LandingContext);
  if (!ctx) {
    throw new Error("useLanding must be used inside LandingProvider");
  }
  return ctx;
}
