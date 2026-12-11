"use client";

import { useSearchParams } from "next/navigation";
import { AiTripPlanner } from "./ai-trip-planner";
import { LandingProvider } from "./landing-context";
import { TaguimaMotionProvider } from "./motion-primitives";

function PlanWithParams() {
  const searchParams = useSearchParams();
  const shareParam = searchParams.get("share") ?? undefined;

  return <AiTripPlanner initialShareParam={shareParam} />;
}

export function PlanPageClient() {
  return (
    <TaguimaMotionProvider>
      <LandingProvider>
        <PlanWithParams />
      </LandingProvider>
    </TaguimaMotionProvider>
  );
}
