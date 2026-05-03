import { useEffect, useRef } from "react";
import { Droplets, ShieldCheck, Wrench, Zap, Search } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: <Zap size={32} />,
    title: "تسليك مجاري بالكمبروسر",
    desc: "نستخدم أحدث أجهزة الضغط والكمبروسر لتسليك المجاري بسرعة فائقة دون حفر أو تكسير. حل نهائي لجميع أنواع الانسدادات.",
    image: "/images/service-1.jpg",
  },
  {
    icon: <Search size={32} />,
    title: "كشف تسربات المياه",
    desc: "أحدث الأجهزة الإلكترونية لكشف تسربات المياه بالرياض بدون تكسير. تقارير معتمدة وحلول فورية للمشاكل.",
    image: "/images/service-2.jpg",
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "تنظيف وتعقيم خزانات",
    desc: "تنظيف شامل وتعقيم خزانات المياه بأحدث التقنيات. نضمن مياه نظيفة وصحية لمنزلك.",
    image: "/images/service-3.jpg",
  },
  {
    icon: <Wrench size={32} />,
    title: "صيانة وتركيب مجاري",
    desc: "خدمات صيانة شاملة وتركيب خطوط مجاري جديدة. كفاءة عالية وضمان على جميع الأعمال.",
    image: "/images/team.jpg",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards.length) return;

    cards.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: i * 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-padding"
      style={{ background: "var(--bg-dark)" }}
    >
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-ibm font-medium mb-4"
            style={{
              background: "rgba(200,244,32,0.1)",
              color: "var(--accent)",
              border: "1px solid var(--border-accent)",
            }}
          >
            خدماتنا المميزة
          </span>
          <h2
            className="font-cairo font-bold text-3xl sm:text-4xl mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            حلول متكاملة لجميع <span className="text-gradient">مشاكل المجاري</span>
          </h2>
          <p
            className="font-ibm text-base max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            نقدم مجموعة شاملة من الخدمات المتخصصة في مجال تسليك المجاري والصرف الصحي
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="card-glass overflow-hidden group"
            >
              {/* Image */}
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, var(--bg-card) 0%, transparent 60%)",
                  }}
                />
                <div
                  className="absolute top-4 right-4 p-3 rounded-xl"
                  style={{
                    background: "rgba(200,244,32,0.15)",
                    color: "var(--accent)",
                    border: "1px solid var(--border-accent)",
                  }}
                >
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="font-cairo font-semibold text-xl mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {service.title}
                </h3>
                <p
                  className="font-ibm text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {service.desc}
                </p>
                <a
                  href="tel:+966554027266"
                  className="inline-flex items-center gap-2 mt-4 text-sm font-ibm font-medium transition-colors hover:opacity-80"
                  style={{ color: "var(--accent)" }}
                >
                  اطلب الخدمة الآن
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
