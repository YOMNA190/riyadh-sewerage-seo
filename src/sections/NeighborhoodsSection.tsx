import { useEffect, useRef } from "react";
import { MapPin, Phone } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const neighborhoods = [
  "الياسمين", "الصحافة", "الملقا", "النرجس",
  "حي الشفاء", "نمار", "حي لبن", "الروضة",
  "العليا", "المروج", "حي السلامة", "حي الورود",
  "الرائد", "العارض", "الغدير", "الخليج",
  "البديعة", "حي اليرموك", "المونسية", "الحمراء",
  "الرمال", "حي النسيم", "بدر", "عرقة",
];

export default function NeighborhoodsSection() {
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const headerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: headerRef.current, start: "top 85%", once: true },
        }
      );
    }

    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1, scale: 1, duration: 0.4,
          delay: (i % 8) * 0.05,
          ease: "power2.out",
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
        }
      );
    });

    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.5, ease: "power2.out",
          scrollTrigger: { trigger: ctaRef.current, start: "top 90%", once: true },
        }
      );
    }

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section
      id="neighborhoods"
      className="section-padding"
      style={{ background: "var(--bg-panel)" }}
    >
      <div className="container-main">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-ibm font-medium mb-4"
            style={{
              background: "rgba(200,244,32,0.1)",
              color: "var(--accent)",
              border: "1px solid var(--border-accent)",
            }}
          >
            مناطق التغطية
          </span>
          <h2
            className="font-cairo font-bold text-3xl sm:text-4xl mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            نصل إليك في جميع أحياء{" "}
            <span className="text-gradient">الرياض</span>
          </h2>
          <p
            className="font-ibm text-base max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            نغطي أكثر من 50 حياً في الرياض — فريقنا على أهبة الاستعداد للوصول إليك في 30 دقيقة
          </p>
        </div>

        {/* Map hint bar */}
        <div
          className="flex items-center justify-center gap-3 mb-8 p-3 rounded-xl"
          style={{
            background: "rgba(200,244,32,0.04)",
            border: "1px solid var(--border-accent)",
          }}
        >
          <MapPin size={16} style={{ color: "var(--accent)" }} />
          <span className="font-ibm text-sm" style={{ color: "var(--text-secondary)" }}>
            خدمة تسليك مجاري بالرياض — متاحة في جميع الأحياء على مدار 24 ساعة
          </span>
        </div>

        {/* Neighborhoods Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {neighborhoods.map((name, i) => (
            <div
              key={i}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="group relative flex flex-col gap-2 p-4 rounded-xl cursor-default transition-all duration-300"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border-accent)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border-color)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}
            >
              <div className="flex items-center gap-2">
                <MapPin size={14} style={{ color: "var(--accent)", flexShrink: 0 }} />
                <h3
                  className="font-cairo font-semibold text-sm leading-tight"
                  style={{ color: "var(--text-primary)" }}
                >
                  {name}
                </h3>
              </div>
              <p
                className="font-ibm text-xs leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                تسليك مجاري {name}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p
          className="text-center font-ibm text-sm mt-6"
          style={{ color: "var(--text-muted)" }}
        >
          لا ترى حيك في القائمة؟ اتصل بنا — نصلك أينما كنت في الرياض
        </p>

        {/* CTA */}
        <div ref={ctaRef} className="text-center mt-8">
          <a
            href="tel:+966554027266"
            className="btn-accent text-base px-8 py-4 inline-flex items-center gap-2"
          >
            <Phone size={18} />
            اتصل الآن — نصل إليك أينما كنت
          </a>
        </div>
      </div>
    </section>
  );
}
