import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Text from "@/components/Text";

import { DEFAULT_ROLE_ID, roles } from "./data";
import { RoleContent } from "./RoleContent";
import { RolePreview } from "./RolePreview";
import { RoleTabs } from "./RoleTabs";
import type { RoleId } from "./types";

const ease = [0.22, 1, 0.36, 1] as const;

export const RoleProductTour = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<RoleId>(DEFAULT_ROLE_ID);

  const activeRole = useMemo(() => {
    return roles.find((role) => role.id === activeId) ?? roles[0];
  }, [activeId]);

  const handleRoleChange = useCallback((id: RoleId) => {
    setActiveId(id);
  }, []);

  return (
    <section
      id="roles"
      aria-labelledby="roles-title"
      className="relative overflow-hidden bg-white py-4 sm:py-2 lg:py-2"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 hidden h-72 w-72 rounded-full bg-[#169976]/5 blur-3xl sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 hidden h-80 w-80 rounded-full bg-[#f4c95d]/10 blur-3xl sm:block"
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#169976]/15 bg-[#f8fbf8] px-3 py-1.5 text-[11px] font-bold text-[#137a5e] shadow-sm sm:text-xs">
            <Sparkles size={14} strokeWidth={2.2} aria-hidden="true" />
            مخصوص نقش شما
          </span>

          <Text
            id="roles-title"
            variant="title"
            weight="bold"
            className="mt-4 text-[1.8rem] leading-tight text-slate-800 sm:text-4xl lg:text-5xl"
          >
            هر نقش،
            <span className="mr-1.5 text-[#169976] sm:mr-2">
              یک پنل اختصاصی
            </span>
          </Text>

          <p className="mx-auto mt-3 max-w-xl text-[13px] leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
            نقش خود را انتخاب کنید و ببینید GeekTest دقیقاً چه کمکی به شما
            می‌کند.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-8 sm:mt-10">
          <RoleTabs
            roles={roles}
            activeId={activeId}
            onChange={handleRoleChange}
          />
        </div>

        {/* Content panel */}
        <div
          id={`role-panel-${activeRole.id}`}
          role="tabpanel"
          aria-labelledby={`role-tab-${activeRole.id}`}
          className="
            mx-auto mt-2 px-8 max-w-5xl rounded-[24px] border border-slate-200/80
            bg-[#fbfdfb] p-1  shadow-[0_14px_40px_rgba(31,56,42,0.05)]
             sm:rounded-[28px]  
          "
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeRole.id}
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 10,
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
                duration: shouldReduceMotion ? 0 : 0.25,
                ease,
              }}
              className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8"
            >
              {/* Mobile: text first, phone second */}
              <div className="order-1 mt-[20%]">
                <RoleContent role={activeRole} />
              </div>

              <div className="order-2 flex justify-center lg:justify-end">
                <RolePreview role={activeRole} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default RoleProductTour;
