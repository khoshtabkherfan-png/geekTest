import {  CheckCircle2 } from "lucide-react";
import type { RoleItem } from "./types";

type RoleContentProps = {
  role: RoleItem;
};

export const RoleContent = ({ role }: RoleContentProps) => {
  return (
    <div className="flex h-full flex-col text-center lg:text-right">
      <span
        className={`
          mx-auto inline-flex w-fit items-center rounded-full px-3 py-1
          text-[11px] font-bold sm:text-xs lg:mx-0
          ${role.accent.soft} ${role.accent.text}
        `}
      >
        {role.badge}
      </span>

      <h3 className="mt-3 text-xl font-bold leading-8 text-slate-800 sm:mt-4 sm:text-2xl sm:leading-9">
        {role.title}
      </h3>

      <p className="mx-auto mt-3 max-w-md text-[13px] leading-7 text-slate-500 sm:text-[15px] sm:leading-8 lg:mx-0">
        {role.description}
      </p>

      <ul className="mx-auto mt-5 w-full max-w-md space-y-2.5 lg:mx-0">
        {role.highlights.map((item) => (
          <li
            key={item}
            className="
              flex items-start justify-center gap-2.5 text-[13px]
              font-medium text-slate-600 sm:text-sm lg:justify-start
            "
          >
            <CheckCircle2
              size={17}
              strokeWidth={2.2}
              className={`mt-0.5 shrink-0 ${role.accent.text}`}
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* <a
        href={role.ctaHref}
        className={`
          mt-6 inline-flex min-h-11 w-full items-center justify-center gap-1.5
          rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-sm
          transition-all duration-200
          focus-visible:outline-none focus-visible:ring-2
          focus-visible:ring-offset-2
          sm:mx-auto sm:w-fit lg:mx-0
          ${role.accent.solid} ${role.accent.solidHover} ${role.accent.ring}
        `}
      >
        {role.ctaLabel}
        <ArrowLeft size={17} strokeWidth={2.3} aria-hidden="true" />
      </a> */}
    </div>
  );
};
