export interface Leader {
  name: string;
  title: string;
  photo: string | null;
  focus: string;
  bio: string;
}
export const chief: Leader = {
  name: "Santosh Kumar Gupta",
  title: "Chief Executive Officer & Partner",
  photo: "/images/santosh-kumar-gupta.jpeg",
  focus: "Regional Sales Manager, Pharma India",
  bio: "Santosh Kumar Gupta leads SKG Pharma and also serves as Regional Sales Manager at Pharma India. His background in pharmaceutical marketing gives him a practical understanding of how local stockists and pharmacies work together.",
};
export const partners: Leader[] = [
  {
    name: "Abhilash Kumar Gupta",
    title: "Partner & Manager, Pharmacy Operations",
    photo: null,
    focus: "Diploma in Pharmacy (D.Pharm)",
    bio: "Abhilash brings his pharmacy training to the day-to-day questions partners ask about formulations, pack sizes and product information. His focus is helping pharmacy teams communicate their requirements clearly.",
  },
  {
    name: "Anuj Singh",
    title: "Partner, Business Development",
    photo: "/images/anuj-singh.webp",
    focus: "Trade partnerships and regional outreach",
    bio: "Anuj focuses on relationships with stockists and distribution partners. His work connects conversations about local demand with practical questions about territory coverage, product availability and follow-up.",
  },
];
