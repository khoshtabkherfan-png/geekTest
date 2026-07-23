import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Building2, GraduationCap, HeartHandshake, Users } from "lucide-react";
import Text from "@/components/Text";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  duration?: number;
};

const stats = [
  {
    value: 900,
    suffix: "+",
    label: "دانش‌آموز فعال",
    icon: GraduationCap,
    color: "text-[#169976]",
    bg: "bg-[#169976]/10",
  },
  {
    value: 50,
    suffix: "+",
    label: "مشاور و مدرس",
    icon: Users,
    color: "text-[#b47b00]",
    bg: "bg-[#f4c95d]/20",
  },
  {
    value: 10,
    suffix: "+",
    label: "مؤسسه همکار",
    icon: Building2,
    color: "text-[#537c5d]",
    bg: "bg-[#94B49F]/20",
  },
  {
    value: 98,
    suffix: "٪",
    label: "رضایت کاربران",
    icon: HeartHandshake,
    color: "text-[#b35079]",
    bg: "bg-[#e9b3cb]/25",
  },
];

const statEase = [0.22, 1, 0.36, 1] as const;

const toFaNum = (value: number) => {
  return new Intl.NumberFormat("fa-IR").format(value);
};

const AnimatedCounter = ({
  value,
  suffix = "",
  duration = 1.7,
}: AnimatedCounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.7,
  });

  const shouldReduceMotion = useReducedMotion();
  const motionValue = useMotionValue(0);

  const springValue = useSpring(motionValue, {
    duration: shouldReduceMotion ? 0 : duration * 1000,
    bounce: 0,
  });

  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(Math.round(latest));
    });

    return () => unsubscribe();
  }, [springValue]);

  return (
    <span
      ref={ref}
      className="inline-flex items-baseline gap-0.5 tabular-nums"
      aria-label={`${toFaNum(value)}${suffix}`}
    >
      <span>{toFaNum(displayValue)}</span>

      {suffix && (
        <span className="text-[0.72em] font-bold leading-none">{suffix}</span>
      )}
    </span>
  );
};

export const StatsBar = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="آمار پلتفرم GeekTest"
      className="
        relative overflow-hidden rounded-[28px] border border-[#169976]/10
        bg-white px-3 py-3 shadow-[0_14px_40px_rgba(30,76,56,0.07)]
        sm:rounded-[32px] sm:px-4 sm:py-4
      "
    >
      {/* تزئین مینیمال پس‌زمینه */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-[#169976]/6 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-44 w-44 rounded-full bg-[#f4c95d]/10 blur-3xl"
      />

      <div className="relative grid grid-cols-2 divide-x divide-x-reverse divide-slate-100 md:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.label}
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 14,
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: 0.45,
                delay: index * 0.07,
                ease: statEase,
              }}
              className="
                relative flex min-h-[116px] flex-col items-center justify-center
                px-2 text-center
                odd:border-b odd:border-slate-100
                md:min-h-[132px] md:px-4 md:odd:border-b-0
              "
            >
              {/* جداکننده کارت‌ها در دسکتاپ */}
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-1/2 hidden h-14 w-px -translate-y-1/2 bg-slate-100 md:block"
                />
              )}

              <div
                className={`mb-2 flex h-8 w-8 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
              >
                <Icon size={16} strokeWidth={2} />
              </div>

              <Text
                variant="subtitle"
                weight="bold"
                className={`text-[1.65rem] leading-none sm:text-3xl ${stat.color}`}
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </Text>

              <p className="mt-2 text-xs font-medium text-slate-500 sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default StatsBar;
