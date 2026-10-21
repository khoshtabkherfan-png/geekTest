import { useState } from "react";
import { CheckCircle2, GraduationCap } from "lucide-react";
import Seo from "@/components/Seo";
import ConsultationSuccess from "./ConsultationSuccess";
import ConsultationForm from "./ConsultationForm";


const benefits = [
  {
    title: "بررسی شرایط فعلی",
    description: "سطح درسی، پایه و وضعیت مطالعه بررسی می‌شود.",
  },
  {
    title: "شناخت نقاط ضعف",
    description: "مشاور مهم‌ترین موانع مسیرت را مشخص می‌کند.",
  },
  {
    title: "تعیین مسیر اولیه",
    description: "برای ادامه مسیر، پیشنهاد متناسب با شرایطت دریافت می‌کنی.",
  },
];

export const ConsultationPage = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <>
      <Seo
        title="جلسه مشاوره رایگان کنکور"
        description="یک جلسه مشاوره اولیه رایگان دریافت کن و شرایط تحصیلی و مسیر مطالعاتی‌ات را با مشاور بررسی کن."
        path="/free-consultation"
        noIndex
      />

      <div className="min-h-dvh bg-[#fbfdfb] py-8 sm:py-12">
        <div className="container mx-auto max-w-md px-4 sm:max-w-lg">
          {isSubmitted ? (
            <ConsultationSuccess />
          ) : (
            <>
              {/* Hero */}
              <div className="relative text-center">
                {/* پس‌زمینه ملایم */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-0 h-40 w-64 -translate-x-1/2 rounded-full bg-[#169976]/12 blur-3xl"
                />

                {/* Badge کمپین */}
                <span
                  className="
      relative inline-flex items-center gap-1.5 rounded-full border
      border-[#169976]/20 bg-[#169976]/8 px-3 py-1.5 text-[11px]
      font-bold text-[#137a5e] sm:text-xs
    "
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#169976] opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#169976]" />
                  </span>
                  ویژه دانش‌آموزان و داوطلبان کنکور
                </span>

                {/* آیکون */}
                <div className="relative mx-auto mt-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#169976] to-[#0e6b52] shadow-lg shadow-[#169976]/25">
                  <GraduationCap
                    size={26}
                    strokeWidth={2}
                    className="text-white"
                  />
                </div>

                {/* عنوان با تاکید رنگی */}
                <h1 className="relative mt-5 text-xl font-bold leading-8 text-slate-800 sm:text-[1.7rem] sm:leading-[2.4rem]">
                  برای کنکور،{" "}
                  <span className="relative inline-block">
                    فقط بیشتر درس خوندن
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 200 12"
                      className="absolute -bottom-1 left-0 h-2.5 w-full text-[#f4c95d]"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M2 9C40 3 130 2 198 8"
                        stroke="currentColor"
                        strokeWidth="5"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </svg>
                  </span>{" "}
                  کافی نیست.
                  <br />
                  اول باید بدونی با توجه به شرایطت،{" "}
                  <span className="text-[#169976]">چه مسیری</span> برات مناسبه.
                </h1>

                {/* توضیح */}
                <p className="relative mx-auto mt-3.5 max-w-sm text-sm leading-7 text-slate-500 sm:text-[15px]">
                  یک جلسه مشاوره اولیه{" "}
                  <span className="font-bold text-[#137a5e]">رایگان</span>{" "}
                  دریافت کن و شرایط تحصیلی و مسیر مطالعاتی‌ات را با مشاور بررسی
                  کن.
                </p>

                {/* ردیف اعتماد */}
                <div className="relative mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-medium text-slate-500 sm:text-xs">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2
                      size={14}
                      className="text-[#169976]"
                      strokeWidth={2.3}
                    />
                    کاملاً رایگان
                  </span>
                 
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2
                      size={14}
                      className="text-[#169976]"
                      strokeWidth={2.3}
                    />
                    کمتر از ۲ دقیقه
                  </span>
                </div>
              </div>

              {/* Benefits */}
              <div className="mt-6 space-y-2.5">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#169976]/10 text-[#169976]">
                      <CheckCircle2 size={16} strokeWidth={2.2} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        {benefit.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-6 text-slate-500">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Form */}
              <div className="mt-7 rounded-[24px] border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6">
                <ConsultationForm onSuccess={() => setIsSubmitted(true)} />
              </div>

              <p className="mt-4 text-center text-[11px] text-slate-400">
                اطلاعات شما فقط برای هماهنگی جلسه مشاوره استفاده می‌شود.
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default ConsultationPage;
