import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "@/assets/image/logo.png";

const navItems = [
  { label: "خانه", href: "/" },
  { label: "امکانات", href: "#features" },
  { label: "تعرفه‌ها", href: "#pricing" },
  { label: "بلاگ", href: "#blog" },
  { label: "تماس با ما", href: "#contact" },
];

const headerEase = [0.22, 1, 0.36, 1] as const;

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setIsMenuOpen(false);

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#")) {
      closeMenu();
      return;
    }

    event.preventDefault();

    document.getElementById(href.slice(1))?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    closeMenu();
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isMenuOpen) {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 768px)");

    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };

    desktopMedia.addEventListener("change", closeOnDesktop);

    return () => desktopMedia.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`
        fixed inset-x-0 top-0 z-50 transition-all duration-300
        ${
          isScrolled || isMenuOpen
            ? "border-b border-[#169976]/10 bg-white/80 shadow-[0_8px_28px_rgba(25,70,51,0.06)] backdrop-blur-xl"
            : "border-b border-transparent bg-white/25 backdrop-blur-sm"
        }
      `}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-[68px] items-center justify-between sm:h-[72px]">
          {/* Logo */}
          <a
            href="/"
            className="group flex shrink-0 items-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#169976] focus-visible:ring-offset-2"
          >
            <img
              src={logo}
              alt="GeekTest"
              className="h-20 object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-32"
              loading="eager"
            />
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="ناوبری اصلی"
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(event) => handleAnchorClick(event, item.href)}
                className="
                  rounded-xl px-3 py-2 text-sm font-medium text-slate-600
                  transition-colors duration-200 hover:bg-[#169976]/7
                  hover:text-[#137a5e]
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-[#169976]/45
                  lg:px-4 lg:text-[15px]
                "
              >
                {item.label}
              </a>
            ))}
          </nav>

          

          {/* Mobile toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="
              inline-flex h-11 w-11 items-center justify-center rounded-xl
              border border-[#169976]/10 bg-white/65 text-slate-700
              shadow-sm backdrop-blur-sm transition-colors duration-200
              hover:bg-white focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-[#169976]
              md:hidden
            "
            aria-label={isMenuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence initial={false} mode="wait">
              {isMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -80, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 80, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                >
                  <X size={21} strokeWidth={2.2} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 80, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -80, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu size={22} strokeWidth={2.2} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: headerEase }}
            className="overflow-hidden md:hidden"
          >
            <nav
              aria-label="ناوبری موبایل"
              className="border-t border-[#169976]/10 bg-white/90 px-4 pb-5 pt-3 backdrop-blur-xl"
            >
              <div className="container mx-auto">
                <div className="flex flex-col gap-1">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      onClick={(event) => handleAnchorClick(event, item.href)}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.05 + index * 0.045,
                        duration: 0.24,
                      }}
                      className="
                        rounded-xl px-4 py-3 text-right text-[15px] font-medium
                        text-slate-700 transition-colors hover:bg-[#169976]/7
                        hover:text-[#137a5e] focus-visible:outline-none
                        focus-visible:ring-2 focus-visible:ring-[#169976]/45
                      "
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </div>

                
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
