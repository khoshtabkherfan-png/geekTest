import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ChevronDown,
  CircleHelp,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import Text from "@/components/Text";

type FaqCategory = "شروع استفاده" | "امکانات" | "امنیت";

type FaqItem = {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
};

const categories: Array<{
  label: FaqCategory;
  icon: typeof Rocket;
}> = [
  { label: "شروع استفاده", icon: Rocket },
  { label: "امکانات", icon: CircleHelp },
  { label: "امنیت", icon: ShieldCheck },
];

const faqs: FaqItem[] = [
  {
    id: "student-panel",
    category: "شروع استفاده",
    question: "آیا دانش‌آموزان هم به GeekTest نیاز دارند؟",
    answer:
      "بله. دانش‌آموز در پنل اختصاصی خود برنامه روزانه، تسک‌ها و روند پیشرفت را می‌بیند و گزارش مطالعه را ثبت می‌کند. مشاور نیز اجرای برنامه و عملکرد او را دنبال می‌کند.",
  },
  {
    id: "installation",
    category: "شروع استفاده",
    question: "آیا لازم است برنامه‌ای نصب کنیم؟",
    answer:
      "خیر. GeekTest یک پلتفرم تحت وب است و از طریق مرورگر موبایل، تبلت و کامپیوتر در دسترس است. فقط وارد حساب کاربری خود شوید.",
  },
  {
    id: "add-student",
    category: "امکانات",
    question: "چطور دانش‌آموز جدید اضافه کنم؟",
    answer:
      "در پنل مشاور یا مدیر به بخش «دانش‌آموزان» بروید و گزینه افزودن دانش‌آموز را بزنید. پس از ثبت اطلاعات، حساب اختصاصی او ساخته می‌شود.",
  },
  {
    id: "trial",
    category: "امکانات",
    question: "آیا امکان دریافت نسخه آزمایشی وجود دارد؟",
    answer:
      "بله. از بخش تماس با ما درخواست خود را ثبت کنید تا امکان مشاهده دمو یا دسترسی آزمایشی متناسب با نیاز مجموعه‌تان فراهم شود.",
  },
  {
    id: "security",
    category: "امنیت",
    question: "اطلاعات کاربران چگونه محافظت می‌شود؟",
    answer:
      "دسترسی‌ها بر اساس نقش کاربر تعریف می‌شوند؛ بنابراین هر فرد فقط اطلاعات مرتبط با حساب خود را می‌بیند و داده‌ها در بستر امن مدیریت می‌شوند.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

type AccordionItemProps = {
  item: FaqItem;
  number: number;
  isOpen: boolean;
  onToggle: () => void;
};

const AccordionItem = ({
  item,
  number,
  isOpen,
  onToggle,
}: AccordionItemProps) => {
  const shouldReduceMotion = useReducedMotion();

  const buttonId = `faq-button-${item.id}`;
  const panelId = `faq-panel-${item.id}`;

  return (
    <article
      className={`
        overflow-hidden rounded-2xl border bg-white transition-all duration-300
        ${
          isOpen
            ? "border-[#169976]/28 shadow-[0_12px_28px_rgba(22,153,118,0.08)]"
            : "border-slate-200/80 shadow-[0_3px_12px_rgba(31,56,42,0.025)]"
        }
      `}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="
            flex min-h-[68px] w-full items-center gap-3 px-3.5 py-3 text-right
            outline-none transition-colors
            focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#169976]
            sm:min-h-[74px] sm:gap-4 sm:px-5 sm:py-4
          "
        >
          {/* شماره سؤال */}
          <span
            aria-hidden="true"
            className={`
              flex h-8 w-8 shrink-0 items-center justify-center rounded-xl
              text-xs font-bold transition-colors sm:h-9 sm:w-9
              ${
                isOpen
                  ? "bg-[#169976] text-white"
                  : "bg-[#169976]/8 text-[#137a5e]"
              }
            `}
          >
            {new Intl.NumberFormat("fa-IR", {
              minimumIntegerDigits: 2,
            }).format(number)}
          </span>

          {/* سؤال */}
          <span
            className={`
              flex-1 text-right text-[13px] font-bold leading-6 sm:text-[15px]
              ${isOpen ? "text-[#137a5e]" : "text-slate-700"}
            `}
          >
            {item.question}
          </span>

          {/* آیکون باز و بسته */}
          <span
            aria-hidden="true"
            className={`
              flex h-8 w-8 shrink-0 items-center justify-center rounded-full
              ${
                isOpen
                  ? "bg-[#169976]/10 text-[#169976]"
                  : "bg-slate-100 text-slate-400"
              }
            `}
          >
            <ChevronDown
              size={17}
              strokeWidth={2.3}
              className={`transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={
              shouldReduceMotion
                ? false
                : {
                    height: 0,
                    opacity: 0,
                  }
            }
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={
              shouldReduceMotion
                ? undefined
                : {
                    height: 0,
                    opacity: 0,
                  }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.25,
              ease,
            }}
            className="overflow-hidden"
          >
            {/*
              موبایل:
              پاسخ تمام‌عرض است؛ دیگر margin-right ثابت ندارد.
              این تفاوت اصلی با نسخه قبلی است.
            */}
            <div className="border-t border-[#169976]/10 px-4 pb-5 pt-4 sm:px-5 sm:pb-6">
              <p className="text-right text-[13px] leading-7 text-slate-500 sm:text-[15px] sm:leading-8">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};

export const FaqSection = () => {
  const shouldReduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] =
    useState<FaqCategory>("شروع استفاده");

  const [openId, setOpenId] = useState<string | null>("student-panel");

  const visibleFaqs = useMemo(
    () => faqs.filter((faq) => faq.category === activeCategory),
    [activeCategory],
  );

  const handleCategoryChange = (category: FaqCategory) => {
    const firstItem = faqs.find((faq) => faq.category === category);

    setActiveCategory(category);
    setOpenId(firstItem?.id ?? null);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative overflow-hidden bg-[#f8fbf8] py-4 sm:py-20 lg:py-8"
    >
      {/* فقط برای دسکتاپ: تزئین پس‌زمینه */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-8 hidden h-80 w-80 rounded-full bg-[#169976]/6 blur-3xl sm:block"
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* عنوان */}
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="
              inline-flex items-center gap-1.5 rounded-full border border-[#169976]/15
              bg-white px-3 py-1.5 text-[11px] font-bold text-[#137a5e]
              shadow-sm sm:gap-2 sm:text-xs
            "
          >
            <CircleHelp size={14} strokeWidth={2.2} />
            پاسخ به پرسش‌های متداول
          </span>

          <Text
            id="faq-title"
            variant="title"
            weight="bold"
            className="
              mt-4 text-[1.8rem] leading-[1.25] text-slate-800
              sm:text-4xl lg:text-5xl
            "
          >
            پیش از شروع،
            <span className="mr-1.5 text-[#169976] sm:mr-2">
              پاسخ‌ها را ببینید
            </span>
          </Text>

          <p className="mx-auto mt-3 max-w-xl text-[13px] leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
            پاسخ کوتاه و شفاف به سؤال‌هایی که احتمالاً قبل از شروع دارید.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-5xl sm:mt-10 lg:mt-12">
          {/* Category selector */}
          <div
            role="tablist"
            aria-label="دسته‌بندی پرسش‌های متداول"
            className="
              -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-2
              [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
              sm:mx-0 sm:justify-center sm:px-0
            "
          >
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.label;

              return (
                <button
                  key={category.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category.label)}
                  className={`
                    inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl
                    px-3 py-2 text-xs font-bold transition-all
                    focus-visible:outline-none focus-visible:ring-2
                    focus-visible:ring-[#169976] focus-visible:ring-offset-2
                    sm:px-4 sm:text-sm
                    ${
                      isActive
                        ? "bg-[#169976] text-white shadow-sm shadow-[#169976]/20"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-[#169976]/25 hover:text-[#137a5e]"
                    }
                  `}
                >
                  <Icon size={15} strokeWidth={2.2} />
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* FAQ list */}
          <div className="mx-auto max-w-3xl">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCategory}
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 8,
                      }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion
                    ? undefined
                    : {
                        opacity: 0,
                        y: -8,
                      }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.2,
                  ease,
                }}
                className="space-y-2.5 sm:space-y-3"
              >
                {visibleFaqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.id}
                    item={faq}
                    number={index + 1}
                    isOpen={openId === faq.id}
                    onToggle={() =>
                      setOpenId((current) =>
                        current === faq.id ? null : faq.id,
                      )
                    }
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {/* CTA موبایل و دسکتاپ */}
            <div
              className="
                mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl
                border border-[#169976]/10 bg-white px-4 py-4 text-center
                sm:mt-6 sm:flex-row sm:px-5 sm:text-right
              "
            >
              <div>
                <p className="text-sm font-bold text-slate-700">
                  پاسخ سؤال خود را پیدا نکردید؟
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  تیم پشتیبانی GeekTest آماده راهنمایی شماست.
                </p>
              </div>

              <a
                href="#contact"
                className="
                  inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5
                  rounded-xl bg-[#169976] px-4 py-2.5 text-sm font-bold text-white
                  shadow-sm shadow-[#169976]/20 transition-all hover:bg-[#117a5d]
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-[#169976] focus-visible:ring-offset-2
                "
              >
                ارتباط با پشتیبانی
                <ArrowLeft size={17} strokeWidth={2.3} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
