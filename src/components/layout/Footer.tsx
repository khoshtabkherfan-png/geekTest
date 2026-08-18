import { ArrowUpLeft, Mail, MapPin, Phone } from "lucide-react";
import Text from "@/components/Text";
import logo from "@/assets/image/logo.png";

const ENAMAD_HREF =
  "https://trustseal.enamad.ir/?id=7224233&Code=v4dkzkYKafKhTo99PpzXvLcgZ4UwA772";

const ENAMAD_IMG =
  "https://trustseal.enamad.ir/logo.aspx?id=7224233&Code=v4dkzkYKafKhTo99PpzXvLcgZ4UwA772";

const footerLinks = [
  {
    title: "پلتفرم",
    items: [
      { label: "خانه", href: "/" },
      { label: "امکانات", href: "#features" },
      { label: "ویدیوی معرفی", href: "#demo" },
      { label: "تعرفه‌ها", href: "#pricing" },
    ],
  },
  {
    title: "پشتیبانی",
    items: [
      { label: "مرکز راهنما", href: "#help" },
      { label: "سؤالات متداول", href: "#faq" },
      { label: "تماس با ما", href: "#contact" },
      { label: "حریم خصوصی", href: "/privacy" },
    ],
  },
];

const contactItems = [
  {
    label: "۰۹۳۳۷۵۵۶۵۰۹",
    href: "tel:+989337556509",
    icon: Phone,
  },
  {
    label: "info@geektest.ir",
    href: "mailto:info@geektest.ir",
    icon: Mail,
  },
  {
    label: "مشهد، خیابان مهدی، مهدی ۲",
    href: "https://www.google.com/maps/search/?api=1&query=Mashhad",
    icon: MapPin,
    external: true,
  },
];

const EnamadBadge = () => {
  return (
    <a
      href={ENAMAD_HREF}
      target="_blank"
      rel="noreferrer"
      referrerPolicy="origin"
      aria-label="نماد اعتماد الکترونیکی"
      className="
        inline-flex items-center justify-center rounded-xl border border-slate-200/80
        bg-white p-2 shadow-sm transition-all duration-200
        hover:-translate-y-0.5 hover:border-[#169976]/25 hover:shadow-md
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-[#169976] focus-visible:ring-offset-2
      "
    >
      <img
        src={ENAMAD_IMG}
        alt="نماد اعتماد الکترونیکی"
        referrerPolicy="origin"
        loading="lazy"
        decoding="async"
        className="h-[72px] w-auto object-contain sm:h-[80px]"
        {...{ code: "v4dkzkYKafKhTo99PpzXvLcgZ4UwA772" }}
      />
    </a>
  );
};

export const Footer = () => {
  const currentYear = new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
  }).format(new Date());

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#")) return;

    event.preventDefault();

    document.getElementById(href.slice(1))?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#169976]/10 bg-[#fbfdfb] px-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-[#169976]/6 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#f4c95d]/10 blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand + Enamad */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="/"
              aria-label="بازگشت به صفحه اصلی GeekTest"
              className="inline-flex rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#169976] focus-visible:ring-offset-2"
            >
              <img
                src={logo}
                alt="GeekTest"
                loading="lazy"
                className="h-11 w-auto object-contain sm:h-12"
              />
            </a>

            <Text
              variant="body"
              className="mt-4 max-w-sm text-sm leading-7 text-slate-500 sm:text-[15px]"
            >
              نرم‌افزار مدیریت مشاوره کنکور؛ همراه مشاوران، دانش‌آموزان و مؤسسات
              آموزشی در مسیر پیشرفت.
            </Text>

            <a
              href="https://panel.geektest.ir/login"
              target="_blank"
              rel="noreferrer"
              className="
                mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#137a5e]
                transition-opacity hover:opacity-70 focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-[#169976]
                focus-visible:ring-offset-2
              "
            >
              ورود به پلتفرم
              <ArrowUpLeft size={17} strokeWidth={2.2} />
            </a>

            {/* اینماد */}
            <div className="mt-6">
              <p className="mb-2 text-xs font-medium text-slate-400">
                نماد اعتماد
              </p>
              <EnamadBadge />
            </div>
          </div>

          {/* Navigation */}
          {footerLinks.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className="lg:col-span-2"
            >
              <Text
                variant="subtitle"
                weight="semibold"
                className="text-base text-slate-800"
              >
                {group.title}
              </Text>

              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(event) => handleAnchorClick(event, item.href)}
                      className="
                        text-sm text-slate-500 transition-colors duration-200
                        hover:text-[#137a5e] focus-visible:outline-none
                        focus-visible:ring-2 focus-visible:ring-[#169976]/45
                      "
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Text
              variant="subtitle"
              weight="semibold"
              className="text-base text-slate-800"
            >
              ارتباط با ما
            </Text>

            <ul className="mt-4 space-y-3.5">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      className="
                        group flex items-start gap-3 rounded-xl py-1 text-sm
                        text-slate-500 transition-colors hover:text-[#137a5e]
                        focus-visible:outline-none focus-visible:ring-2
                        focus-visible:ring-[#169976]/45
                      "
                    >
                      <span
                        className="
                          flex h-8 w-8 shrink-0 items-center justify-center
                          rounded-lg bg-[#169976]/8 text-[#169976]
                          transition-colors group-hover:bg-[#169976]/14
                        "
                      >
                        <Icon size={15} strokeWidth={2} />
                      </span>

                      <span className="pt-1.5 leading-5">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-slate-200/70">
        <div
          className="
            container mx-auto flex flex-col items-center justify-between gap-4
            px-5 py-5 text-center
            sm:flex-row sm:px-6 sm:text-right lg:px-8
          "
        >
          <p className="text-xs leading-6 text-slate-400 sm:text-sm">
            © {currentYear} GeekTest. تمامی حقوق محفوظ است.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
            <a
              href="/privacy"
              className="text-slate-400 transition-colors hover:text-[#137a5e]"
            >
              حریم خصوصی
            </a>

            <span aria-hidden="true" className="h-3 w-px bg-slate-200" />

            <a
              href="/terms"
              className="text-slate-400 transition-colors hover:text-[#137a5e]"
            >
              شرایط استفاده
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
