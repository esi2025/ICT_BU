import { useState } from "react";
import { 
  BarChart3, 
  Download, 
  FileSpreadsheet, 
  FileText,
  Calendar,
  Filter,
  ArrowRight
} from "lucide-react";
import { motion } from "motion/react";

export default function Reports() {
  const [reportType, setReportType] = useState("assets");

  const reportOptions = [
    { id: "assets", name: "گزارش جامع اموال", icon: BarChart3, description: "لیست کامل سیستم‌ها و چاپگرها به تفکیک واحد" },
    { id: "repairs", name: "گزارش تعمیرات", icon: FileText, description: "آمار تعمیرات انجام شده و هزینه‌های مربوطه" },
    { id: "inventory", name: "گزارش انبارداری", icon: Download, description: "وضعیت موجودی قطعات و مواد مصرفی" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">گزارش‌گیری و خروجی</h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {reportOptions.map((opt) => (
          <motion.button
            key={opt.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setReportType(opt.id)}
            className={cn(
              "flex flex-col items-start rounded-[32px] p-8 text-right transition-all shadow-sm",
              reportType === opt.id 
                ? "bg-indigo-600 text-white shadow-xl shadow-indigo-500/30" 
                : "bg-white text-slate-900 hover:bg-slate-50 dark:bg-slate-900 dark:text-white"
            )}
          >
            <div className={cn(
              "mb-6 rounded-2xl p-4",
              reportType === opt.id ? "bg-white/20" : "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400"
            )}>
              <opt.icon size={28} />
            </div>
            <h3 className="text-xl font-bold">{opt.name}</h3>
            <p className={cn(
              "mt-2 text-sm",
              reportType === opt.id ? "text-indigo-100" : "text-slate-500 dark:text-slate-400"
            )}>
              {opt.description}
            </p>
          </motion.button>
        ))}
      </div>

      <div className="rounded-[32px] bg-white p-8 shadow-sm dark:bg-slate-900">
        <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-xl font-bold">تنظیمات گزارش</h3>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2 text-sm font-bold text-white hover:bg-emerald-700">
              <FileSpreadsheet size={18} />
              <span>خروجی Excel</span>
            </button>
            <button className="flex items-center gap-2 rounded-xl bg-rose-600 px-6 py-2 text-sm font-bold text-white hover:bg-rose-700">
              <FileText size={18} />
              <span>خروجی PDF</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-500">از تاریخ</label>
            <div className="relative">
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="text" placeholder="1402/01/01" className="w-full rounded-xl border-slate-200 bg-slate-50 pr-10 dark:border-slate-700 dark:bg-slate-800" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-500">تا تاریخ</label>
            <div className="relative">
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="text" placeholder="1402/12/29" className="w-full rounded-xl border-slate-200 bg-slate-50 pr-10 dark:border-slate-700 dark:bg-slate-800" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-500">واحد سازمانی</label>
            <select className="w-full rounded-xl border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
              <option>همه واحدها</option>
              <option>فناوری اطلاعات</option>
              <option>مالی</option>
              <option>اداری</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-50 py-2 font-bold text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400">
              <Filter size={18} />
              <span>اعمال فیلتر</span>
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center py-20 text-slate-400">
          <div className="mb-6 rounded-full bg-slate-50 p-8 dark:bg-slate-800">
            <BarChart3 size={64} strokeWidth={1} className="opacity-20" />
          </div>
          <p className="text-lg font-medium">پیش‌نمایش گزارش در این قسمت نمایش داده می‌شود</p>
          <button className="mt-4 flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <span>تولید گزارش</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
