"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, MapPin, Menu, PhoneCall, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Explore", href: "/#destinations" },
  { label: "Map", href: "/#map" },
  { label: "Plan a Trip", href: "/plan" },
  { label: "Emergency", href: "/emergency" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // Add a subtle shadow once the user starts scrolling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // Reset the menu when the desktop navigation appears.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Textile accent strip */}
      <div className="relative h-2 w-full overflow-hidden bg-brand-navy sm:h-2.5">
        <Image
          src="/photos/yakan-textile.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-white/20" />
      </div>

      <div
        className={`border-b bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled
            ? "border-brand-border/80 shadow-[0_10px_30px_-18px_rgba(11,43,91,0.45)]"
            : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-20 sm:gap-6 sm:px-8 lg:h-[84px] lg:px-12 xl:px-16">
          {/* Brand */}
          <Link
            href="/"
            onClick={closeMenu}
            aria-label="TAGUIMA | Discover Basilan"
            className="group flex shrink-0 items-center gap-2.5 rounded-lg"
          >
            <span className="relative flex size-11 shrink-0 items-center justify-center sm:size-[54px]">
              <Image
                src="/logos.png"
                alt="TAGUIMA logo"
                fill
                priority
                sizes="54px"
                className="object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </span>

            <span className="flex flex-col justify-center gap-1">
              <span className="text-[20px] font-black leading-none tracking-[-0.045em] text-brand-blue sm:text-[24px]">
                TAGUIMA
              </span>
              <span className="hidden whitespace-nowrap text-[8px] font-bold uppercase leading-none tracking-[0.24em] text-brand-muted min-[380px]:block sm:text-[9px]">
                Discover Basilan
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-1.5"
          >
            {navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href.startsWith("/") &&
                    !item.href.includes("#") &&
                    pathname === item.href;
              const isEmergency = item.href === "/emergency";

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors duration-200 xl:px-4 ${
                    isEmergency
                      ? isActive
                        ? "bg-red-50 text-red-600"
                        : "text-red-600/90 hover:bg-red-50 hover:text-red-700"
                      : isActive
                      ? "text-brand-blue"
                      : "text-slate-600 hover:text-brand-blue"
                  }`}
                >
                  {isEmergency && <PhoneCall size={13} />}
                  {item.label}

                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full transition-transform duration-300 xl:inset-x-4 ${
                      isEmergency ? "bg-red-500" : "bg-brand-orange"
                    } ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/emergency"
              aria-label="Basilan Emergency Hotlines"
              className="flex size-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 transition-colors hover:bg-red-600 hover:text-white lg:hidden"
            >
              <PhoneCall size={17} />
            </Link>

            <Link
              href="/plan"
              className="group hidden h-11 items-center justify-center gap-2.5 rounded-xl bg-brand-orange px-5 text-[13px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(255,138,0,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-orange-dark hover:shadow-[0_14px_28px_-10px_rgba(255,138,0,0.85)] sm:inline-flex"
            >
              Plan a Trip
              <ArrowRight
                size={16}
                className="shrink-0 text-white transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="flex size-11 items-center justify-center rounded-xl border border-brand-border bg-brand-blue-soft text-brand-blue transition-colors duration-200 hover:border-brand-blue/40 hover:bg-brand-blue-light lg:hidden"
            >
              {menuOpen ? (
                <X size={21} strokeWidth={2} />
              ) : (
                <Menu size={21} strokeWidth={2} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile backdrop */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
          className="fixed inset-0 top-0 z-40 cursor-default bg-brand-navy/25 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`absolute inset-x-3 top-full z-50 origin-top overflow-hidden rounded-2xl border border-brand-border bg-white shadow-[0_24px_60px_-20px_rgba(11,43,91,0.35)] transition-all duration-200 sm:inset-x-6 lg:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col p-2.5">
          {navigation.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[14px] font-semibold transition-colors duration-200 ${
                index === 0
                  ? "bg-brand-blue-soft text-brand-blue"
                  : "text-slate-700 hover:bg-brand-blue-soft hover:text-brand-blue"
              }`}
            >
              {item.label}
              <ArrowRight size={16} className="opacity-40" />
            </Link>
          ))}

          <div className="mt-2 border-t border-brand-border px-4 pb-1 pt-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand-muted">
              <MapPin size={13} className="text-brand-orange" />
              Basilan, Philippines
            </span>
          </div>

          <Link
            href="/plan"
            onClick={closeMenu}
            className="group mt-2 flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-brand-orange px-5 text-[14px] font-bold text-white transition-colors duration-200 hover:bg-brand-orange-dark"
          >
            Plan a Trip with AI
            <ArrowRight
              size={17}
              className="text-white transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </nav>
      </div>
    </header>
  );
}
