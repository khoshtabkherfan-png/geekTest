import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GraduationCap, X } from "lucide-react";
import { useScrollReveal } from "./useScrollReveal";

const SCROLL_THRESHOLD_PX = 7;

export const StickyConsultCta = () => {
  const isRevealed = useScrollReveal(SCROLL_THRESHOLD_PX);
  const [isDismissed, setIsDismissed] = useState(false);

  const isBarVisible = isRevealed && !isDismissed;

  return (
    <AnimatePresence>
      {isBarVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          role="region"
          aria-label="کمپین جلسه مشاوره رایگان"
          className="
            fixed inset-x-0 bottom-0 z-[90] border-t border-[#169976]/15
            bg-white/95 backdrop-blur-md
            [padding-bottom:env(safe-area-inset-bottom)]
            shadow-[0_-8px_24px_rgba(22,153,118,0.10)]
          "
        >
          <div className="container mx-auto flex items-center gap-3 px-3 py-2.5 sm:px-6 sm:py-3">
            <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#169976]/10 text-[#169976] sm:flex">
              <GraduationCap size={18} strokeWidth={2.1} />
            </span>

            <p className="min-w-0 flex-1 text-[11px] font-bold leading-4 text-slate-700 sm:text-sm sm:leading-5">
              یک جلسه مشاوره رایگان دریافت کن
              <br className="sm:hidden" />
              <span className="hidden sm:inline"> </span>و مسیر مطالعاتی‌ات را
              با مشاور بررسی کن
            </p>

            <Link
              to="/free-consultation"
              className="
                shrink-0 rounded-xl bg-[#169976] px-3.5 py-2.5 text-xs font-bold
                text-white shadow-sm shadow-[#169976]/20 transition-colors
                hover:bg-[#117a5d] focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-[#169976]
                focus-visible:ring-offset-2 sm:px-5 sm:text-sm
              "
            >
              دریافت جلسه رایگان
            </Link>

            <button
              type="button"
              onClick={() => setIsDismissed(true)}
              aria-label="بستن نوار مشاوره رایگان"
              className="
                flex h-8 w-8 shrink-0 items-center justify-center rounded-full
                text-slate-400 transition-colors hover:bg-slate-100
                hover:text-slate-600 focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-[#169976]
              "
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyConsultCta;
