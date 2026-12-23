"use client";
import Image from "next/image";
import Link from "@/components/SiteLink";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const slides = [
  {
    label: "Brand",
    image: SITE_CONFIG.homepagePoster,
    kicker: "SKG Pharma • A division of Pharma India®",
    heading: "Advancing Healthcare.",
    accent: "Enriching Lives.",
    text: "We bring together pharmaceuticals, Ayurvedic formulations and nutritional supplements in one healthcare portfolio.",
    link: "Discover Our Products",
    url: "/products",
  },
  {
    label: "Quality",
    image: "banner-options/quality-records-blue.webp",
    kicker: "Quality at SKG Pharma",
    heading: "Behind Every Product.",
    accent: "A Promise of Quality.",
    text: "Before dispatch, we verify batch numbers and expiry dates against supply records and inspect cartons and seals.",
    link: "Our Quality Commitment",
    url: "/quality",
  },
  {
    label: "Partnerships",
    image: "banner-options/partners-meeting-blue.webp",
    kicker: "Pharmacies, clinics and stockists",
    heading: "Together,",
    accent: "We Go Further.",
    text: "We work with pharmacies, clinics and distributors to plan local supply and answer questions about product availability.",
    link: "Partner With SKG Pharma",
    url: "/partnerships",
  },
];

export function HeroMedia() {
  const [current, select] = useState(0);
  const slide = slides[current];

  return (
    <section className="campaign" aria-label="About SKG Pharma">
      <div className="scenery">
        <Image
          key={slide.image}
          src={`/images/${slide.image}`}
          fill
          alt=""
          fetchPriority={current === 0 ? "high" : "auto"}
          loading="eager"
          sizes="(max-width: 800px) 100vw, 80vw"
        />
      </div>
      <div className="wrap campaign-layout">
        <div id="homepage-banner-content" aria-live="polite" className="story">
          <div className="kicker">{slide.kicker}</div>
          <h1>
            {slide.heading} <span>{slide.accent}</span>
          </h1>
          <p>{slide.text}</p>
          <div className="story-actions">
            <Link className="action" href={slide.url}>
              {slide.link}
              <ArrowRight size={18} />
            </Link>
            {current === 0 && (
              <Link className="story-link" href="/about-us">
                Explore SKG Pharma <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
        <div className="chapters" role="group" aria-label="Homepage slides">
          {slides.map((item, i) => (
            <button
              key={item.label}
              type="button"
              aria-controls="homepage-banner-content"
              aria-pressed={i === current}
              onClick={() => select(i)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
