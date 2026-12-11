import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";

const destinationImages = [
  {
    src: "/photos/malamawi-island.jpg",
    alt: "Malamawi Island",
    label: "Malamawi Island",
  },
  {
    src: "/photos/yakan-weaving.jpg",
    alt: "Traditional Yakan weaving",
    label: "Yakan Heritage",
  },
  {
    src: "/photos/basilan-stilt-village.jpg",
    alt: "Basilan stilt village",
    label: "Coastal Communities",
  },
  {
    src: "/photos/marang-marang-lighthouse.jpg",
    alt: "Marang Marang lighthouse",
    label: "Marang Marang",
  },
  {
    src: "/photos/basilan-highlands.jpg",
    alt: "Basilan highlands",
    label: "Basilan Highlands",
  },
  {
    src: "/photos/malamawi-mangroves.jpg",
    alt: "Malamawi mangroves",
    label: "Island Nature",
  },
  {
    src: "/photos/panigayan-beach.jpg",
    alt: "Panigayan Beach",
    label: "Panigayan Beach",
  },
  {
    src: "/photos/isabela-city-plaza.jpg",
    alt: "Isabela City plaza",
    label: "Isabela City",
  },
];

function DestinationMarquee() {
  return (
    <div
      className="hero-marquee"
      aria-label="Discover Basilan destinations"
    >
      <div className="hero-marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="hero-marquee-group"
            aria-hidden={copy === 1}
          >
            {destinationImages.map((item, index) => (
              <div
                key={`${copy}-${item.src}`}
                className={`marquee-card marquee-card-${index + 1}`}
              >
                <div className="marquee-image">
                  <Image
                    src={item.src}
                    alt={copy === 0 ? item.alt : ""}
                    fill
                    sizes="(max-width: 768px) 190px, 280px"
                    priority={copy === 0 && index < 3}
                    className="object-cover"
                  />
                </div>

                {copy === 0 && (
                  <span className="marquee-caption">
                    {item.label}
                  </span>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="home" className="hero-section">

      {/* CENTERED HERO CONTENT */}
      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-line" />
          <span>THE ISLANDS OF BASILAN</span>
          <span className="hero-eyebrow-line" />
        </div>

        <h1 className="hero-title">
          Discover the beauty
          <br className="hidden sm:block" />
          {" "}of <span>Basilan.</span>
        </h1>

        <p className="hero-description">
          A journey through remarkable places, living traditions,
          and the stories of the people who make Basilan unique.
        </p>

        <div className="hero-actions">
          <Link
            href="#destinations"
            className="hero-primary-button"
          >
            Explore Basilan
            <ArrowUpRight size={17} />
          </Link>

          <Link
            href="#kisah"
            className="hero-secondary-button"
          >
            <Compass size={16} />
            Discover its culture
          </Link>
        </div>

        <div className="hero-location">
          <span className="hero-location-dot" />
          BASILAN, PHILIPPINES
        </div>
      </div>

      {/* INFINITE IMAGE MARQUEE */}
      <DestinationMarquee />

      {/* WHITE GRADIENT OVERLAY */}
      <div className="hero-marquee-fade" />
    </section>
  );
}