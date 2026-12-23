export interface Leader {
  name: string;
  title: string;
  photo: string | null;
  focus: string;
  bio: string[];
}
export const chief: Leader = {
  name: "Santosh Kumar Gupta",
  title: "Chief Executive Officer & Partner",
  photo: "/images/santosh-kumar-gupta.jpeg",
  focus: "Regional Sales Manager, Pharma India",
  bio: [
    "Santosh Kumar Gupta leads SKG Pharma and also serves as Regional Sales Manager at Pharma India. His background in pharmaceutical marketing gives him a practical understanding of how local stockists and pharmacies work together.",
    "At SKG Pharma, he brings that field perspective to decisions about the product range, regional partnerships and the support pharmacies need after a delivery.",
  ],
};
export const partners: Leader[] = [
  {
    name: "Abhilash Kumar Gupta",
    title: "Partner & Manager, Pharmacy Operations",
    photo: null,
    focus: "Diploma in Pharmacy (D.Pharm)",
    bio: [
      "Abhilash brings his pharmacy training to the day-to-day questions partners ask about formulations, pack sizes and product information.",
      "He helps pharmacy teams communicate their requirements clearly, whether they need to identify a specific pack or clarify product details before making an enquiry.",
    ],
  },
  {
    name: "Anuj Singh",
    title: "Partner, Business Development",
    photo: "/images/anuj-singh.webp",
    focus: "Trade partnerships and regional outreach",
    bio: [
      "Anuj focuses on relationships with stockists and distribution partners, with an emphasis on regional outreach and understanding local demand.",
      "He helps partners discuss which territories they cover, which products they are looking for and what needs follow-up after the first enquiry.",
    ],
  },
];
