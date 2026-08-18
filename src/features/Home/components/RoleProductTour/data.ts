import { Building2, GraduationCap, UserRound } from "lucide-react";
import type { RoleItem } from "./types";

import studentPreview from "@/assets/image/home/student-dashboard-preview.png";
import advisorPreview from "@/assets/image/home/advisor-dashboard-preview.png";
import managerPreview from "@/assets/image/home/advisor-dashboard-preview.png";

export const roles: RoleItem[] = [
  {
    id: "student",
    label: "دانش‌آموز",
    badge: "پنل دانش‌آموز",
    title: "برنامه امروز، یک قدم تا انجام شدن",
    description:
      "هر روز دقیقاً بدانید چه چیزی باید بخوانید، چقدر زمان دارید و چه میزان پیش رفته‌اید.",
    highlights: [
      "برنامه روزانه شفاف",
      "ثبت گزارش مطالعه",
      "پیگیری مسیر پیشرفت",
    ],
    ctaLabel: "مشاهده پنل دانش‌آموز",
    ctaHref: "#demo",
    image: studentPreview,
    imageAlt: "پیش‌نمایش پنل دانش‌آموز در GeekTest",
    icon: GraduationCap,
    accent: {
      text: "text-[#137a5e]",
      soft: "bg-[#169976]/10",
      solid: "bg-[#169976]",
      solidHover: "hover:bg-[#117a5d]",
      ring: "focus-visible:ring-[#169976]",
      border: "border-[#169976]/20",
      glow: "bg-[#169976]/15",
    },
  },
  {
    id: "advisor",
    label: "مشاور",
    badge: "پنل مشاور",
    title: "پیگیری هدفمند، بدون فراموشی",
    description:
      "برنامه‌ها، گزارش‌ها و وضعیت دانش‌آموزان را از یک نمای منظم کنترل کنید.",
    highlights: [
      "ساخت برنامه مطالعاتی",
      "مشاهده گزارش عملکرد",
      "مدیریت دانش‌آموزان",
    ],
    ctaLabel: "مشاهده پنل مشاور",
    ctaHref: "#demo",
    image: advisorPreview,
    imageAlt: "پیش‌نمایش پنل مشاور در GeekTest",
    icon: UserRound,
    accent: {
      text: "text-[#a36a00]",
      soft: "bg-[#f4c95d]/20",
      solid: "bg-[#b47b00]",
      solidHover: "hover:bg-[#916200]",
      ring: "focus-visible:ring-[#b47b00]",
      border: "border-[#e5b84d]/45",
      glow: "bg-[#f4c95d]/25",
    },
  },
  {
    id: "manager",
    label: "مدیر مؤسسه",
    badge: "پنل مدیریت",
    title: "یک نمای روشن از عملکرد مجموعه",
    description:
      "وضعیت مشاوران، دانش‌آموزان و روند مجموعه را بدون پراکندگی اطلاعات ببینید.",
    highlights: [
      "آمار کلی مجموعه",
      "نظارت بر مشاوران",
      "مدیریت کاربران",
    ],
    ctaLabel: "مشاهده پنل مدیریت",
    ctaHref: "#contact",
    image: managerPreview,
    imageAlt: "پیش‌نمایش پنل مدیر مؤسسه در GeekTest",
    icon: Building2,
    accent: {
      text: "text-[#3f6b52]",
      soft: "bg-[#94B49F]/20",
      solid: "bg-[#537c5d]",
      solidHover: "hover:bg-[#42664c]",
      ring: "focus-visible:ring-[#537c5d]",
      border: "border-[#94B49F]/40",
      glow: "bg-[#94B49F]/20",
    },
  },
];

export const DEFAULT_ROLE_ID = "advisor" as const;