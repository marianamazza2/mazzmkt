import type { CharacterId } from "@/components/brand/family-character";
import { receptionist } from "@/data/products";

type FamilyMember = {
  id: CharacterId;
  name: string;
  description: string;
  link?: { label: string; to: string };
};

// Home · «Conoce a la familia». The third product has no public name or date until Mariana decides it.
export const family: FamilyMember[] = [
  {
    id: "mazzmkt",
    name: "MAZZMKT",
    description: "La primera de la familia. Diseña tu marca, programa tu web y automatiza tu negocio.",
    link: { label: "Ver servicios", to: "/servicios" },
  },
  {
    id: "tiqsi",
    name: receptionist.name,
    description: `${receptionist.kind}. Responde consultas y agenda las citas de tu negocio, las 24 horas.`,
    link: { label: `Conocer a ${receptionist.name}`, to: receptionist.href },
  },
  {
    id: "newcomer",
    name: "¿Y estos ojos?",
    description: "Alguien nuevo se está preparando. Todavía no podemos decir su nombre.",
  },
];
