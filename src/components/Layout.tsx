import { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Monitor, 
  Printer, 
  Box, 
  Wrench, 
  BarChart3, 
  Users, 
  LogOut, 
  Menu, 
  X,
  Sun,
  Moon,
  ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { User } from "../types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LayoutProps {
  user: User;
  onLogout: () => void;
}

export default function Layout({ user, onLogout }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.setAttribute("data-theme", isDarkMode ? "light" : "dark");
  };

  const menuItems = [
    { name: "داشبورد", path: "/", icon: LayoutDashboard },
    { name: "سیستم‌ها", path: "/systems", icon: Monitor },
    { name: "چاپگرها", path: "/printers", icon: Printer },
    { name: "انبارداری", path: "/inventory", icon: Box },
    { name: "تعمیرات", path: "/repairs", icon: Wrench },
    { name: "گزارش‌ها", path: "/reports", icon: BarChart3 },
    { name: "کاربران", path: "/users", icon: Users, adminOnly: true },
  ];

  return (
    <div className={cn("flex h-screen overflow-hidden", isDarkMode && "dark")}>
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="relative flex flex-col border-l border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 transition-colors duration-300"
      >
        <div className="flex h-20 items-center justify-between px-6">
          {isSidebarOpen && (
            <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">مدیریت اموال IT</span>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {menuItems.map((item) => {
            if (item.adminOnly && user.role !== "admin") return null;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center rounded-xl px-4 py-3 transition-all duration-200",
                  isActive 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none" 
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                )}
              >
                <item.icon size={22} className={cn(isSidebarOpen && "ml-3")} />
                {isSidebarOpen && <span className="font-medium">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <div className="flex items-center gap-3 px-2 py-3">
            <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300">
              <Users size={20} />
            </div>
            {isSidebarOpen && (
              <div className="flex-1 overflow-hidden">
                <p className="truncate text-sm font-semibold">{user.username}</p>
                <p className="truncate text-xs text-slate-500">{user.role === 'admin' ? 'مدیر سیستم' : 'کاربر'}</p>
              </div>
            )}
          </div>
          
          <div className="mt-2 flex flex-col gap-1">
            <button 
              onClick={toggleTheme}
              className="flex w-full items-center rounded-lg px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {isDarkMode ? <Sun size={18} className="ml-3" /> : <Moon size={18} className="ml-3" />}
              {isSidebarOpen && <span>{isDarkMode ? "حالت روشن" : "حالت تاریک"}</span>}
            </button>
            <button 
              onClick={onLogout}
              className="flex w-full items-center rounded-lg px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
            >
              <LogOut size={18} className="ml-3" />
              {isSidebarOpen && <span>خروج</span>}
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="header-bg h-48 w-full absolute top-0 left-0 -z-10 rounded-b-[40px]" />
        <div className="mx-auto max-w-7xl p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
