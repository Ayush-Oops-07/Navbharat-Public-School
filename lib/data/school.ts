import type { NavLink, StatItem } from "@/types";

export const school = {
  name: "Navbharat Public School",
  shortName: "Navbharat",
  motto: "Rising To New Heights",
  established: 2016,
  board: "CBSE",
  classRange: "Nursery to Class 8",
  about:
    "Our CBSE-pattern school offers a dynamic learning environment for students from Nursery to Class 8. We focus on academic excellence, discipline, innovation and holistic development — all within a safe, supportive campus in the heart of Gopalganj.",
  address: {
    line1: "Village – Sukulwan Bajar",
    line2: "Gopalganj, Bihar – 841428",
    full: "Village – Sukulwan Bajar, Gopalganj, Bihar – 841428",
  },
  phone: "+91 99551 71006",
  phoneHref: "tel:+919955171006",
  whatsappNumber: "919955171006",
  whatsappHref:
    "https://wa.me/919955171006?text=" +
    encodeURIComponent(
      "Hello Navbharat Public School, I'd like to enquire about admission."
    ),
  email: "info.navbharatpublicschool@gmail.com",
  mapUrl: "https://maps.app.goo.gl/p1Vytq1muy9mFPdB8",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Navbharat+Public+School+Sukulwan+Bajar+Gopalganj+Bihar+841428&output=embed",
  youtubeUrl: "https://www.youtube.com/@navbharatpublicschool9001",
} as const;

export const navLinks: NavLink[] = [
  { label: "About", href: "/#about" },
  { label: "Notices", href: "/notices" },
  { label: "Academics", href: "/#academics" },
  { label: "Why Us", href: "/#why-us" },
  { label: "Facilities", href: "/#facilities" },
  { label: "Leadership", href: "/#leadership" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
];

export const stats: StatItem[] = [
  { id: "established", value: 2016, label: "Established" },
  { id: "classes", value: 11, label: "Grade levels taught" },
  { id: "board", value: 100, suffix: "%", label: "CBSE aligned curriculum" },
  { id: "faculty", value: 5, suffix: "+", label: "Core leadership team" },
];
