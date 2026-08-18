import type { LucideIcon } from "lucide-react";

export type RoleId = "student" | "advisor" | "manager";

export type RoleAccent = {
  text: string;
  soft: string;
  solid: string;
  solidHover: string;
  ring: string;
  border: string;
  glow: string;
};

export type RoleItem = {
  id: RoleId;
  label: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  accent: RoleAccent;
};