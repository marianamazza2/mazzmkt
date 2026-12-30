import type { CharacterId } from "@/components/brand/family-character";
import { receptionist } from "@/data/products";

export type FamilyMember = {
  id: CharacterId;
  name: string;
  kind: string;
  description: string;
  to?: string;
};

// Home · «Conoce a la familia». The brand name is always written in lowercase: mazzmkt.
// Arké (brand strategy product) is announced without a date or a page of its own; its logo is still pending.
export const family: FamilyMember[] = [
  {
    id: "mazzmkt",
    name: "mazzmkt",
    kind: "El estudio",
    description: "Diseñamos tu marca, programamos tu web y automatizamos tu negocio.",
    to: "/servicios",
  },
  {
    id: "tiqsi",
    name: receptionist.name,
    kind: receptionist.kind,
    description: "Responde consultas y agenda las citas de tu negocio, las 24 horas.",
    to: receptionist.href,
  },
  {
    id: "newcomer",
    name: "Arké",
    kind: "Próximamente · Nuevo producto",
    description:
      "Alguien más está a punto de abrir los ojos: automatización de estrategia de marca para empresas de branding.",
  },
];
