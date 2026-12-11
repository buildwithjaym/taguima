import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

const footerGroups = [
  {
    title: "Discover",
    links: [
      { label: "Destinations", href: "#destinations" },
      { label: "Experiences", href: "#experiences" },
      { label: "Explore the Map", href: "#map" },
      { label: "Local Places", href: "#accommodations" },
    ],
  },
  {
    title: "Culture",
    links: [
      { label: "Tennun Weaving", href: "#kisah" },
      { label: "Kisah Stories", href: "#stories" },
      { label: "Local Heritage", href: "#kisah" },
      { label: "Food & Traditions", href: "#food" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "About TAGUIMA", href: "#about" },
      { label: "Plan Your Visit", href: "#visit" },
      { label: "Contact", href: "mailto:jaymmaruji@gmail.com" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-border bg-white">
      <div className="mx-auto w-full max-w-[1320px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_0.8fr_0.8fr_1.3fr] lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="TAGUIMA home"
              className="inline-flex items-center rounded-lg"
            >
              <Image
                src="/logos.png"
                alt="TAGUIMA"
                width={900}
                height={822}
                sizes="180px"
                className="h-auto w-[120px] object-contain sm:w-[132px]"
              />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-brand-muted">
              Discover the beauty of Basilan through its destinations,
              experiences, people, and cultural heritage.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-bold text-brand-navy">
              <MapPin size={16} className="text-brand-orange" aria-hidden="true" />
              <span>Basilan, Philippines</span>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="#"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-lg bg-brand-blue-soft text-brand-blue transition-colors duration-200 hover:bg-brand-blue hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.4v2.2H7v3.2h2.9V21h3.6Z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-lg bg-brand-blue-soft text-brand-blue transition-colors duration-200 hover:bg-brand-blue hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="0.8"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>

              <a
                href="mailto:jaymmaruji@gmail.com"
                aria-label="Email TAGUIMA"
                className="flex size-10 items-center justify-center rounded-lg bg-brand-blue-soft text-brand-blue transition-colors duration-200 hover:bg-brand-blue hover:text-white"
              >
                <Mail size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Link groups */}
          {footerGroups.map((group) => (
            <nav
              key={group.title}
              aria-label={`${group.title} links`}
              className="flex flex-col gap-3.5"
            >
              <h2 className="mb-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-navy">
                {group.title}
              </h2>

              {group.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="w-fit text-sm text-brand-muted transition-colors duration-200 hover:text-brand-blue"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}

          {/* Contact */}
          <div className="flex flex-col items-start sm:col-span-2 lg:col-span-1">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-brand-orange">
              Start exploring
            </span>

            <p className="mt-3 max-w-[240px] text-2xl font-black leading-tight tracking-[-0.02em] text-brand-navy">
              Your next story begins in Basilan.
            </p>

            <Link
              href="#destinations"
              className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-blue px-4 text-xs font-extrabold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-blue-dark motion-reduce:transform-none"
            >
              Discover Basilan
              <ArrowUpRight
                size={16}
                className="text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-border">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-2 px-4 py-5 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <span>© 2026 TAGUIMA. All rights reserved.</span>

          <span className="inline-flex flex-wrap items-center gap-1.5">
            Designed and developed by
            <a
              href="https://www.jaymmaruji.online"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit the portfolio of Jay M. Maruji, developer of TAGUIMA"
              className="group inline-flex items-center gap-1 font-bold text-brand-navy transition-colors duration-200 hover:text-brand-blue"
            >
              Jaymar H. Maruji
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
