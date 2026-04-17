
import { useThemeStore } from '@/store/useThemeStore';
import { Bell, Moon, Search, Sun } from 'lucide-react'
import React, { useEffect, useState } from 'react'

function AppHeader() {
     const isDark = useThemeStore((s) => s.isDark);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  return (
     <header className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-black tracking-tight dark:text-white flex items-center gap-3">
              Infrastructure Status <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
            </h2>
            <p className="text-slate-500 font-medium">Monitoring 4,204 nodes across 8 regions.</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Query system log..." 
                className="bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-white/10 rounded-xl py-2 pl-10 pr-4 w-64 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all shadow-sm"
              />
            </div>
            
            <button 
             onClick={toggleTheme}
              className="p-2.5 bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-white/10 rounded-xl text-slate-500 hover:text-blue-500 transition-colors shadow-sm"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button className="p-2.5 bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-white/10 rounded-xl text-slate-500 hover:text-blue-500 transition-colors relative shadow-sm">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-[#0d1117]" />
            </button>

            <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-white/5">
                <div className="text-right">
                    <p className="text-sm font-bold dark:text-white leading-none">NI-908912</p>
                    <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest mt-1">Admin Profile</p>
                </div>
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" className="w-10 h-10 rounded-xl bg-blue-100 border border-blue-500/20 shadow-md" alt="Avatar" />
            </div>
          </div>
        </header>
  )
}

export default AppHeader