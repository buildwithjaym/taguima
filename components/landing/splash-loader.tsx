
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function SplashLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2400);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="taguima-splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.45,
              ease: "easeInOut",
            },
          }}
          role="status"
          aria-label="Loading TAGUIMA"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B2B5B] px-6 text-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute left-1/2 top-1/3 size-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A56D4]/35 blur-3xl" />

            <div className="absolute bottom-1/4 left-1/2 size-[280px] -translate-x-1/2 rounded-full bg-[#FF8A00]/20 blur-3xl" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <div className="relative flex size-24 items-center justify-center rounded-3xl bg-white p-3 shadow-2xl">
              <Image
                src="/logos.png"
                alt="TAGUIMA Logo"
                width={80}
                height={80}
                priority
                className="object-contain"
              />
            </div>

            <h2 className="mt-5 font-heading text-3xl font-black tracking-tight text-white sm:text-4xl">
              TAGUIMA
            </h2>

            <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.28em] text-[#FFB14D]">
              Discover Basilan · Place · People · Heritage
            </p>

            <div className="mt-7 h-1.5 w-52 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 2.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="tennun-weave-bar h-full rounded-full"
              />
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-6 text-[11px] font-semibold text-white/55 transition-colors hover:text-white"
            >
              Skip intro
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
