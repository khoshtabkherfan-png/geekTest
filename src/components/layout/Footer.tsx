import Text from "@/components/Text";
import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const footerLinks = [
  {
    title: "دسترسی سریع",
    items: [
      { label: "خانه", href: "#" },
      { label: "امکانات", href: "#features" },
      { label: "پنل مشاور", href: "#consultant" },
      { label: "بلاگ", href: "#" },
    ],
  },
  {
    title: "پشتیبانی",
    items: [
      { label: "مرکز راهنما", href: "#" },
      { label: "سوالات متداول", href: "#faq" },
      { label: "تماس با ما", href: "#contact" },
      { label: "حریم خصوصی", href: "#" },
    ],
  },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-green2/20 to-whiteBackGround border-t border-green2/30 mt-auto">
      {/* بخش بالایی فوتر */}
      <div className="container pt-10 pb-8 sm:pt-14 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* ستون اول: برند + توضیح */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 bg-gradient-to-br from-orange1 to-orange2 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <Text variant="title" weight="bold" className="text-orange1">
                GeeKTest
              </Text>
            </div>

            <Text
              variant="body"
              className="text-typography-mute leading-relaxed text-sm"
            >
              پلتفرم هوشمند مدیریت مراکز مشاوره تحصیلی. همراه معلم‌ها و
              دانش‌آموزان برای رسیدن به موفقیت.
            </Text>

            {/* شبکه‌های اجتماعی - در فوتر موبایل */}
            <div className="flex gap-3 mt-4">
              {[
                { Icon: "✔", href: "#" },
                { Icon: "💼", href: "#" },
                { Icon: "🐦", href: "#" },
              ].map(({  href }, index) => (
                <a
                  key={index}
                  href={href}
                  className="w-9 h-9 rounded-full bg-green2/50 flex items-center justify-center hover:bg-orange1 hover:text-white transition-colors text-typography-mute hover:shadow-md"
                  aria-label="شبکه اجتماعی"
                >
                  {/* <Icon className="w-4 h-4" /> */}
                </a>
              ))}
            </div>
          </div>

          {/* ستون‌های لینک‌ها */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <Text
                variant="subtitle"
                weight="semibold"
                className="text-typography-base mb-3"
              >
                {group.title}
              </Text>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-typography-mute hover:text-orange1 transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* اطلاعات تماس - در موبایل زیر لینک‌ها */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Text
              variant="subtitle"
              weight="semibold"
              className="text-typography-base mb-3"
            >
              تماس با ما
            </Text>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-typography-mute">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-orange1" />
                <span>۰۲۱-۱۲۳۴۵۶۷۸</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-typography-mute">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-orange1" />
                <span>info@geektest.ir</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-typography-mute">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-orange1" />
                <span>تهران، خیابان ولیعصر، پلاک ۱۲۳</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* بخش پایینی فوتر (کپی‌رایت) */}
      <div className="border-t border-green2/30">
        <div className="container py-4 sm:py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-right">
            <Text
              variant="caption"
              className="text-typography-mute/70 text-xs sm:text-sm"
            >
              © {currentYear} تمامی حقوق محفوظ است. | GeeKTest
            </Text>

            <div className="flex items-center gap-4 text-xs sm:text-sm text-typography-mute/60">
              <a href="#" className="hover:text-orange1 transition-colors">
                حریم خصوصی
              </a>
              <span className="w-px h-3 bg-green2/50" />
              <a href="#" className="hover:text-orange1 transition-colors">
                شرایط استفاده
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
