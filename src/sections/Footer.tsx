import { Wrench, Phone, MessageCircle, MapPin } from "lucide-react";

const serviceLinks = [
  "تسليك مجاري",
  "شفط بيارات",
  "تنظيف خزانات",
  "تسليك بالكمبروسر",
  "صيانة مجاري",
  "شفط مجاري",
];

const neighborhoods = [
  "الياسمين",
  "الصحافة",
  "الملقا",
  "النرجس",
  "حي الشفاء",
  "نمار",
  "حي لبن",
  "الروضة",
  "العليا",
  "المروج",
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="pt-16 pb-8 px-4 sm:px-6"
      style={{
        background: "var(--bg-panel)",
        borderTop: "1px solid var(--border-color)",
      }}
    >
      <div className="container-main">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4" style={{ color: "var(--accent)" }}>
              <Wrench size={24} />
              <span className="font-cairo font-semibold text-lg">تسليك مجاري الرياض</span>
            </div>
            <p className="font-ibm text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
              شركة متخصصة في تسليك المجاري وشفط البيارات وتنظيف الخزانات بالرياض.
              نخدم جميع أحياء الرياض على مدار الساعة بأحدث المعدات وضمان شامل على جميع الأعمال.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="tel:+966554027266"
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-ibm font-medium"
                style={{
                  background: "rgba(34,197,94,0.15)",
                  color: "var(--success)",
                  border: "1px solid rgba(34,197,94,0.3)",
                }}
              >
                <Phone size={14} />
                0554027266
              </a>
              <a
                href="https://wa.me/966554027266"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-ibm font-medium"
                style={{
                  background: "rgba(37,211,102,0.15)",
                  color: "#25D366",
                  border: "1px solid rgba(37,211,102,0.3)",
                }}
              >
                <MessageCircle size={14} />
                واتساب
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-cairo font-semibold text-base mb-4" style={{ color: "var(--text-primary)" }}>
              خدماتنا
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a
                    href="tel:+966554027266"
                    className="font-ibm text-sm transition-colors hover:text-[var(--accent)]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Neighborhoods */}
          <div>
            <h4 className="font-cairo font-semibold text-base mb-4" style={{ color: "var(--text-primary)" }}>
              مناطق الرياض
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {neighborhoods.map((n) => (
                <a
                  key={n}
                  href="#neighborhoods"
                  className="flex items-center gap-1.5 font-ibm text-sm transition-colors hover:text-[var(--accent)]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <MapPin size={12} style={{ color: "var(--text-muted)" }} />
                  {n}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px mb-8" style={{ background: "var(--border-color)" }} />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-ibm text-xs" style={{ color: "var(--text-muted)" }}>
            جميع الحقوق محفوظة 2025 — شركة تسليك مجاري بالرياض
          </p>
          <div className="flex items-center gap-4">
            <a
              href="tel:+966554027266"
              className="font-mono-stats text-sm"
              style={{ color: "var(--accent)" }}
            >
              0554027266
            </a>
            <a
              href="https://wa.me/966554027266"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full transition-transform hover:scale-110"
              style={{ background: "rgba(37,211,102,0.15)", color: "#25D366" }}
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
