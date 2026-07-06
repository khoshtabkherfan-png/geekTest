import Icon from "@/components/Icon";
import React, { type HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

type IconSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
type TextVariant =
  | "display"
  | "title"
  | "subtitle"
  | "body"
  | "caption"
  | "label";
type TextWeight =
  | "thin"
  | "light"
  | "regular"
  | "medium"
  | "semibold"
  | "bold"
  | "extrabold"
  | "black";
type TextWidth = "condensed" | "normal" | "expanded";
type TextContrast = "low" | "mid" | "high";

interface TypographyProps extends HTMLAttributes<HTMLDivElement> {
  variant?: TextVariant;

  /** کنترل وزن مستقل از variant */
  weight?: TextWeight;
  /** کنترل عرض حروف — قابلیت منحصر فونت کهربا */
  width?: TextWidth;
  /** کنترل کنتراست ضربه‌های قلم — قابلیت منحصر فونت کهربا */
  contrast?: TextContrast;

  icon?: string | React.ComponentType<React.SVGProps<SVGSVGElement>>;
  iconSize?: IconSize;
  iconPosition?: "left" | "right";
  iconClassName?: string;

  truncate?: boolean;
  lines?: 1 | 2 | 3 | 4;

  children: React.ReactNode;
}

// ─── مقادیر پیش‌فرض هر variant ───────────────────────────────────────────────

const variantDefaults: Record<
  TextVariant,
  { wght: number; wdth: number; cntr: number; className: string }
> = {
  display: {
    wght: 800,
    wdth: 105,
    cntr: 50,
    className:
      "text-[clamp(28px,6vw,40px)] leading-tight text-gray-900 tracking-tight",
  },
  title: {
    wght: 700,
    wdth: 100,
    cntr: 0,
    className:
      "text-[clamp(20px,4vw,24px)] leading-snug text-gray-900 tracking-tight",
  },
  subtitle: {
    wght: 600,
    wdth: 100,
    cntr: 0,
    className: "text-[clamp(16px,3.5vw,18px)] leading-relaxed text-gray-700",
  },
  body: {
    wght: 400,
    wdth: 100,
    cntr: 0,
    className:
      "text-[clamp(13px,3vw,15px)] leading-relaxed text-typography-base",
  },
  label: {
    wght: 600,
    wdth: 95,
    cntr: 0,
    className:
      "text-[clamp(11px,2.5vw,13px)] leading-none text-gray-500 uppercase tracking-wide",
  },
  caption: {
    wght: 400,
    wdth: 100,
    cntr: 0,
    className: "text-[clamp(12px,2vw,14px)] leading-tight text-gray-400",
  },
};

// ─── تبدیل weight string به عدد ──────────────────────────────────────────────

const weightMap: Record<TextWeight, number> = {
  thin: 100,
  light: 300,
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
};

const widthMap: Record<TextWidth, number> = {
  condensed: 75,
  normal: 100,
  expanded: 125,
};

const contrastMap: Record<TextContrast, number> = {
  low: 0,
  mid: 50,
  high: 100,
};

// ─── Component ────────────────────────────────────────────────────────────────

const Text = ({
  variant = "body",
  weight,
  width,
  contrast,
  icon,
  iconSize = "md",
  iconPosition = "left",
  className = "",
  iconClassName = "",
  truncate = false,
  lines,
  onClick,
  children,
  ...rest
}: TypographyProps) => {
  const defaults = variantDefaults[variant];

  const wght = weight ? weightMap[weight] : defaults.wght;
  const wdth = width ? widthMap[width] : defaults.wdth;
  const cntr = contrast ? contrastMap[contrast] : defaults.cntr;

  const fontVariationStyle: React.CSSProperties = {
    fontVariationSettings: `'wght' ${wght}, 'wdth' ${wdth}, 'CNTR' ${cntr}`,
  };

  const lineClampMap = {
    1: "line-clamp-1",
    2: "line-clamp-2",
    3: "line-clamp-3",
    4: "line-clamp-4",
  };

  const lineClampClass = lines ? lineClampMap[lines] : "";
  const truncateClass = truncate && !lines ? "truncate" : "";

  const baseClasses = twMerge(
    "inline-flex items-center gap-1.5",
    "max-w-full",
    defaults.className,
    iconPosition === "right" ? "flex-row-reverse" : "flex-row",
    onClick
      ? "cursor-pointer select-none active:opacity-70 transition-opacity duration-150"
      : "",
    className,
  );

  return (
    <div
      className={baseClasses}
      style={fontVariationStyle}
      onClick={onClick}
      {...rest}
    >
      {icon && (
        <Icon
          src={icon}
          size={iconSize}
          className={`text-current shrink-0 ${iconClassName}`}
        />
      )}

      <span className={`min-w-0 ${truncateClass} ${lineClampClass}`}>
        {children}
      </span>
    </div>
  );
};

export default Text;
