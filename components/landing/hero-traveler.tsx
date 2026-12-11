
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function HeroTraveler() {
  const [activeTraveler, setActiveTraveler] = useState<
    "female" | "male"
  >("female");

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveTraveler((current) =>
        current === "female" ? "male" : "female"
      );
    }, 2500);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 flex items-end justify-center">
      <Image
        src="/hero/female.png"
        alt={
          activeTraveler === "female"
            ? "Female traveler discovering Basilan"
            : ""
        }
        width={760}
        height={900}
        priority
        sizes="(max-width: 1024px) 90vw, 48vw"
        aria-hidden={activeTraveler !== "female"}
        draggable={false}
        className={`pointer-events-none absolute bottom-0 left-1/2 h-full w-full max-w-[625px] -translate-x-1/2 object-contain object-bottom drop-shadow-[0_24px_30px_rgba(17,38,67,0.12)] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${activeTraveler === "female"
          ? "z-10 translate-y-0 scale-100 opacity-100"
          : "z-0 translate-y-5 scale-[0.97] opacity-0"
          }`}
      />

      <Image
        src="/hero/male.png"
        alt={
          activeTraveler === "male"
            ? "Male traveler discovering Basilan"
            : ""
        }
        width={760}
        height={900}
        priority
        sizes="(max-width: 1024px) 90vw, 48vw"
        aria-hidden={activeTraveler !== "male"}
        draggable={false}
        className={`pointer-events-none absolute bottom-0 left-1/2 h-full w-full max-w-[625px] -translate-x-1/2 object-contain object-bottom drop-shadow-[0_24px_30px_rgba(17,38,67,0.12)] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${activeTraveler === "male"
          ? "z-10 translate-y-0 scale-100 opacity-100"
          : "z-0 translate-y-5 scale-[0.97] opacity-0"
          }`}
      />
    </div>
  );
}
