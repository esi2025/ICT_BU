import { useState, useEffect } from "react";
import { 
  Plus, 
  User as UserIcon, 
  Shield, 
  Trash2, 
  Edit2,
  CheckCircle2,
  XCircle
} from "lucide-react";
import { motion } from "motion/react";
import { User } from "../types";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, we'd fetch from /api/users
    // For now, let's mock it since I haven't added the route yet
    setUsers([
      { id: 1, username: "admin", role: "admin" },
      { id: 2, username: "editor", role: "editor" },
      { id: 3, username: "viewer", role: "viewer" },
    ]);
    setLoading(false);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-white">مدیریت کاربران</h1>
        <button className="flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 font-bold text-indigo-600 shadow-xl transition-transform hover:scale-105 active:scale-95">
          <Plus size={20} />
          <span>افزودن کاربر جدید</span>
        </button>
      </div>

      <div className="overflow-hidden rounded-[32px] bg-white shadow-sm dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/50">
                <th className="px-6 py-4 font-bold">نام کاربری</th>
                <th className="px-6 py-4 font-bold">نقش کاربری</th>
                <th className="px-6 py-4 font-bold">دسترسی‌ها</th>
                <th className="px-6 py-4 font-bold">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                        <UserIcon size={20} />
                      </div>
                      <span className="font-medium">{user.username}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "rounded-full px-3 py-1 text-xs font-bold",
                      user.role === 'admin' ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" :
                      user.role === 'editor' ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                      "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400"
                    )}>
                      {user.role === 'admin' ? 'مدیر سیستم' : user.role === 'editor' ? 'ویرایشگر' : 'مشاهده‌گر'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <div className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 size={14} />
                        <span>ثبت</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 size={14} />
                        <span>ویرایش</span>
                      </div>
                      {user.role === 'viewer' ? (
                        <div className="flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400">
                          <XCircle size={14} />
                          <span>حذف</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 size={14} />
                          <span>حذف</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="rounded-lg p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30">
                        <Edit2 size={18} />
                      </button>
                      <button 
                        disabled={user.username === 'admin'}
                        className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 disabled:opacity-30 dark:hover:bg-rose-950/30"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
