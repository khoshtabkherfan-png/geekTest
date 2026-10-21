import { useState } from "react";
import { Loader2 } from "lucide-react";
import { ConsultationFormErrors, ConsultationFormState, CONTACT_TIME_OPTIONS, FIELD_OF_STUDY_OPTIONS, GRADE_OPTIONS } from "../Home/types/Consultation";
import { isValidCity, isValidFullName, isValidIranMobile, normalizeDigits, toApiMobileFormat } from "../utils";
import { createFreeConsultation } from "../service/inex";


const initialForm: ConsultationFormState = {
  fullName: "",
  mobileNumber: "",
  grade: null,
  fieldOfStudy: null,
  city: "",
  preferredContactTime: null,
};

type ConsultationFormProps = {
  onSuccess: () => void;
};

export const ConsultationForm = ({ onSuccess }: ConsultationFormProps) => {
  const [form, setForm] = useState<ConsultationFormState>(initialForm);
  const [errors, setErrors] = useState<ConsultationFormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const setField = <K extends keyof ConsultationFormState>(
    key: K,
    value: ConsultationFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleMobileChange = (rawValue: string) => {
    const normalized = normalizeDigits(rawValue).replace(/[^\d]/g, "");
    setField("mobileNumber", normalized.slice(0, 11));
  };

  const validate = (): boolean => {
    const nextErrors: ConsultationFormErrors = {};

    if (!isValidFullName(form.fullName)) {
      nextErrors.fullName = "نام و نام خانوادگی را کامل وارد کنید.";
    }

    if (!isValidIranMobile(form.mobileNumber)) {
      nextErrors.mobileNumber = "شماره موبایل معتبر نیست. مثال: 09121234567";
    }

    if (form.grade === null) {
      nextErrors.grade = "پایه تحصیلی را انتخاب کنید.";
    }

    if (form.fieldOfStudy === null) {
      nextErrors.fieldOfStudy = "رشته تحصیلی را انتخاب کنید.";
    }

    if (!isValidCity(form.city)) {
      nextErrors.city = "نام شهر را وارد کنید.";
    }

    if (form.preferredContactTime === null) {
      nextErrors.preferredContactTime = "بهترین زمان تماس را انتخاب کنید.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setServerError(null);

    if (!validate()) return;
    if (
      form.grade === null ||
      form.fieldOfStudy === null ||
      form.preferredContactTime === null
    ) {
      return;
    }

    setStatus("submitting");

    try {
      const result = await createFreeConsultation({
        fullName: form.fullName.trim(),
        mobileNumber: toApiMobileFormat(form.mobileNumber),
        grade: form.grade,
        fieldOfStudy: form.fieldOfStudy,
        city: form.city.trim(),
        preferredContactTime: form.preferredContactTime,
      });

      if (!result.isSuccess) {
        throw new Error(result.message || "request-failed");
      }

      onSuccess();
    } catch (error) {
      setStatus("error");
      setServerError(
        "ثبت درخواست ناموفق بود. لطفاً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید.",
      );
    } finally {
      setStatus((current) => (current === "submitting" ? "idle" : current));
    }
  };

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
      hasError
        ? "border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100"
        : "border-slate-200 focus:border-[#169976] focus:ring-2 focus:ring-[#169976]/20"
    }`;

  const chipClass = (isActive: boolean) =>
    `rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors ${
      isActive
        ? "border-[#169976] bg-[#169976]/10 text-[#137a5e]"
        : "border-slate-200 text-slate-500 hover:border-[#169976]/30"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* نام و نام خانوادگی */}
      <div>
        <label
          htmlFor="fullName"
          className="mb-1.5 block text-xs font-bold text-slate-600"
        >
          نام و نام خانوادگی
        </label>
        <input
          id="fullName"
          type="text"
          value={form.fullName}
          onChange={(e) => setField("fullName", e.target.value)}
          placeholder="مثلاً سارا احمدی"
          autoComplete="name"
          className={inputClass(Boolean(errors.fullName))}
        />
        {errors.fullName && (
          <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>
        )}
      </div>

      {/* موبایل */}
      <div>
        <label
          htmlFor="mobileNumber"
          className="mb-1.5 block text-xs font-bold text-slate-600"
        >
          شماره موبایل دانش‌آموز
        </label>
        <input
          id="mobileNumber"
          type="tel"
          inputMode="numeric"
          dir="ltr"
          value={form.mobileNumber}
          onChange={(e) => handleMobileChange(e.target.value)}
          placeholder="09121234567"
          autoComplete="tel"
          maxLength={11}
          className={`${inputClass(Boolean(errors.mobileNumber))} text-left`}
        />
        {errors.mobileNumber && (
          <p className="mt-1 text-xs text-red-500">{errors.mobileNumber}</p>
        )}
      </div>

      {/* پایه تحصیلی */}
      <div>
        <label className="mb-1.5 block text-xs font-bold text-slate-600">
          پایه تحصیلی
        </label>
        <div className="grid grid-cols-4 gap-2">
          {GRADE_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setField("grade", option.value)}
              className={chipClass(form.grade === option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        {errors.grade && (
          <p className="mt-1 text-xs text-red-500">{errors.grade}</p>
        )}
      </div>

      {/* رشته */}
      <div>
        <label className="mb-1.5 block text-xs font-bold text-slate-600">
          رشته
        </label>
        <div className="grid grid-cols-3 gap-2">
          {FIELD_OF_STUDY_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setField("fieldOfStudy", option.value)}
              className={chipClass(form.fieldOfStudy === option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        {errors.fieldOfStudy && (
          <p className="mt-1 text-xs text-red-500">{errors.fieldOfStudy}</p>
        )}
      </div>

      {/* شهر */}
      <div>
        <label
          htmlFor="city"
          className="mb-1.5 block text-xs font-bold text-slate-600"
        >
          شهر
        </label>
        <input
          id="city"
          type="text"
          value={form.city}
          onChange={(e) => setField("city", e.target.value)}
          placeholder="مثلاً مشهد"
          autoComplete="address-level2"
          className={inputClass(Boolean(errors.city))}
        />
        {errors.city && (
          <p className="mt-1 text-xs text-red-500">{errors.city}</p>
        )}
      </div>

      {/* بهترین زمان تماس */}
      <div>
        <label
          htmlFor="preferredContactTime"
          className="mb-1.5 block text-xs font-bold text-slate-600"
        >
          بهترین زمان تماس
        </label>
        <select
          id="preferredContactTime"
          value={form.preferredContactTime ?? ""}
          onChange={(e) =>
            setField(
              "preferredContactTime",
              e.target.value === "" ? null : Number(e.target.value),
            )
          }
          className={`${inputClass(Boolean(errors.preferredContactTime))} bg-white`}
        >
          <option value="">انتخاب کنید</option>
          {CONTACT_TIME_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.preferredContactTime && (
          <p className="mt-1 text-xs text-red-500">
            {errors.preferredContactTime}
          </p>
        )}
      </div>

      {serverError && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="
          flex w-full items-center justify-center gap-2 rounded-xl
          bg-[#169976] py-3.5 text-sm font-bold text-white
          transition-colors hover:bg-[#117a5d]
          disabled:cursor-not-allowed disabled:opacity-70
        "
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            در حال ارسال...
          </>
        ) : (
          "درخواست جلسه رایگان"
        )}
      </button>
    </form>
  );
};

export default ConsultationForm;
