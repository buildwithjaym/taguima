
"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import {
  House,
  Compass,
  ScanLine,
  BookOpen,
  UserRound,
} from "lucide-react";

const navigationItems = [
  {
    label: "Home",
    href: "#home",
    id: "home",
    icon: House,
  },
  {
    label: "Explore",
    href: "#destinations",
    id: "explore",
    icon: Compass,
  },
  {
    label: "Kisah",
    href: "#kisah",
    id: "kisah",
    icon: BookOpen,
  },
];

export function MobileBottomNav() {
  const [active, setActive] = useState("home");

  const handleProfile = () => {
    toast.info("TAGUIMA Profile", {
      description: "Your account and profile will be available soon.",
    });
  };

  const handleScan = () => {
    toast.info("Kisah QR Scanner", {
      description:
        "QR scanning will be available when the Kisah feature is implemented.",
    });
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E8EDF5] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-5px_25px_rgba(11,43,91,0.06)] backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto grid h-[72px] w-full max-w-lg grid-cols-5 items-end px-2">

        {navigationItems.slice(0, 2).map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setActive(item.id)}
              aria-current={isActive ? "location" : undefined}
              className={`flex h-full min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl transition-colors duration-200 ${
                isActive
                  ? "text-[#0A56D4]"
                  : "text-[#8491A3] hover:text-[#0A56D4]"
              }`}
            >
              <Icon
                size={21}
                strokeWidth={isActive ? 2.3 : 1.8}
              />

              <span className="text-[10px] font-semibold leading-none">
                {item.label}
              </span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={handleScan}
          aria-label="Scan a Kisah QR code"
          className="flex h-full min-w-0 flex-col items-center justify-center gap-1.5 text-[#0B2B5B]"
        >
          <span className="-mt-7 flex h-[54px] w-[54px] items-center justify-center rounded-2xl border-4 border-white bg-[#FF8A00] text-white shadow-[0_5px_15px_rgba(255,138,0,0.3)] transition-transform duration-200 active:scale-95">
            <ScanLine size={24} strokeWidth={2} />
          </span>

          <span className="text-[10px] font-bold leading-none">
            Scan
          </span>
        </button>

        {navigationItems.slice(2).map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setActive(item.id)}
              aria-current={isActive ? "location" : undefined}
              className={`flex h-full min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl transition-colors duration-200 ${
                isActive
                  ? "text-[#0A56D4]"
                  : "text-[#8491A3] hover:text-[#0A56D4]"
              }`}
            >
              <Icon
                size={21}
                strokeWidth={isActive ? 2.3 : 1.8}
              />

              <span className="text-[10px] font-semibold leading-none">
                {item.label}
              </span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={handleProfile}
          aria-label="Open profile"
          className="flex h-full min-w-0 flex-col items-center justify-center gap-1.5 text-[#8491A3] transition-colors duration-200 hover:text-[#0A56D4]"
        >
          <UserRound size={21} strokeWidth={1.8} />

          <span className="text-[10px] font-semibold leading-none">
            Profile
          </span>
        </button>
      </div>
    </nav>
  );
}
