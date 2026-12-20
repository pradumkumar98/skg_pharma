import { PageData } from "@/components/PageData";
import { pageMetadata } from "@/lib/seo";
import { chief, partners, type Leader } from "@/data/board";
import Image from "next/image";
import { Story, Partner } from "@/components/Editorial";
export const metadata = pageMetadata("/board");
function Portrait({ person }: { person: Leader }) {
  return (
    <div className="portrait">
      {person.photo ? (
        <Image
          src={person.photo}
          fill
          sizes="(max-width:700px) 88vw, 38vw"
          alt={person.name}
        />
      ) : (
        <span aria-hidden="true">
          {person.name
            .split(" ")
            .map((w) => w[0])
            .join("")}
        </span>
      )}
    </div>
  );
}
export default function Team() {
  return (
    <>
      <PageData path="/board" />
      <section className="wash">
        <div className="wrap block-space">
          <div className="kicker">Our team</div>
          <h1>Meet the people behind SKG Pharma</h1>
          <div className="chief">
            <Portrait person={chief} />
            <div>
              <h2>{chief.name}</h2>
              <strong>{chief.title}</strong>
              <div>{chief.focus}</div>
              <p>{chief.bio}</p>
              <p>
                At SKG Pharma, he brings that field perspective to decisions
                about the product range, regional partnerships and the support
                pharmacies need after a delivery.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap block-space">
        <div className="kicker">Our partners</div>
        <h2>Pharmacy operations and business development</h2>
        <div className="addresses">
          {partners.map((person) => (
            <article className="bio" key={person.name}>
              <Portrait person={person} />
              <h3>{person.name}</h3>
              <strong>{person.title}</strong>
              <div>{person.focus}</div>
              <p>{person.bio}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="wash">
        <Story
          label="Working together"
          title="One point of contact for trade partners"
          image="dispatch.webp"
          link="Explore partnerships"
          href="/partnerships"
        >
          <p>
            A stockist may need to discuss a new territory, confirm a pack size
            and follow up on an earlier delivery. You can bring these questions
            to the same team. Include your location and a short summary so we
            can involve the right partner.
          </p>
        </Story>
      </div>
      <Partner />
    </>
  );
}
