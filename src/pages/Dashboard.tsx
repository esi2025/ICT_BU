import { useState, useEffect } from "react";
import { 
  Monitor, 
  Printer, 
  Box, 
  AlertTriangle, 
  ArrowLeft,
  TrendingUp,
  Activity
} from "lucide-react";
import { motion } from "motion/react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalSystems: 0,
    totalPrinters: 0,
    lowStock: 0,
    activeRepairs: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/stats", {
          headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
        });
        if (response.ok) {
          const data = await response.json();
          setStats(data);
        }
      } catch (err) {
        console.error("Failed to fetch stats", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const data = [
    { name: "سیستم‌ها", value: stats.totalSystems },
    { name: "چاپگرها", value: stats.totalPrinters },
  ];

  const COLORS = ["#6366f1", "#10b981"];

  const cards = [
    { title: "تعداد کل سیستم‌ها", value: stats.totalSystems, icon: Monitor, color: "text-blue-600", bg: "bg-blue-100", link: "/systems" },
    { title: "تعداد چاپگرها", value: stats.totalPrinters, icon: Printer, color: "text-emerald-600", bg: "bg-emerald-100", link: "/printers" },
    { title: "اقلام کم‌موجودی", value: stats.lowStock, icon: Box, color: "text-amber-600", bg: "bg-amber-100", link: "/inventory" },
    { title: "تعمیرات فعال", value: stats.activeRepairs, icon: AlertTriangle, color: "text-rose-600", bg: "bg-rose-100", link: "/repairs" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">داشبورد مدیریتی</h1>
        <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-md">
          <Activity size={16} />
          <span>وضعیت سیستم: عملیاتی</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative overflow-hidden rounded-[32px] bg-white p-6 shadow-sm transition-all hover:shadow-xl dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <div className={cn("rounded-2xl p-3", card.bg, card.color)}>
                <card.icon size={24} />
              </div>
              <TrendingUp size={20} className="text-slate-300" />
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{card.title}</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{card.value}</p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
              <span>مشاهده جزئیات</span>
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="col-span-1 rounded-[32px] bg-white p-8 shadow-sm dark:bg-slate-900 lg:col-span-2">
          <h3 className="mb-6 text-xl font-bold">توزیع تجهیزات</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={60} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-[32px] bg-white p-8 shadow-sm dark:bg-slate-900">
          <h3 className="mb-6 text-xl font-bold">وضعیت موجودی</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {data.map((item, idx) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                  <span className="text-slate-600 dark:text-slate-400">{item.name}</span>
                </div>
                <span className="font-bold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
