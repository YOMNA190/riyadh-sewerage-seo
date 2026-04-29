import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "كم تكلفة تسليك المجاري بالرياض؟",
    a: "تتراوح أسعار تسليك المجاري في الرياض بين 150-400 ريال حسب نوع الانسداد وموقعه. نقدم تقييماً مجانياً قبل البدء في العمل. اتصل بنا للحصول على سعر دقيق: 0554027266",
  },
  {
    q: "كم يستغرق وصول فريق تسليك المجاري؟",
    a: "نصل إليك في غضون 30 دقيقة في معظم أحياء الرياض. خدمتنا متاحة 24 ساعة طوال أيام الأسبوع بما فيها العطل الرسمية.",
  },
  {
    q: "هل تعملون في حالات الطوارئ الليلية؟",
    a: "نعم، نحن متاحون على مدار الساعة 24/7 بما فيها الليل والعطل الرسمية. لا تتردد في الاتصال علينا في أي وقت على 0554027266.",
  },
  {
    q: "ما هي أساليب تسليك المجاري التي تستخدمونها؟",
    a: "نستخدم أحدث أجهزة الكمبروسر الهوائي عالي الضغط لفك الانسدادات دون حفر أو تكسير، إضافةً إلى كاميرات الفحص الداخلية لتحديد موقع الانسداد بدقة، وشاحنات الشفط المتخصصة لعمليات شفط البيارات.",
  },
  {
    q: "هل تقدمون ضمان على خدمة تسليك المجاري؟",
    a: "نعم، نقدم ضمان شامل على جميع أعمالنا. إذا عادت المشكلة خلال فترة الضمان، نعود ونصلحها مجاناً بدون أي تكلفة إضافية.",
  },
  {
    q: "ما هي أحياء الرياض التي تغطونها؟",
    a: "نغطي جميع أحياء الرياض بما فيها: الياسمين، الصحافة، الملقا، النرجس، حي الشفاء، نمار، حي لبن، الروضة، العليا، المروج، وأكثر من 50 حياً آخر. اتصل بنا لتأكيد تغطية منطقتك.",
  },
  {
    q: "هل يمكن حجز الخدمة عبر واتساب؟",
    a: "نعم، يمكنك التواصل معنا عبر واتساب على الرقم 0554027266 أو الاتصال المباشر. فريقنا جاهز للرد فوراً وتحديد موعد الزيارة.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!itemRef.current) return;
    gsap.fromTo(
      itemRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.5, delay: index * 0.07, ease: "power2.out",
        scrollTrigger: { trigger: itemRef.current, start: "top 88%", once: true },
      }
    );
  }, [index]);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    if (open) {
      el.style.maxHeight = el.scrollHeight + "px";
      el.style.opacity = "1";
    } else {
      el.style.maxHeight = "0px";
      el.style.opacity = "0";
    }
  }, [open]);

  return (
    <div
      ref={itemRef}
      className="rounded-xl overflow-hidden transition-all duration-200"
      style={{
        background: open ? "var(--bg-card)" : "var(--bg-card)",
        border: open ? "1px solid var(--border-accent)" : "1px solid var(--border-color)",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-right transition-colors"
        style={{ color: "var(--text-primary)" }}
      >
        <span className="font-cairo font-semibold text-base leading-snug">
          {q}
        </span>
        <span
          className="flex-shrink-0 p-1.5 rounded-lg transition-all duration-300"
          style={{
            background: open ? "rgba(200,244,32,0.15)" : "rgba(255,255,255,0.05)",
            color: open ? "var(--accent)" : "var(--text-muted)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <ChevronDown size={16} />
        </span>
      </button>

      <div
        ref={bodyRef}
        style={{
          maxHeight: "0px",
          opacity: 0,
          overflow: "hidden",
          transition: "max-height 0.35s ease, opacity 0.3s ease",
        }}
      >
        <p
          className="font-ibm text-sm leading-relaxed px-5 pb-5"
          style={{ color: "var(--text-secondary)" }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const headerRef = useRef<HTMLDivElement>(null);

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
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section
      id="faq"
      className="section-padding"
      style={{ background: "var(--bg-dark)" }}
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
            الأسئلة الشائعة
          </span>
          <h2
            className="font-cairo font-bold text-3xl sm:text-4xl mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            كل ما تريد معرفته عن{" "}
            <span className="text-gradient">تسليك المجاري</span>
          </h2>
          <p
            className="font-ibm text-base max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            أجوبة واضحة لأكثر الأسئلة شيوعاً من عملائنا في الرياض
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="max-w-3xl mx-auto mt-8 p-5 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{
            background: "rgba(200,244,32,0.05)",
            border: "1px solid var(--border-accent)",
          }}
        >
          <p className="font-ibm text-sm text-center sm:text-right" style={{ color: "var(--text-secondary)" }}>
            سؤالك مش موجود هنا؟ اتصل بنا مباشرة ونجاوبك فوراً
          </p>
          <a
            href="tel:+966554027266"
            className="btn-accent text-sm px-6 py-3 whitespace-nowrap"
          >
            اتصل الآن
          </a>
        </div>
      </div>
    </section>
  );
}
