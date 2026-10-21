import { CheckCircle2, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export const ConsultationSuccess = () => {
  return (
    <div className="flex flex-col items-center px-4 py-10 text-center sm:py-14">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#169976]/10 text-[#169976]">
        <CheckCircle2 size={34} strokeWidth={2} />
      </span>

      <h1 className="mt-5 text-xl font-bold text-slate-800 sm:text-2xl">
        درخواستت با موفقیت ثبت شد ✅
      </h1>

      <p className="mt-3 max-w-sm text-sm leading-7 text-slate-500 sm:text-[15px]">
        اطلاعاتت برای مشاور ارسال شد.
      </p>

      <div className="mt-6 flex w-full max-w-sm items-start gap-3 rounded-2xl border border-[#169976]/15 bg-[#f7faf7] p-4 text-right">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#169976]/10 text-[#169976]">
          <Phone size={17} strokeWidth={2} />
        </span>
        <p className="text-sm leading-7 text-slate-600">
          کارشناسان ما در بازه انتخاب‌شده با شما تماس می‌گیرند تا زمان جلسه
          مشاوره رایگان هماهنگ شود. لطفاً تلفنت را در دسترس نگه دار.
        </p>
      </div>

      <Link
        to="/"
        className="mt-8 text-sm font-bold text-[#137a5e] hover:opacity-70"
      >
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
};

export default ConsultationSuccess;
