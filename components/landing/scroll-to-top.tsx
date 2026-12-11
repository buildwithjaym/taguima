"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";
    const hero = document.getElementById("home");

    if (hero) {
      hero.scrollIntoView({ behavior, block: "start" });
      return;
    }

    window.scrollTo({ top: 0, behavior });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className={`group fixed bottom-5 right-4 z-40 flex size-11 items-center justify-center rounded-full border border-brand-border bg-white text-brand-blue shadow-[0_12px_30px_-10px_rgba(11,43,91,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue hover:bg-brand-blue hover:text-white motion-reduce:transition-none sm:bottom-6 sm:right-6 sm:size-12 ${
        visible
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp
        size={20}
        strokeWidth={2.4}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none"
      />
    </button>
  );
}
