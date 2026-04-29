import { Phone, MessageCircle } from "lucide-react";

export default function StickyFABs() {
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-3">
      {/* Phone Button */}
      <a
        href="tel:+966554027266"
        className="pulse-btn flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-transform hover:scale-110"
        style={{
          background: "var(--phone)",
          boxShadow: "0 4px 16px rgba(34,197,94,0.4)",
          color: "#fff",
        }}
        aria-label="اتصل الآن"
      >
        <Phone size={24} />
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/966554027266"
        target="_blank"
        rel="noopener noreferrer"
        className="pulse-btn flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-transform hover:scale-110"
        style={{
          background: "var(--whatsapp)",
          boxShadow: "0 4px 16px rgba(37,211,102,0.4)",
          color: "#fff",
        }}
        aria-label="تواصل عبر واتساب"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
