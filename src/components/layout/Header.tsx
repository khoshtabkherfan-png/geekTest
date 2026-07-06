import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/image/logo.png";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // تشخیص اسکرول
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // بستن منو با کلیک خارج
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navItems = [
    { label: "خانه", href: "/" },
    { label: "امکانات", href: "#features" },
    { label: "تعرفه‌ها", href: "#pricing" },
    { label: "بلاگ", href: "#blog" },
    { label: "تماس با ما", href: "#contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-xl shadow-md border-b border-[#94B49F]/20"
          : "bg-white/90 backdrop-blur-md border-b border-[#CEE5D0]"
      }`}
    >
      <div className="container mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* LOGO - فقط تصویر با سایز بهینه */}
          <a href="/" className="flex items-center group">
            <div className="relative">
              <img
                src={logo}
                alt="GeekTest"
                className="h-12 md:h-14 lg:h-32 w-auto transition-transform duration-300 group-hover:scale-105 drop-shadow-sm"
                loading="eager"
              />
              {/* Glow subtle */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[#94B49F]/20 to-[#ECB390]/20 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity -z-10" />
            </div>
          </a>

          {/* NAV - DESKTOP */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative text-[15.5px] font-medium text-gray-700 hover:text-[#94B49F] transition-colors duration-200 py-1 group"
              >
                {item.label}
                <span className="absolute -bottom-1 right-0 w-0 h-[2.5px] bg-[#94B49F] group-hover:w-full transition-all duration-300 rounded" />
              </a>
            ))}
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={toggleMenu}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-2xl hover:bg-[#CEE5D0] transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X size={28} className="text-gray-700" />
            ) : (
              <Menu size={28} className="text-gray-700" />
            )}
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          ref={menuRef}
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white border-t border-[#CEE5D0] py-6 px-4 rounded-b-3xl shadow-lg">
            <nav className="flex flex-col gap-1">
              {navItems.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="px-5 py-4 text-lg font-medium text-gray-700 hover:bg-[#FCF8E8] hover:text-[#94B49F] rounded-2xl transition-all"
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
