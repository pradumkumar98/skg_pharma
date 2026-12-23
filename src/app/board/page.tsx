import { PageData } from "@/components/PageData";
import { pageMetadata } from "@/lib/seo";
import { chief, partners, type Leader } from "@/data/board";
import Image from "next/image";
import { Story, Partner } from "@/components/Editorial";
export const metadata = pageMetadata("/board");

function Profile({
  person,
  heading: Heading,
}: {
  person: Leader;
  heading: "h2" | "h3";
}) {
  return (
    <article className="team-profile">
      <div className={person.photo ? "portrait" : "portrait portrait-initials"}>
        {person.photo ? (
          <Image
            src={person.photo}
            fill
            sizes="(max-width: 720px) min(92vw, 410px), min(35vw, 525px)"
            alt={person.name}
          />
        ) : (
          <span aria-hidden="true">
            {person.name.split(" ").map((word) => word[0]).join("")}
          </span>
        )}
      </div>
      <div>
        <Heading>{person.name}</Heading>
        <strong>{person.title}</strong>
        <div>{person.focus}</div>
        {person.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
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
          <Profile person={chief} heading="h2" />
        </div>
      </section>
      <section className="wrap block-space">
        <div className="kicker">Our partners</div>
        <h2>Pharmacy operations and business development</h2>
        <div className="team-partners">
          {partners.map((person) => (
            <Profile key={person.name} person={person} heading="h3" />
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
