"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
const slides = [
  {
    label: "SKG Pharma",
    image: "family.webp",
    kicker: "SKG Pharma • A division of Pharma India®",
    lines: ["For the people", "who care for", "one another."],
    text: "SKG Pharma works with pharmacies and clinics across India to bring medicines, herbal formulations and nutritional supplements to families.",
    link: "Explore our products",
    url: "/#featured",
  },
  {
    label: "Quality",
    image: "hero-pharma-quality.jpg",
    kicker: "Quality at SKG Pharma",
    lines: ["Following each", "batch from receipt", "to dispatch."],
    text: "A batch number connects a pack on the pharmacy shelf to its supply records. See what we check and how to raise a concern.",
    link: "Follow a batch",
    url: "/quality",
  },
  {
    label: "For professionals",
    image: "dispatch.webp",
    kicker: "Pharmacies, clinics and stockists",
    lines: ["Supporting the", "people who care", "for our families."],
    text: "Find pack information for your pharmacy, request documentation for a clinic or discuss supply for your district.",
    link: "Professional enquiries",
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
            {s.lines[0]}
            <br />
            {s.lines[1]}
            <br />
            <em>{s.lines[2]}</em>
          </h1>
          <p>{s.text}</p>
          <Link className="action" href={s.url}>
            {s.link}
            <ArrowRight size={20} />
          </Link>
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
