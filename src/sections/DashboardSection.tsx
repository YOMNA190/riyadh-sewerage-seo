import React, { useEffect, useRef, useState, useMemo } from "react";
import type { ReactNode } from "react";
import {
  Activity,
  Clock,
  CheckCircle,
  Star,
  TrendingUp,
  TrendingDown,
  Phone,
  MessageSquare,
  Globe,
  UserCheck,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { trpc } from "@/providers/trpc";

gsap.registerPlugin(ScrollTrigger);

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 800;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(value * eased));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="font-mono-stats text-2xl sm:text-3xl font-bold" style={{ color: "var(--text-primary)" }}>
      {display.toLocaleString("ar-SA")}{suffix}
    </span>
  );
}

const statusColors: Record<string, string> = {
  مكتملة: "#C8F420",
  "قيد التنفيذ": "#3B82F6",
  جديدة: "#6B7280",
};

export default function DashboardSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const chartsRef = useRef<HTMLDivElement>(null);

  // tRPC queries
  const summaryQuery = trpc.performance.summary.useQuery(undefined, {
    refetchInterval: 5000,
  });
  const districtQuery = trpc.performance.byDistrict.useQuery();
  const weeklyQuery = trpc.performance.weekly.useQuery();
  const hourlyQuery = trpc.performance.hourlyResponse.useQuery();

  const summary = summaryQuery.data;

  // Pie chart data from summary
  const pieData = useMemo(() => {
    if (!summary) return [
      { name: "مكتملة", value: 65 },
      { name: "قيد التنفيذ", value: 25 },
      { name: "جديدة", value: 10 },
    ];
    return [
      { name: "مكتملة", value: summary.completionRate },
      { name: "قيد التنفيذ", value: Math.round(100 - summary.completionRate) * 0.6 },
      { name: "جديدة", value: Math.round(100 - summary.completionRate) * 0.4 },
    ];
  }, [summary]);

  // District bar data
  const districtData = useMemo(() => {
    if (!districtQuery.data?.length) {
      return [
        { name: "الياسمين", value: 42 },
        { name: "الملقا", value: 38 },
        { name: "النرجس", value: 31 },
        { name: "الصحافة", value: 27 },
        { name: "حي الشفاء", value: 22 },
      ];
    }
    return districtQuery.data.slice(0, 5).map((d: { district: string; totalRequests: number }) => ({
      name: d.district,
      value: d.totalRequests,
    }));
  }, [districtQuery.data]);

  // Weekly data
  const weeklyData = useMemo(() => {
    if (!weeklyQuery.data?.length) {
      return [
        { day: "السبت", requests: 12, response: 28 },
        { day: "الأحد", requests: 18, response: 32 },
        { day: "الإثنين", requests: 15, response: 25 },
        { day: "الثلاثاء", requests: 22, response: 22 },
        { day: "الأربعاء", requests: 19, response: 27 },
        { day: "الخميس", requests: 28, response: 35 },
        { day: "الجمعة", requests: 24, response: 30 },
      ];
    }
    const dayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    return weeklyQuery.data.map((w: { date: string; totalRequests: number; avgResponse: number }) => ({
      day: dayNames[new Date(w.date).getDay()] || w.date,
      requests: w.totalRequests,
      response: Math.round(w.avgResponse),
    }));
  }, [weeklyQuery.data]);

  // Hourly data
  const hourlyData = useMemo(() => {
    if (!hourlyQuery.data?.length) {
      return Array.from({ length: 12 }, (_, i) => ({
        hour: `${i * 2}:00`,
        response: 20 + Math.sin((i * 2 - 6) * Math.PI / 12) * 15 + Math.random() * 5,
      }));
    }
    return hourlyQuery.data.filter((_, i) => i % 2 === 0).map((h) => ({
      hour: `${h.hour}:00`,
      response: h.responseTime,
    }));
  }, [hourlyQuery.data]);

  // Recent calls
  const callsQuery = trpc.call.list.useQuery({ limit: 5 });
  const recentCalls = callsQuery.data?.slice(0, 5) || [];

  const sourceIcons: Record<string, ReactNode> = {
    phone: <Phone size={12} />,
    whatsapp: <MessageSquare size={12} />,
    website: <Globe size={12} />,
    referral: <UserCheck size={12} />,
  };

  const sourceLabels: Record<string, string> = {
    phone: "هاتف",
    whatsapp: "واتساب",
    website: "موقع",
    referral: "إحالة",
  };

  const statusLabels: Record<string, string> = {
    new: "جديد",
    in_progress: "قيد التنفيذ",
    completed: "مكتمل",
    cancelled: "ملغي",
  };

  const statusBadgeStyles: Record<string, React.CSSProperties> = {
    new: { background: "rgba(107,114,128,0.15)", color: "#9CA3AF" },
    in_progress: { background: "rgba(59,130,246,0.15)", color: "#3B82F6" },
    completed: { background: "rgba(200,244,32,0.15)", color: "#C8F420" },
    cancelled: { background: "rgba(239,68,68,0.15)", color: "#EF4444" },
  };

  useEffect(() => {
    if (!chartsRef.current) return;
    gsap.fromTo(
      chartsRef.current.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: chartsRef.current,
          start: "top 85%",
          once: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const stats = [
    {
      icon: <Activity size={22} />,
      label: "طلبات اليوم",
      value: summary?.todayRequests ?? 0,
      change: "+12%",
      trend: "up" as const,
    },
    {
      icon: <Clock size={22} />,
      label: "متوسط الاستجابة",
      value: summary?.avgResponseMin ?? 30,
      suffix: " دقيقة",
      change: "-8%",
      trend: "down" as const,
    },
    {
      icon: <CheckCircle size={22} />,
      label: "الطلبات المكتملة",
      value: summary?.completionRate ?? 85,
      suffix: "%",
      change: "+5%",
      trend: "up" as const,
    },
    {
      icon: <Star size={22} />,
      label: "تقييم العملاء",
      value: 4.9,
      suffix: "/5",
      change: "+2%",
      trend: "up" as const,
    },
  ];

  return (
    <section
      id="dashboard"
      ref={sectionRef}
      className="section-padding"
      style={{ background: "var(--bg-dark)" }}
    >
      <div className="container-main">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="relative flex h-3 w-3">
              <span
                className="absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ background: "var(--success)", animation: "pulse-dot 1.5s ease-in-out infinite" }}
              />
              <span className="relative inline-flex rounded-full h-3 w-3" style={{ background: "var(--success)" }} />
            </span>
            <span className="text-sm font-ibm font-medium" style={{ color: "var(--success)" }}>
              مباشر
            </span>
          </div>
          <h2
            className="font-cairo font-bold text-3xl sm:text-4xl mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            لوحة تحكم <span className="text-gradient">الخدمات</span>
          </h2>
          <p
            className="font-ibm text-base max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            بيانات فورية وإحصائيات مباشرة لأداء خدماتنا في الرياض
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="card-glass p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className="p-2 rounded-lg"
                  style={{
                    background: "rgba(200,244,32,0.1)",
                    color: "var(--accent)",
                  }}
                >
                  {stat.icon}
                </div>
                <div
                  className="flex items-center gap-1 text-xs font-ibm px-2 py-0.5 rounded-full"
                  style={{
                    background: stat.trend === "up" ? "rgba(34,197,94,0.1)" : "rgba(200,244,32,0.1)",
                    color: stat.trend === "up" ? "var(--success)" : "var(--accent)",
                  }}
                >
                  {stat.trend === "up" ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {stat.change}
                </div>
              </div>
              <AnimatedNumber value={stat.value} suffix={stat.suffix || ""} />
              <p className="font-ibm text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div ref={chartsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Line Chart - Response Rate */}
          <div className="card-glass p-5">
            <h3 className="font-cairo font-semibold text-base mb-4" style={{ color: "var(--text-primary)" }}>
              معدل الاستجابة (دقيقة)
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="hour" tick={{ fill: "#9CA3AF", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#9CA3AF", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "8px",
                    color: "var(--text-primary)",
                    fontFamily: "'IBM Plex Sans Arabic', sans-serif",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="response"
                  stroke="#C8F420"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 6, fill: "#C8F420", stroke: "var(--bg-dark)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart - Requests by District */}
          <div className="card-glass p-5">
            <h3 className="font-cairo font-semibold text-base mb-4" style={{ color: "var(--text-primary)" }}>
              الطلبات حسب المنطقة
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={districtData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: "#9CA3AF", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#9CA3AF", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "8px",
                    color: "var(--text-primary)",
                    fontFamily: "'IBM Plex Sans Arabic', sans-serif",
                  }}
                />
                <Bar dataKey="value" fill="#C8F420" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart - Request Status */}
          <div className="card-glass p-5">
            <h3 className="font-cairo font-semibold text-base mb-4" style={{ color: "var(--text-primary)" }}>
              حالة الطلبات
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                  strokeWidth={2}
                  stroke="var(--bg-panel)"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={statusColors[entry.name] || "#6B7280"} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "8px",
                    color: "var(--text-primary)",
                    fontFamily: "'IBM Plex Sans Arabic', sans-serif",
                  }}
                />
                <Legend
                  formatter={(value: string) => (
                    <span style={{ color: "var(--text-secondary)", fontFamily: "'IBM Plex Sans Arabic'" }}>
                      {value}
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Area Chart - Weekly Requests */}
          <div className="card-glass p-5">
            <h3 className="font-cairo font-semibold text-base mb-4" style={{ color: "var(--text-primary)" }}>
              الطلبات الأسبوعية
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C8F420" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#C8F420" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" tick={{ fill: "#9CA3AF", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#9CA3AF", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "8px",
                    color: "var(--text-primary)",
                    fontFamily: "'IBM Plex Sans Arabic', sans-serif",
                  }}
                />
                <Area type="monotone" dataKey="requests" stroke="#C8F420" strokeWidth={2} fill="url(#areaGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Calls Table */}
        <div className="mt-8 card-glass p-5 overflow-x-auto">
          <h3 className="font-cairo font-semibold text-base mb-4" style={{ color: "var(--text-primary)" }}>
            آخر الطلبات الواردة
          </h3>
          <table className="w-full text-right">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                <th className="pb-3 pr-2 text-xs font-ibm font-medium" style={{ color: "var(--text-muted)" }}>الرقم</th>
                <th className="pb-3 text-xs font-ibm font-medium" style={{ color: "var(--text-muted)" }}>المنطقة</th>
                <th className="pb-3 text-xs font-ibm font-medium" style={{ color: "var(--text-muted)" }}>الخدمة</th>
                <th className="pb-3 text-xs font-ibm font-medium" style={{ color: "var(--text-muted)" }}>المصدر</th>
                <th className="pb-3 text-xs font-ibm font-medium" style={{ color: "var(--text-muted)" }}>الحالة</th>
                <th className="pb-3 text-xs font-ibm font-medium" style={{ color: "var(--text-muted)" }}>الوقت</th>
              </tr>
            </thead>
            <tbody>
              {recentCalls.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center font-ibm text-sm" style={{ color: "var(--text-muted)" }}>
                    جاري تحميل البيانات...
                  </td>
                </tr>
              ) : (
                recentCalls.map((call: { id: number; phone: string; district: string | null; serviceType: string | null; source: string; status: string; createdAt: Date | null }) => (
                  <tr
                    key={call.id}
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3 pr-2 font-mono-stats text-sm" style={{ color: "var(--text-primary)" }}>
                      {call.phone}
                    </td>
                    <td className="py-3 font-ibm text-sm" style={{ color: "var(--text-secondary)" }}>
                      {call.district || "—"}
                    </td>
                    <td className="py-3 font-ibm text-sm" style={{ color: "var(--text-secondary)" }}>
                      {call.serviceType || "—"}
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-1.5" style={{ color: "var(--text-muted)" }}>
                        {sourceIcons[call.source] || <Phone size={12} />}
                        <span className="font-ibm text-xs">{sourceLabels[call.source] || call.source}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <span
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-ibm"
                        style={statusBadgeStyles[call.status] || statusBadgeStyles.new}
                      >
                        {statusLabels[call.status] || call.status}
                      </span>
                    </td>
                    <td className="py-3 font-ibm text-xs" style={{ color: "var(--text-muted)" }}>
                      {call.createdAt ? new Date(call.createdAt).toLocaleDateString("ar-SA") : "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
