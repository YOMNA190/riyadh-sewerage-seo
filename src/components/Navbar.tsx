import { useState, useEffect } from "react";
import { Wrench, Menu, X } from "lucide-react";

const navLinks = [
  { label: "الرئيسية", href: "#hero" },
  { label: "خدماتنا", href: "#services" },
  { label: "لماذا نحن", href: "#whyus" },
  { label: "لوحة التحكم", href: "#dashboard" },
  { label: "اتصل بنا", href: "#footer" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className="fixed top-12 left-0 right-0 h-16 flex items-center justify-between px-4 sm:px-6 z-40 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(34,38,43,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border-color)" : "1px solid transparent",
      }}
    >
      {/* Logo */}
      <a
        href="#hero"
        onClick={(e) => {
          e.preventDefault();
          handleNav("#hero");
        }}
        className="flex items-center gap-2 font-cairo font-semibold text-lg"
        style={{ color: "var(--accent)" }}
      >
        <Wrench size={22} />
        <span className="hidden sm:inline">تسليك مجاري الرياض</span>
        <span className="sm:hidden">تسليك مجاري</span>
      </a>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              handleNav(link.href);
            }}
            className="text-sm font-ibm font-medium transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--text-secondary)" }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="tel:+966535341960"
          className="btn-accent text-sm"
        >
          احصل على عرض
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ color: "var(--text-primary)" }}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 top-28 z-50 flex flex-col items-center gap-6 pt-8 md:hidden"
          style={{ background: "rgba(26,29,33,0.98)", backdropFilter: "blur(20px)" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(link.href);
              }}
              className="font-cairo text-xl font-semibold transition-colors hover:text-[var(--accent)]"
              style={{ color: "var(--text-primary)" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+966535341960"
            className="btn-accent mt-4"
            onClick={() => setMenuOpen(false)}
          >
            احصل على عرض
          </a>
        </div>
      )}
    </nav>
  );
}
