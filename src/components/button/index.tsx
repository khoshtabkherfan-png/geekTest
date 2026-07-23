import React, { type ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export const LoadingSpinner: React.FC = () => (
  <svg
    className="animate-spin h-5 w-5 text-white"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);

type ButtonVariant = "primary" | "success" | "error";
type ButtonSize = "style1" | "style2";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  classNameButton?: string;
  loading?: boolean;
}

// اضافه کردن استایل‌های دقیق‌تر برای حالت disabled
const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#94B49F] text-white shadow-[0px_8px_16px_0px_rgba(148,180,159,0.3)] disabled:bg-gray-500/40 disabled:text-gray-300 disabled:shadow-sm disabled:opacity-100",
  success:
    "bg-green-300 text-white shadow-[0px_8px_16px_0px_rgba(50,205,48,0.24)] hover:bg-status-success/90 disabled:bg-gray-300 disabled:text-gray-500 disabled:shadow-none disabled:opacity-100",
  error:
    "bg-red-300 text-white shadow-[0px_8px_16px_0px_rgba(255,37,17,0.28)] hover:bg-status-error/90 disabled:bg-gray-300 disabled:text-gray-500 disabled:shadow-none disabled:opacity-100",
};

const sizeStyles: Record<ButtonSize, string> = {
  style1: "w-full max-w-[182px] h-12 text-base",
  style2: "w-full max-w-[286px] h-12 text-base",
};

const Button = ({
  variant = "primary",
  size = "style1",
  disabled = false,
  className = "",
  loading = false,
  children,
  classNameButton = "",
  ...rest
}: ButtonProps) => {
  // ترکیب کلاس‌ها
  const buttonClasses = twMerge(
    "relative inline-flex items-center justify-center gap-2",
    "rounded-[150px] font-medium px-4",
    "transition-all duration-200 select-none",
    "disabled:cursor-not-allowed",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  return (
    <div className={classNameButton}>
      <button
        disabled={disabled || loading}
        className={buttonClasses}
        {...rest}
      >
        <span className="flex items-center justify-center gap-2 w-full">
          {/* نمایش لودر در صورت true بودن prop loading */}
          {loading && <LoadingSpinner />}

          <span>{loading ? "در حال ارسال..." : children}</span>
        </span>
      </button>
    </div>
  );
};

export default Button;
