import { absolute, pages } from "@/lib/seo";
import { chief, partners } from "@/data/board";
import { StructuredData } from "./StructuredData";

export function PageData({ path }: { path: keyof typeof pages }) {
  const [name, description, image] = pages[path];
  const url = absolute(path);
  const type =
    path === "/products"
      ? "CollectionPage"
      : path === "/contact-us"
        ? "ContactPage"
        : path === "/about-us" || path === "/board"
          ? "AboutPage"
          : "WebPage";
  const people =
    path === "/board"
      ? [chief, ...partners].map((person) => ({
          "@type": "Person",
          name: person.name,
          jobTitle: person.title,
          ...(person.photo ? { image: absolute(person.photo) } : {}),
          worksFor: { "@id": absolute("/#organization") },
        }))
      : undefined;
  return (
    <StructuredData
      data={{
        "@type": type,
        "@id": url + "#webpage",
        url,
        name,
        description,
        inLanguage: path === "/hi/pack-guide" ? "hi-IN" : "en-IN",
        isPartOf: { "@id": absolute("/#website") },
        publisher: { "@id": absolute("/#organization") },
        image: absolute("/images/" + image),
        ...(people ? { about: people } : {}),
        ...(path === "/products"
          ? { mainEntity: { "@id": url + "#catalogue" } }
          : {}),
      }}
    />
  );
}
