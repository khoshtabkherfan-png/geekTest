import { motion, useReducedMotion } from "framer-motion";
import Text from "@/components/Text";
import {
  ArrowUpLeft,
  BarChart3,
  CalendarClock,
  ClipboardCheck,
  ShieldCheck,
  UserCog,
  Users,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
  accent: string;
  iconBg: string;
};

const features: Feature[] = [
  {
    icon: Users,
    title: "مدیریت دانش‌آموزان",
    desc: "اطلاعات، مسیر مطالعه و وضعیت هر دانش‌آموز را یک‌جا دنبال کنید.",
    accent: "from-[#169976]/15 to-[#169976]/0",
    iconBg: "bg-[#169976]/10 text-[#137a5e]",
  },
  {
    icon: CalendarClock,
    title: "برنامه‌ریزی هوشمند",
    desc: "برنامه‌های روزانه و هفتگی را دقیق، سریع و منظم بسازید.",
    accent: "from-[#f4c95d]/20 to-[#f4c95d]/0",
    iconBg: "bg-[#f4c95d]/20 text-[#af7a00]",
  },
  {
    icon: ClipboardCheck,
    title: "آزمون و تحلیل",
    desc: "نتیجه آزمون‌ها را ثبت کنید و نقاط قوت و قابل‌بهبود را ببینید.",
    accent: "from-[#7c9cf5]/15 to-[#7c9cf5]/0",
    iconBg: "bg-[#7c9cf5]/12 text-[#4f66b5]",
  },
  {
    icon: BarChart3,
    title: "گزارش‌های پیشرفته",
    desc: "تصویر واضحی از روند پیشرفت، زمان مطالعه و عملکرد بسازید.",
    accent: "from-[#d889b5]/14 to-[#d889b5]/0",
    iconBg: "bg-[#d889b5]/12 text-[#a9507e]",
  },
  {
    icon: UserCog,
    title: "پنل اختصاصی مشاور",
    desc: "جلسات، یادداشت‌ها و ارتباط با والدین را ساده‌تر مدیریت کنید.",
    accent: "from-[#8fb996]/18 to-[#8fb996]/0",
    iconBg: "bg-[#8fb996]/18 text-[#477c52]",
  },
  {
    icon: ShieldCheck,
    title: "امن و همیشه در دسترس",
    desc: "داده‌های شما با دسترسی کنترل‌شده و پشتیبانی مطمئن حفظ می‌شوند.",
    accent: "from-[#94B49F]/18 to-[#94B49F]/0",
    iconBg: "bg-[#94B49F]/18 text-[#476c52]",
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.07,
      duration: 0.48,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export const FeaturesSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="relative overflow-hidden bg-[#fcfdfb] py-16 sm:py-20 lg:py-28"
    >
      {/* تزئین بسیار ملایم پس‌زمینه */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-20 h-64 w-64 rounded-full bg-[#169976]/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#f4c95d]/10 blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-8">
        {/* عنوان */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-[#169976]/15 bg-[#169976]/5 px-3 py-1.5 text-xs font-bold text-[#137a5e]">
            امکانات پلتفرم
          </span>

          <Text
            id="features-title"
            variant="title"
            weight="bold"
            className="mt-4 text-[1.9rem] leading-tight text-slate-800 sm:text-4xl lg:text-5xl"
          >
            همه‌چیز برای یک مسیر
            <span className="mr-2 text-[#169976]">منظم‌تر</span>
          </Text>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            ابزارهای ضروری مدیریت یک مرکز مشاوره، بدون پیچیدگی و در یک محیط
            یکپارچه.
          </p>
        </div>

        {/* کارت‌ها */}
        <div className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.title}
                custom={index}
                variants={cardVariants}
                initial={shouldReduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.18 }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -5,
                        transition: { duration: 0.2 },
                      }
                }
                className="
                  group relative min-h-[220px] overflow-hidden rounded-[24px]
                  border border-slate-200/70 bg-white p-5 shadow-[0_8px_28px_rgba(23,44,34,0.04)]
                  transition-[border-color,box-shadow] duration-300
                  hover:border-[#169976]/25 hover:shadow-[0_18px_38px_rgba(22,153,118,0.10)]
                  sm:min-h-[235px] sm:p-6
                "
              >
                {/* gradient داخلی کارت */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${feature.accent} opacity-70`}
                />

                <div className="relative z-10 flex h-full flex-col items-start text-right">
                  <div className="flex w-full items-start justify-between">
                    <span
                      className="
                        text-xs font-bold tracking-[0.14em] text-slate-300
                        transition-colors duration-300 group-hover:text-[#169976]/55
                      "
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${feature.iconBg} transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon size={21} strokeWidth={1.9} />
                    </div>
                  </div>

                  <div className="mt-auto pt-8">
                    <Text
                      variant="subtitle"
                      weight="semibold"
                      className="text-lg text-slate-800 sm:text-xl"
                    >
                      {feature.title}
                    </Text>

                    <p className="mt-2 max-w-[29ch] text-sm leading-6 text-slate-500">
                      {feature.desc}
                    </p>
                  </div>

                  <div className="mt-4 flex h-5 items-center text-[#169976]">
                    <ArrowUpLeft
                      size={17}
                      strokeWidth={2}
                      className="
                        -translate-x-1 opacity-0 transition-all duration-300
                        group-hover:translate-x-0 group-hover:opacity-100
                      "
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
