import { useState, useEffect } from "react";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Monitor, 
  Cpu, 
  HardDrive, 
  MemoryStick as Memory,
  User as UserIcon,
  Building,
  Calendar,
  ChevronRight,
  ChevronLeft
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { System } from "../types";

export default function Systems() {
  const [systems, setSystems] = useState<System[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchSystems();
  }, []);

  const fetchSystems = async () => {
    try {
      const response = await fetch("/api/systems", {
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
      });
      if (response.ok) {
        const data = await response.json();
        setSystems(data);
      }
    } catch (err) {
      console.error("Failed to fetch systems", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSystems = systems.filter(s => 
    s.asset_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.unit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-white">مدیریت سیستم‌ها</h1>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 font-bold text-indigo-600 shadow-xl transition-transform hover:scale-105 active:scale-95"
        >
          <Plus size={20} />
          <span>ثبت سیستم جدید</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 rounded-[32px] bg-white p-4 shadow-sm dark:bg-slate-900 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="جستجو در کد اموال، نام تحویل گیرنده یا واحد..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-2xl border-none bg-slate-50 py-3 pr-12 pl-4 focus:ring-2 focus:ring-indigo-500/20 dark:bg-slate-800"
          />
        </div>
        <button className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-6 py-3 font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800">
          <Filter size={20} />
          <span>فیلتر پیشرفته</span>
        </button>
      </div>

      {/* Systems Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence>
          {filteredSystems.map((system, idx) => (
            <motion.div
              key={system.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-[32px] bg-white p-6 shadow-sm transition-all hover:shadow-xl dark:bg-slate-900"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                    <Monitor size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white">{system.asset_code}</h3>
                    <p className="text-xs text-slate-500">کد IT: {system.it_code || "---"}</p>
                  </div>
                </div>
                <div className={cn(
                  "rounded-full px-3 py-1 text-xs font-bold",
                  system.status === 'Active' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                  system.status === 'Repair' ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" :
                  "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
                )}>
                  {system.status === 'Active' ? "فعال" : system.status === 'Repair' ? "در تعمیر" : "خراب"}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                  <Cpu size={18} className="text-slate-400" />
                  <span className="text-sm font-medium">{system.processor} - {system.processor_gen}</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                  <Building size={18} className="text-slate-400" />
                  <span className="text-sm font-medium">{system.motherboard_brand} - {system.motherboard_model}</span>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                    <UserIcon size={20} />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="truncate text-sm font-bold">{system.full_name}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{system.unit}</span>
                      <span>•</span>
                      <span>{system.delivery_date}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-xl bg-slate-100 py-2 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700">
                  مشاهده جزئیات
                </button>
                <button className="rounded-xl bg-slate-100 p-2 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700">
                  <MoreVertical size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {loading && (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
        </div>
      )}

      {!loading && filteredSystems.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <Monitor size={64} strokeWidth={1} className="mb-4 opacity-20" />
          <p className="text-lg font-medium">هیچ سیستمی یافت نشد</p>
        </div>
      )}
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
