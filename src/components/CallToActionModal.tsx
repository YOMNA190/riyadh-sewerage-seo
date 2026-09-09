import { useEffect, useState } from "react";
import { Phone, X } from "lucide-react";

const PHONE_HREF = "tel:+966535341960";
const PHONE_LABEL = "+966 53 534 1960";

export default function CallToActionModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="call-cta-title"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl border p-7 text-center shadow-2xl"
        style={{ background: "var(--bg-panel)", borderColor: "var(--border-accent)" }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute left-4 top-4 rounded-full p-2 transition-colors hover:bg-white/10"
          style={{ color: "var(--text-secondary)" }}
          aria-label="إغلاق النافذة"
        >
          <X size={20} />
        </button>

        <div
          className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full"
          style={{ background: "var(--accent)", color: "var(--bg-dark)" }}
        >
          <Phone size={30} />
        </div>

        <p className="mb-2 font-ibm text-sm" style={{ color: "var(--accent)" }}>
          خدمة متاحة 24 ساعة
        </p>
        <h2 id="call-cta-title" className="mb-3 font-cairo text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          محتاج خدمة تسليك مجاري؟
        </h2>
        <p className="mb-6 font-ibm leading-8" style={{ color: "var(--text-secondary)" }}>
          اتصل الآن وسيصلك فريقنا في أسرع وقت داخل الرياض.
        </p>

        <a
          href={PHONE_HREF}
          className="btn-accent w-full justify-center text-lg"
          onClick={() => setOpen(false)}
        >
          <Phone size={21} />
          اتصل الآن: {PHONE_LABEL}
        </a>
        <button
          type="button"
          className="mt-4 font-ibm text-sm underline underline-offset-4"
          style={{ color: "var(--text-muted)" }}
          onClick={() => setOpen(false)}
        >
          متابعة تصفح الموقع
        </button>
      </div>
    </div>
  );
}
