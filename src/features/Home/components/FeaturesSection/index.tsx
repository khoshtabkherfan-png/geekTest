import Text from "@/components/Text";
import {
  Users,
  CalendarClock,
  ClipboardCheck,
  BarChart3,
  UserCog,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "مدیریت دانش‌آموزان",
    desc: "ثبت اطلاعات، پیگیری و عملکرد",
  },
  {
    icon: CalendarClock,
    title: "برنامه‌ریزی هوشمند",
    desc: "زمان‌بندی درسی و جلسات",
  },
  {
    icon: ClipboardCheck,
    title: "آزمون و تحلیل",
    desc: "طراحی و گزارش تحلیلی",
  },
  {
    icon: BarChart3,
    title: "گزارش‌های پیشرفته",
    desc: "تحلیل دقیق عملکرد",
  },
  {
    icon: UserCog,
    title: "پنل مشاور",
    desc: "مدیریت جلسات و والدین",
  },
  {
    icon: Shield,
    title: "امنیت و پشتیبانی",
    desc: "حفاظت کامل از داده‌ها",
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="section-padding bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Text
            variant="title"
            weight="bold"
            className="text-4xl text-gray-900"
          >
            همه چیز در یک پلتفرم
          </Text>
          <p className="text-gray-600 mt-3 text-lg">
            هر آنچه برای مدیریت حرفه‌ای مراکز مشاوره تحصیلی نیاز دارید
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="group bg-white border-2 border-[#CEE5D0] hover:border-[#94B49F] rounded-3xl p-10 transition-all hover:shadow-xl flex flex-col items-center text-center h-full"
            >
              {/* آیکون */}
              <div className="w-16 h-16 rounded-2xl bg-[#CEE5D0] flex items-center justify-center mb-8 group-hover:bg-[#94B49F] group-hover:text-white transition-all duration-300">
                <f.icon className="w-9 h-9" />
              </div>

              {/* عنوان */}
              <Text
                variant="subtitle"
                weight="semibold"
                className="text-2xl mb-4 text-gray-900"
              >
                {f.title}
              </Text>

              {/* توضیحات */}
              <p className="text-gray-600 leading-relaxed flex-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
