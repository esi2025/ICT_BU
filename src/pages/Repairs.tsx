import { useState, useEffect } from "react";
import { 
  Plus, 
  Search, 
  Wrench, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  MoreVertical
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Repairs() {
  const [repairs, setRepairs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for repairs
    setRepairs([
      { id: 1, device_name: "PC-101", device_type: "system", repair_date: "1402/11/05", status: "inprogress", notes: "تعویض منبع تغذیه" },
      { id: 2, device_name: "PR-201", device_type: "printer", repair_date: "1402/11/10", status: "pending", notes: "شارژ کارتریج" },
      { id: 3, device_name: "PC-105", device_type: "system", repair_date: "1402/10/20", status: "completed", notes: "ارتقای رم", completion_date: "1402/10/22" },
    ]);
    setLoading(false);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-white">مدیریت تعمیرات</h1>
        <button className="flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 font-bold text-indigo-600 shadow-xl transition-transform hover:scale-105 active:scale-95">
          <Plus size={20} />
          <span>ثبت درخواست تعمیر</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {repairs.map((repair) => (
          <motion.div
            key={repair.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="group relative overflow-hidden rounded-[32px] bg-white p-6 shadow-sm transition-all hover:shadow-md dark:bg-slate-900"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "rounded-2xl p-4",
                  repair.device_type === 'system' ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30" : "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30"
                )}>
                  <Wrench size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">{repair.device_name}</h3>
                  <p className="text-sm text-slate-500">{repair.device_type === 'system' ? 'سیستم کامپیوتری' : 'چاپگر'}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Clock size={16} />
                  <span>تاریخ ارسال: {repair.repair_date}</span>
                </div>
                
                <div className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold",
                  repair.status === 'completed' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                  repair.status === 'inprogress' ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                  "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                )}>
                  {repair.status === 'completed' ? <CheckCircle2 size={16} /> : 
                   repair.status === 'inprogress' ? <Clock size={16} /> : 
                   <AlertCircle size={16} />}
                  <span>{repair.status === 'completed' ? 'تکمیل شده' : 
                         repair.status === 'inprogress' ? 'در حال تعمیر' : 
                         'در انتظار'}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-slate-50 pt-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <FileText size={18} />
                <span className="text-sm font-medium">{repair.notes}</span>
              </div>
              
              <div className="flex gap-2">
                <button className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400">
                  مشاهده گزارش PDF
                </button>
                <button className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700">
                  به‌روزرسانی وضعیت
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
