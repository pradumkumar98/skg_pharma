"use client";
import { useState } from "react";
import Link from "@/components/SiteLink";
const copy = {
  en: {
    title: "How to read your medicine pack",
    intro:
      "Have the box, bottle or strip with you? Look for these details on the label.",
    items: [
      [
        "Product name",
        "Look for the complete name, including any letters after it. A brand may have several versions, such as a syrup and a tablet.",
      ],
      [
        "Composition",
        "This section lists ingredients and their amounts. Check the unit printed alongside each amount. Ask a pharmacist if you’re unsure what it means.",
      ],
      [
        "Batch No. and EXP",
        "The batch number identifies a production batch. EXP marks the expiry date. Both may be printed on a carton flap, bottle label or the foil side of a strip.",
      ],
    ],
    help: "Ask about a pack",
    report: "Report a packaging concern",
  },
  hi: {
    title: "दवा के पैक पर क्या देखें?",
    intro: "डिब्बे, बोतल या स्ट्रिप पर ये जानकारियाँ देखें।",
    items: [
      [
        "दवा का पूरा नाम",
        "नाम के बाद लिखे अक्षर भी देखें। एक ही ब्रांड के सिरप और टैबलेट हो सकते हैं।",
      ],
      [
        "सामग्री (Composition)",
        "यहाँ दवा में मौजूद घटकों के नाम और उनकी मात्रा लिखी होती है। मात्रा के साथ लिखी इकाई भी देखें। समझने में दिक्कत हो तो फ़ार्मासिस्ट से पूछें।",
      ],
      [
        "बैच नंबर और EXP",
        "बैच नंबर से पता चलता है कि दवा किस बैच की है। EXP के साथ एक्सपायरी की तारीख लिखी होती है। ये जानकारी डिब्बे के किनारे, बोतल के लेबल या स्ट्रिप के पीछे मिल सकती है।",
      ],
    ],
    help: "पैक के बारे में पूछें",
    report: "पैकेजिंग की समस्या बताएं",
  },
};
export function PackGuide({ product = "" }: { product?: string }) {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const c = copy[lang];
  return (
    <section
      className="wrap block-space split guide"
      id="pack-guide"
      lang={lang}
    >
      <div>
        <div className="kicker">
          {lang === "en"
            ? "For you and your family"
            : "आपके और आपके परिवार के लिए"}
        </div>
        <h2>{c.title}</h2>
        <p>{c.intro}</p>
        <div className="languages">
          {(["en", "hi"] as const).map((l) => (
            <button
              key={l}
              lang={l}
              aria-pressed={l === lang}
              onClick={() => setLang(l)}
            >
              {l === "en" ? "English" : "हिन्दी"}
            </button>
          ))}
        </div>
      </div>
      <div>
        {c.items.map(([name, text], i) => (
          <div className="guide-row" key={name}>
            <span>0{i + 1}</span>
            <div>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          </div>
        ))}
        <div className="flex flex-wrap gap-x-6">
          <Link
            className="more"
            href={
              "/contact-us?product=" + encodeURIComponent(product) + "#inquiry"
            }
          >
            {c.help} →
          </Link>
          <Link className="more" href="/quality#report">
            {c.report} ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
