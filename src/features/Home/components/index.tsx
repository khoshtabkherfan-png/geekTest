import IconButton from "@/components/IconButton";

import f from "@assets/image/f.png";

export const DashboardPreview = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={f}
              alt="داشبورد"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold leading-tight mb-8">
              دانشجوی برای تصمیم‌گیری بهتر
            </h2>

            <ul className="space-y-5 text-lg">
              {[
                "نمای کلی عملکرد مؤسسه",
                "بررسی عملکرد مشاوران",
                "تحلیل پیشرفت دانش‌آموزان",
                "گزارش‌های دقیق و حرفه‌ای",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="text-[#94B49F] text-2xl">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <IconButton
              label="ورود به پنل کاربری"
              className="mt-10 px-16 py-4 bg-[#94B49F] hover:bg-[#7F9E8A] text-white text-lg rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
