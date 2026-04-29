import { useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "أبو فهد",
    neighborhood: "الياسمين",
    rating: 5,
    text: "خدمة ممتازة وسريعة جداً، اتصلت الساعة 2 الليل وجاءوا خلال 25 دقيقة. تسليك المجاري تم بشكل احترافي ونظيف.",
    date: "منذ أسبوع",
    initial: "أ",
  },
  {
    name: "أم عبدالله",
    neighborhood: "الصحافة",
    rating: 5,
    text: "أفضل شركة تسليك مجاري تعاملت معها بالرياض. الأسعار معقولة والعمال محترمين ونظيفين في عملهم.",
    date: "منذ أسبوعين",
    initial: "أ",
  },
  {
    name: "محمد العتيبي",
    neighborhood: "الملقا",
    rating: 5,
    text: "تسليك البيارة كان مشكلة كبيرة عندنا، حلوها في أقل من ساعة. ضمان الشغل عطاني راحة بال كاملة.",
    date: "منذ شهر",
    initial: "م",
  },
  {
    name: "سالم الغامدي",
    neighborhood: "النرجس",
    rating: 4,
    text: "وصلوا بسرعة وحلوا مشكلة الخزان بشكل كامل. الأسعار واضحة ومناسبة بدون أي مفاجآت.",
    date: "منذ شهر",
    initial: "س",
  },
  {
    name: "خالد الشمري",
    neighborhood: "حي الشفاء",
    rating: 5,
    text: "خدمة طوارئ ممتازة. انسداد المجاري في الليل وجاءوا بسرعة ومعهم المعدات الكاملة. محترفون حقيقيون.",
    date: "منذ شهرين",
    initial: "خ",
  },
  {
    name: "عبدالرحمن القحطاني",
    neighborhood: "العليا",
    rating: 5,
    text: "أنصح الجميع بهم بشدة. محترفين في تنظيف الخزانات وتسليك المجاري بالكمبروسر. خدمة لا تُنسى.",
    date: "منذ شهرين",
    initial: "ع",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={14}
          fill={i <= rating ? "#C8F420" : "transparent"}
          style={{ color: i <= rating ? "#C8F420" : "var(--text-muted)" }}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: headerRef.current, start: "top 85%", once: true },
        }
      );
    }

    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          delay: i * 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 88%", once: true },
        }
      );
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section
      id="reviews"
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
            آراء العملاء
          </span>
          <h2
            className="font-cairo font-bold text-3xl sm:text-4xl mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            ماذا يقول عملاؤنا عن{" "}
            <span className="text-gradient">خدماتنا</span>
          </h2>
          <p
            className="font-ibm text-base max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            أكثر من 500 عميل راضٍ في الرياض — تقييمنا 4.9/5 على جوجل
          </p>

          {/* Aggregate stars */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={20} fill="#C8F420" style={{ color: "#C8F420" }} />
              ))}
            </div>
            <span
              className="font-mono-stats text-xl font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              4.9
            </span>
            <span className="font-ibm text-sm" style={{ color: "var(--text-muted)" }}>
              (127 تقييم)
            </span>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <div
              key={i}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="card-glass p-6 flex flex-col gap-4 relative overflow-hidden"
            >
              {/* Quote icon watermark */}
              <Quote
                size={56}
                className="absolute left-4 bottom-4 opacity-5"
                style={{ color: "var(--accent)" }}
              />

              {/* Top row */}
              <div className="flex items-start justify-between gap-3">
                {/* Avatar */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-cairo font-bold text-base flex-shrink-0"
                    style={{
                      background: "rgba(200,244,32,0.15)",
                      color: "var(--accent)",
                      border: "1px solid var(--border-accent)",
                    }}
                  >
                    {review.initial}
                  </div>
                  <div>
                    <p
                      className="font-cairo font-semibold text-sm leading-tight"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {review.name}
                    </p>
                    <p
                      className="font-ibm text-xs mt-0.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {review.neighborhood}
                    </p>
                  </div>
                </div>

                {/* Date */}
                <span
                  className="font-ibm text-xs flex-shrink-0 mt-1"
                  style={{ color: "var(--text-muted)" }}
                >
                  {review.date}
                </span>
              </div>

              {/* Stars */}
              <StarRating rating={review.rating} />

              {/* Review text */}
              <p
                className="font-ibm text-sm leading-relaxed relative z-10"
                style={{ color: "var(--text-secondary)" }}
              >
                {review.text}
              </p>

              {/* Verified badge */}
              <div
                className="inline-flex items-center gap-1.5 w-fit px-2.5 py-1 rounded-full text-xs font-ibm"
                style={{
                  background: "rgba(34,197,94,0.08)",
                  color: "var(--success)",
                  border: "1px solid rgba(34,197,94,0.2)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                عميل موثّق
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <a
            href="tel:+966554027266"
            className="btn-accent text-base px-8 py-4"
          >
            انضم لعملائنا الراضين — اتصل الآن
          </a>
        </div>
      </div>
    </section>
  );
}
