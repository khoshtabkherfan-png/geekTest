import Text from "@/components/Text";
import IconButton from "@/components/IconButton";
import image from "@assets/image/f.png";

export const HeroSection = () => {
  return (
    <section
      className="relative pt-16 pb-16 lg:pt-20 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #FDFFB8 0%, #CEE5D0 100%)",
      }}
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* محتوای متنی - مطابق تصویر */}
          <div className="flex flex-col items-center gap-y-4 lg:gap-y-6 justify-center text-center">
            <Text
              variant="display"
              weight="bold"
              className="text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-gray-600 tracking-[-2px]"
            >
              سیستم هوشمند مدیریت
            </Text>
            <Text
              variant="display"
              weight="bold"
              className="text-4xl md:text-5xl lg:text-5xl leading-[1.1] text-[#169976] tracking-[-2px] -mt-2"
            >
              مراکز مشاوره تحصیلی
            </Text>

            <Text
              variant="subtitle"
              className="mt-6 text-lg md:text-xl lg:text-2xl text-gray-500 max-w-2xl mx-auto leading-relaxed"
            >
              پلتفرم یکپارچه برای مدیریت دانش‌آموزان، برنامه‌ریزی، آزمون،
              گزارش‌گیری و تحلیل عملکرد
            </Text>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <IconButton
                label="درخواست دمو"
                className="px-10 py-3.5 bg-[#169976]/70 hover:bg-[#99BC85] text-white text-base md:text-lg font-semibold rounded-2xl shadow-lg shadow-[#94B49F]/30 transition-all duration-300 hover:scale-105"
              />
              <IconButton
                label="مشاهده امکانات"
                className="px-8 py-3.5 bg-white border-2 border-[#FDFFB8] text-zinc-600 hover:bg-[#FCF8E8] text-base md:text-lg font-semibold rounded-2xl transition-all duration-300 hover:scale-105"
              />
            </div>
          </div>

          {/* Mockup لپ‌تاپ + موبایل - مطابق تصویر */}
          <div className="flex-1 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[620px] lg:max-w-[680px]">
              {/* Shadow Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#94B49F]/15 via-transparent to-[#ECB390]/15 rounded-[4rem] blur-3xl -z-10 scale-95" />

              {/* Laptop Mockup */}
              <img
                src={image}
                alt="داشبورد GeekTest"
                className="w-full shadow-2xl rounded-3xl border border-white/70 relative z-10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-12 right-12 w-64 h-64 bg-[#94B49F]/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-12 w-80 h-80 bg-[#ECB390]/10 rounded-full blur-3xl -z-10" />
    </section>
  );
};
