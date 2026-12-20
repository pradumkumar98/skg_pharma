"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
const slides = [
  {
    label: "Our purpose",
    image: "family.webp",
    kicker: "SKG Pharma • A division of Pharma India®",
    heading: "Healthcare starts",
    accent: "close to home.",
    text: "From the clinic around the corner to your neighbourhood pharmacy, SKG Pharma connects families with medicines, herbal formulations and nutritional supplements.",
    link: "Explore our products",
    url: "/#featured",
  },
  {
    label: "Quality",
    image: "hero-pharma-quality.jpg",
    kicker: "Quality at SKG Pharma",
    heading: "The checks behind",
    accent: "every pack.",
    text: "Before dispatch, we check the batch number, expiry date and seal. If you ever have a concern about a pack, those details help us trace it.",
    link: "See our quality checks",
    url: "/quality",
  },
  {
    label: "Partners",
    image: "dispatch.webp",
    kicker: "Pharmacies, clinics and stockists",
    heading: "Local partners.",
    accent: "A shared purpose.",
    text: "Tell us which products your patients ask for. Our team helps pharmacies, clinics and distributors plan supply for the communities they serve.",
    link: "Partner with SKG",
    url: "/partnerships",
  },
];
export function HeroMedia({ video }: { video: boolean }) {
  const [current, select] = useState(0);
  const [paused, pause] = useState(false);
  const s = slides[current];
  return (
    <section
      className={"campaign campaign-" + current}
      aria-label="About SKG Pharma"
    >
      <div className="scenery">
        <Image
          key={s.image}
          src={"/images/" + s.image}
          fill
          alt=""
          preload
          sizes="100vw"
        />
        {video && current === 1 && !paused && (
          <video autoPlay loop muted playsInline src="/hero_video.mp4" />
        )}
      </div>
      <div className="wrap">
        <div aria-live="polite" className="story" key={current}>
          <div className="kicker">{s.kicker}</div>
          <h1>
            {s.heading} <em>{s.accent}</em>
          </h1>
          <p>{s.text}</p>
          <Link className="action" href={s.url}>
            {s.link}
            <ArrowRight size={20} />
          </Link>
          {current === 0 && (
            <Link className="story-link" href="/about-us">
              Our company <ArrowRight size={17} />
            </Link>
          )}
          {video && current === 1 && (
            <button
              className="ml-4"
              aria-label={paused ? "Play video" : "Pause video"}
              onClick={() => pause(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          )}
        </div>
        <div className="chapters">
          {slides.map((item, i) => (
            <button
              key={item.label}
              aria-pressed={i === current}
              onClick={() => select(i)}
            >
              <span>0{i + 1}</span>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
