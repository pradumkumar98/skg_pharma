import { PageData } from "@/components/PageData";
import Link from "@/components/SiteLink";
import { Editorial } from "@/components/Editorial";
import { SITE_CONFIG as site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/hi/pack-guide");

export default function HindiGuide() {
  return (
    <article lang="hi" className="hindi-page">
      <PageData path="/hi/pack-guide" />
      <Editorial
        label="SKG Pharma • परिवार के लिए जानकारी"
        title="दवा का लेबल कैसे पढ़ें?"
        image="pack-support.webp"
      >
        <p>
          दवा का पूरा नाम, उसकी सामग्री और पैक का आकार डिब्बे, बोतल या स्ट्रिप पर देखें।
          बैच नंबर और एक्सपायरी की तारीख कभी-कभी डिब्बे के किनारे या स्ट्रिप की पिछली तरफ़
          छपी होती है।
        </p>
        <p>
          अगर किसी शब्द या मात्रा को लेकर संदेह है, तो पैक अपने फ़ार्मासिस्ट या डॉक्टर को
          दिखाएँ।
        </p>
        <Link className="more" href="/products">
          SKG Pharma के उत्पाद देखें →
        </Link>
      </Editorial>
      <section className="wrap block-space">
        <h2>पैक पर लिखे शब्दों का मतलब</h2>
        <div className="addresses">
          {[
            [
              "दवा के नाम के बाद के अक्षर क्यों देखें?",
              "एक ही ब्रांड के अलग-अलग उत्पाद हो सकते हैं। जैसे ANAMOL-P और ANAMOL-SP के नाम मिलते हैं, लेकिन उनकी सामग्री अलग है। नाम का आखिरी हिस्सा भी ज़रूर पढ़ें।",
            ],
            [
              "Composition में क्या लिखा होता है?",
              "इस हिस्से में घटकों के नाम और उनकी मात्रा लिखी होती है। साथ में देखें कि जानकारी एक टैबलेट, एक कैप्सूल या कितने मिलीलीटर के लिए दी गई है।",
            ],
            [
              "Batch No. कहाँ काम आता है?",
              "एक साथ बने उत्पादों के समूह की पहचान बैच नंबर से होती है। पैक से जुड़ी शिकायत में यह नंबर हमारी टीम को सही रिकॉर्ड तक पहुँचने में मदद करता है।",
            ],
            [
              "MFG और EXP में क्या फ़र्क है?",
              "MFG के साथ बनाने की तारीख और EXP के साथ एक्सपायरी की तारीख लिखी होती है। अगर छपाई साफ़ नहीं है, तो अनुमान लगाने की जगह फ़ार्मासिस्ट से पूछें।",
            ],
          ].map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="partner">
        <div className="wrap row">
          <div>
            <h2>पैक के बारे में कोई सवाल है?</h2>
            <p>
              उत्पाद का नाम, बैच नंबर और पैक की साफ़ तस्वीर{" "}
              <a className="underline" href={"mailto:" + site.email}>
                {site.email}
              </a>{" "}
              पर भेजें। अपनी पर्ची या निजी मेडिकल जानकारी न भेजें।
            </p>
          </div>
          <a className="action orange" href={site.phoneHref}>
            फ़ोन करें {site.phoneDisplay}
          </a>
        </div>
      </section>
    </article>
  );
}
