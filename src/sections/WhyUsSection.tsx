import { useEffect, useRef } from "react";
import { Cpu, Users, Clock, BadgeCheck, Shield, Truck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <Cpu size={28} />,
    title: "أحدث المعدات",
    desc: "نستخدم أجهزة الكمبروسر المتطورة وشاحنات الشفط الحديثة لضمان أفضل النتائج.",
  },
  {
    icon: <Users size={28} />,
    title: "كادر محترف",
    desc: "فريق متخصص ومدرب على أعلى مستوى مع خبرة تزيد عن 10 سنوات في مجال الصرف الصحي.",
  },
  {
    icon: <Clock size={28} />,
    title: "خدمة 24 ساعة",
    desc: "متاحون على مدار الساعة طوال أيام الأسبوع. نصلك في أي وقت تحتاجنا فيه.",
  },
  {
    icon: <BadgeCheck size={28} />,
    title: "أسعار منافسة",
    desc: "أفضل الأسعار في الرياض مع ضمان شامل على جميع الأعمال. لا رسوم خفية.",
  },
  {
    icon: <Shield size={28} />,
    title: "ضمان شامل",
    desc: "نقدم ضمان على جميع خدماتنا. إذا عاد المشكلة، نعود ونصلحها مجاناً.",
  },
  {
    icon: <Truck size={28} />,
    title: "سرعة الوصول",
    desc: "نصلك في غضون 30 دقيقة في معظم أحياء الرياض. وقت الاستجابة الأسرع.",
  },
];

export default function WhyUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;
    cards.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: i * 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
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
      id="whyus"
      ref={sectionRef}
      className="section-padding"
      style={{ background: "var(--bg-panel)" }}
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
            لماذا نحن
          </span>
          <h2
            className="font-cairo font-bold text-3xl sm:text-4xl mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            الأفضل في <span className="text-gradient">الرياض</span>
          </h2>
          <p
            className="font-ibm text-base max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            نتميز بخدمة احترافية وسرعة في الاستجابة مع ضمان على جميع الأعمال
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="card-glass p-6 flex flex-col items-start gap-4"
            >
              <div
                className="p-3 rounded-xl"
                style={{
                  background: "rgba(200,244,32,0.1)",
                  color: "var(--accent)",
                }}
              >
                {feature.icon}
              </div>
              <h3
                className="font-cairo font-semibold text-lg"
                style={{ color: "var(--text-primary)" }}
              >
                {feature.title}
              </h3>
              <p
                className="font-ibm text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Marquee */}
        <div className="mt-12 overflow-hidden relative">
          <div
            className="absolute right-0 top-0 bottom-0 w-16 z-10"
            style={{ background: "linear-gradient(to left, var(--bg-panel), transparent)" }}
          />
          <div
            className="absolute left-0 top-0 bottom-0 w-16 z-10"
            style={{ background: "linear-gradient(to right, var(--bg-panel), transparent)" }}
          />
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(2)].map((_, setIdx) => (
              <div key={setIdx} className="flex items-center gap-8 px-4">
                {[
                  "✓ ضمان شامل",
                  "✓ خدمة 24 ساعة",
                  "✓ نصلك في 30 دقيقة",
                  "✓ أحدث المعدات",
                  "✓ أسعار منافسة",
                  "✓ كادر محترف",
                  "✓ جميع أحياء الرياض",
                  "✓ خدمة طوارئ",
                ].map((text, i) => (
                  <span
                    key={`${setIdx}-${i}`}
                    className="font-ibm text-sm px-4 py-2 rounded-full"
                    style={{
                      color: "var(--accent)",
                      border: "1px solid var(--border-accent)",
                      background: "rgba(200,244,32,0.05)",
                    }}
                  >
                    {text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
