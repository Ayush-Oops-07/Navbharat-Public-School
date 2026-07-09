import type { LeadershipMember } from "@/types";

/**
 * Founders receive special visual emphasis in the Leadership section
 * (a distinct spotlight treatment, separate from the staff grid).
 */
export const founders: LeadershipMember[] = [
  {
    id: "manoj",
    name: "Manoj Kumar Prasad",
    role: "Founder & Director",
    image: "/staff/director.jpeg",
    order: 1,
  },
  {
    id: "mandeep",
    name: "Mandeep Kumar Kushwaha",
    role: "Founder",
    image: "/staff/founder-mandeep.jpg",
    order: 2,
  },
  {
    id: "prashant",
    name: "Prashant Kumar Singh",
    role: "Founder",
    image: "/staff/founder-prashant.jpg",
    order: 3,
  },
];

export const leadership: LeadershipMember[] = [
  {
    id: "principal",
    name: "Mannu Kumar",
    role: "Principal",
    image: "/staff/principal.jpeg",
    order: 1,
  },
  {
    id: "vice-principal",
    name: "Vivek Ranjan Tiwari",
    role: "Vice Principal",
    image: "/staff/vice-principal.jpeg",
    order: 2,
  },
  {
    id: "academic-incharge",
    name: "Deepak Kumar Kushwaha",
    role: "Academic Incharge / HOD",
    image: "/staff/academic-incharge.jpeg",
    order: 3,
  },
  {
    id: "accountant",
    name: "Israt Jahan",
    role: "Accountant",
    image: "/staff/accountant.jpeg",
    order: 4,
  },
];
