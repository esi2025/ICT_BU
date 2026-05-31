import { useState, useEffect } from "react";
import { 
  Plus, 
  Search, 
  Box, 
  AlertTriangle, 
  ArrowUpCircle, 
  ArrowDownCircle,
  MoreVertical,
  Trash2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { InventoryItem } from "../types";

export default function Inventory() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const response = await fetch("/api/inventory", {
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
      });
      if (response.ok) {
        const data = await response.json();
        setItems(data);
      }
    } catch (err) {
      console.error("Failed to fetch inventory", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = [
    { id: 'ram', name: 'رم (RAM)', icon: Box },
    { id: 'hdd', name: 'هارد دیسک', icon: Box },
    { id: 'vga', name: 'کارت گرافیک', icon: Box },
    { id: 'power', name: 'منبع تغذیه', icon: Box },
    { id: 'toner', name: 'تونر پرینتر', icon: Box },
    { id: 'paper', name: 'کاغذ', icon: Box },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-white">مدیریت انبار</h1>
        <button className="flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 font-bold text-indigo-600 shadow-xl transition-transform hover:scale-105 active:scale-95">
          <Plus size={20} />
          <span>افزودن قطعه جدید</span>
        </button>
      </div>

      {/* Search */}
      <div className="rounded-[32px] bg-white p-4 shadow-sm dark:bg-slate-900">
        <div className="relative">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="جستجو در نام قطعه یا دسته‌بندی..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-2xl border-none bg-slate-50 py-3 pr-12 pl-4 focus:ring-2 focus:ring-indigo-500/20 dark:bg-slate-800"
          />
        </div>
      </div>

      {/* Inventory Categories */}
      <div className="grid grid-cols-1 gap-8">
        {categories.map((cat) => {
          const catItems = filteredItems.filter(i => i.category === cat.id);
          if (catItems.length === 0 && searchTerm) return null;

          return (
            <div key={cat.id} className="space-y-4">
              <div className="flex items-center gap-2 px-2">
                <cat.icon size={20} className="text-indigo-500" />
                <h2 className="text-xl font-bold">{cat.name}</h2>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-500 dark:bg-slate-800">
                  {catItems.length} مورد
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {catItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    className="group relative rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-bold">{item.name}</h3>
                      <div className={cn(
                        "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold",
                        item.stock <= item.min_stock ? "bg-rose-100 text-rose-600 dark:bg-rose-900/30" : "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30"
                      )}>
                        {item.stock <= item.min_stock && <AlertTriangle size={12} />}
                        <span>موجودی: {item.stock}</span>
                      </div>
                    </div>

                    <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">{item.spec}</p>

                    <div className="flex items-center justify-between border-t border-slate-50 pt-4 dark:border-slate-800">
                      <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                        {item.price.toLocaleString()} تومان
                      </div>
                      <div className="flex gap-1">
                        <button className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30" title="افزایش موجودی">
                          <ArrowUpCircle size={20} />
                        </button>
                        <button className="rounded-lg p-2 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/30" title="خروج از انبار">
                          <ArrowDownCircle size={20} />
                        </button>
                        <button className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30" title="حذف">
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {catItems.length === 0 && !searchTerm && (
                  <div className="col-span-full rounded-3xl border-2 border-dashed border-slate-100 py-8 text-center text-slate-400 dark:border-slate-800">
                    <p>هیچ موردی در این دسته‌بندی ثبت نشده است</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {loading && (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
        </div>
      )}
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
