import ParticleBackground from "@/components/ParticleBackground";
import { Phone, MessageCircle, Clock, MapPin } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28"
      style={{ background: "var(--bg-dark)" }}
    >
      <ParticleBackground />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 animate-fade-in-up"
          style={{
            background: "rgba(200,244,32,0.1)",
            border: "1px solid var(--border-accent)",
          }}
        >
          <Clock size={14} style={{ color: "var(--accent)" }} />
          <span className="text-sm font-ibm" style={{ color: "var(--accent)" }}>
            خدمة 24 ساعة — نصلك في 30 دقيقة
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-cairo font-bold text-4xl sm:text-5xl md:text-6xl leading-tight mb-6 animate-fade-in-up animate-delay-100"
          style={{ color: "var(--text-primary)" }}
        >
          انسداد المجاري{" "}
          <span className="text-gradient">معطل حياتك؟</span>
          <br />
          نصلك في 30 دقيقة
        </h1>

        {/* Subheadline */}
        <p
          className="font-ibm text-lg sm:text-xl mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animate-delay-200"
          style={{ color: "var(--text-secondary)" }}
        >
          أفضل شركة تسليك مجاري بالرياض — شفط بيارات — تنظيف خزانات. أحدث
          equipment وكادر محترف. حل فوري وضمان شامل.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in-up animate-delay-300">
          <a
            href="tel:+966554027266"
            className="btn-accent text-base px-8 py-4"
          >
            <Phone size={20} />
            اتصل الآن: 0554027266
          </a>
          <a
            href="https://wa.me/966554027266"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-full text-base font-cairo font-semibold transition-all hover:scale-105"
            style={{
              background: "rgba(37,211,102,0.15)",
              border: "1px solid rgba(37,211,102,0.4)",
              color: "#25D366",
            }}
          >
            <MessageCircle size={20} />
            واتساب
          </a>
        </div>

        {/* Stats Bar */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto animate-fade-in-up animate-delay-400"
        >
          {[
            { icon: <Clock size={18} />, label: "سرعة الاستجابة", value: "30 دقيقة" },
            { icon: <Phone size={18} />, label: "خدمة على مدار", value: "24 ساعة" },
            { icon: <MapPin size={18} />, label: "نغطي جميع", value: "أحياء الرياض" },
            { icon: <span className="text-lg">⭐</span>, label: "تقييم العملاء", value: "4.9/5" },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 p-4 rounded-xl"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid var(--border-color)",
              }}
            >
              <div style={{ color: "var(--accent)" }}>{stat.icon}</div>
              <span className="font-mono-stats text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                {stat.value}
              </span>
              <span className="text-xs font-ibm" style={{ color: "var(--text-muted)" }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 animate-bounce" style={{ color: "var(--text-muted)" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
