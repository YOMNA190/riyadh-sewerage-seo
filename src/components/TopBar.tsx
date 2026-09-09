import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";

export default function TopBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-12 flex items-center justify-between px-4 sm:px-6 z-50 border-b transition-all duration-300"
      style={{
        background: scrolled ? "rgba(34,38,43,0.9)" : "var(--bg-panel)",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderColor: "var(--border-color)",
      }}
    >
      {/* Right side (RTL: appears left in visual) - Status */}
      <div className="flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
        </span>
        <span className="text-sm font-ibm" style={{ color: "var(--accent)" }}>
          متاح الآن
        </span>
      </div>

      {/* Center - Phone */}
      <a
        href="tel:+966535341960"
        className="hidden sm:flex items-center gap-2 font-mono-stats text-lg"
        style={{ color: "var(--text-primary)" }}
      >
        <span className="text-xs font-ibm" style={{ color: "var(--text-muted)" }}>
          اتصل الآن
        </span>
        +966 53 534 1960
      </a>

      {/* Left side (RTL: appears right in visual) - WhatsApp */}
      <a
        href="https://wa.me/966535341960"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-ibm transition-all hover:scale-105"
        style={{ background: "var(--whatsapp)", color: "#fff" }}
      >
        <MessageCircle size={14} />
        واتساب
      </a>
    </div>
  );
}
