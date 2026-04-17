"use client";

import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard, Map, Briefcase, PenTool, Users, UserCheck, 
  ShieldAlert, ClipboardCheck, Bot, Search, Bell, ChevronDown,
  Building2, Activity, AlertTriangle, Globe, BarChart3, TrendingUp,
  ChevronRight, Terminal, Shield, Target, Sun, Moon, Maximize2, Filter
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, Legend
} from 'recharts';

// --- PRODUCTION CONSTANTS ---

const MENU_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Map, label: "Cyber-Risk-Map" },
  { icon: Briefcase, label: "Portfolio Verwaltung" },
  { icon: PenTool, label: "Underwriting-Tool" },
  { icon: Users, label: "Beratermanagement" },
  { icon: UserCheck, label: "Kundenverwaltung" },
  { icon: ShieldAlert, label: "Sicherheitsanalysen" },
  { icon: ClipboardCheck, label: "Verpflichtungsmanagement" },
  { icon: Bot, label: "NikoAI" }
];

const TREND_DATA = [
  { month: 'Apr 25', score: 44.52 }, { month: 'May 25', score: 53.70 },
  { month: 'Jun 25', score: 55.78 }, { month: 'Jul 25', score: 32.24 },
  { month: 'Aug 25', score: 31.74 }, { month: 'Sep 25', score: 54.54 },
  { month: 'Oct 25', score: 64.91 }, { month: 'Nov 25', score: 66.07 },
  { month: 'Dec 25', score: 64.01 }, { month: 'Feb 26', score: 58.53 },
  { month: 'Mar 26', score: 85.39 },
];

const VULNERABILITIES = [
  { name: 'Code Injection', value: 33.33, color: '#10b981' },
  { name: 'SQL Injection', value: 33.33, color: '#3b82f6' },
  { name: 'XSS', value: 33.33, color: '#6366f1' },
];

const BENCHMARK_DATA = [
  { category: 'Perimeter', market: 67.61, company: 70.39 },
  { category: 'Outside In', market: 58.53, company: 61.95 },
];

const SECTOR_DATA = [
  { name: 'Chemie', value: 78.28 },
  { name: 'Forschung', value: 58.95 },
  { name: 'Health', value: 84.59 },
  { name: 'IT', value: 67.95 },
  { name: 'Kultur', value: 77.30 },
];

// --- UI COMPONENTS ---

const Card = ({ children, title, icon: Icon, className = "" }) => (
  <div className={`
    bg-white dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 
    rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 relative group overflow-hidden ${className}
  `}>
    {title && (
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          {Icon && <Icon className="text-blue-500" size={18} />}
          <h3 className="text-sm font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">{title}</h3>
        </div>
        <button className="text-slate-400 hover:text-blue-500 transition-colors opacity-0 group-hover:opacity-100">
          <Maximize2 size={14} />
        </button>
      </div>
    )}
    {children}
  </div>
);

const MetricBox = ({ label, value, type, icon: Icon }) => {
  const themes = {
    blue: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border-blue-100 dark:border-blue-500/20",
    green: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-500/20",
    red: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border-rose-100 dark:border-rose-500/20"
  };

  return (
    <div className={`p-6 rounded-2xl border ${themes[type]} flex justify-between items-center group transition-all hover:scale-[1.01]`}>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-1">{label}</p>
        <p className="text-3xl font-black tracking-tight">{value}</p>
      </div>
      <div className="p-3 bg-white dark:bg-slate-900 rounded-xl shadow-sm">
        <Icon size={24} />
      </div>
    </div>
  );
};

// --- MAIN APPLICATION ---

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('secumetrix-theme') || 'dark';
    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('secumetrix-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const chartTheme = useMemo(() => ({
    text: theme === 'dark' ? '#94a3b8' : '#64748b',
    grid: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
    tooltip: theme === 'dark' ? '#0f172a' : '#ffffff'
  }), [theme]);

  if (!mounted) return null;

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-colors duration-500 font-sans antialiased">
      
      {/* SIDEBAR */}
      <aside className="w-[280px] h-screen fixed top-0 left-0 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-900 z-50 flex flex-col">
        <div className="h-20 flex items-center px-8 border-b border-slate-200 dark:border-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40">
              <Shield className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter text-slate-900 dark:text-white leading-none">SecuMetrix</h1>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Sicher. Proaktiv.</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto scrollbar-hide">
          {MENU_ITEMS.map((item, idx) => (
            <div 
              key={idx}
              className={`
                group flex items-center justify-between px-4 py-3 cursor-pointer rounded-xl transition-all
                ${item.active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'}
              `}
            >
              <div className="flex items-center gap-3">
                <item.icon size={18} />
                <span className="text-sm font-semibold tracking-wide">{item.label}</span>
              </div>
              {!item.active && <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-900">
          <div className="bg-slate-100 dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">System Operational</span>
            </div>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">Letzter Scan: Heute, 12:44 Uhr</p>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="ml-[280px] flex-1 min-h-screen">
        
        {/* TOP BAR */}
        <header className="h-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-900 px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <span>Dashboard</span>
              <ChevronRight size={12} />
              <span className="text-blue-500">Portfolioanalyse</span>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="relative group hidden lg:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Query system stats..." 
                className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full py-2.5 pl-11 pr-4 w-64 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all"
              />
            </div>

            <button 
              onClick={toggleTheme}
              className="p-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 hover:text-blue-500 transition-all"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button className="p-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 hover:text-blue-500 transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-950" />
            </button>

            <div className="flex items-center gap-3 pl-5 border-l border-slate-200 dark:border-slate-800">
              <div className="text-right">
                <p className="text-sm font-bold dark:text-white leading-none">Admin Profile</p>
                <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest mt-1">Level 4 Access</p>
              </div>
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white" alt="Avatar" />
            </div>
          </div>
        </header>

        {/* DASHBOARD GRID */}
        <div className="p-8 space-y-6">
          
          {/* KPI ROW */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MetricBox label="Unternehmen" value="19" type="blue" icon={Building2} />
            <MetricBox label="Technischer Punktestand" value="69.61%" type="green" icon={Activity} />
            <MetricBox label="Kritische Feststellungen" value="667" type="red" icon={AlertTriangle} />
          </div>

          {/* MAIN CHARTS ROW */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Trendanalyse */}
            <Card className="lg:col-span-2" title="Trendanalyse" icon={TrendingUp}>
              <div className="h-[350px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartTheme.grid} />
                    <XAxis 
                      dataKey="month" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: chartTheme.text, fontWeight: 600 }} 
                      dy={10} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fill: chartTheme.text }} 
                      domain={[0, 100]} 
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: chartTheme.tooltip, border: 'none', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#3b82f6" 
                      strokeWidth={3} 
                      fill="url(#colorScore)" 
                      animationDuration={1500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Risikotyp Pie */}
            <Card title="Risikotyp Verteilung" icon={Target}>
              <div className="h-[280px] w-full mt-4 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={VULNERABILITIES}
                      cx="50%"
                      cy="50%"
                      innerRadius={75}
                      outerRadius={100}
                      paddingAngle={8}
                      dataKey="value"
                      stroke="none"
                      cornerRadius={8}
                    >
                      {VULNERABILITIES.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute flex flex-col items-center">
                  <p className="text-2xl font-black text-slate-800 dark:text-white">33%</p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Avg Split</p>
                </div>
              </div>
              <div className="mt-6 space-y-2">
                {VULNERABILITIES.map((v, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: v.color }} />
                      <span className="font-semibold text-slate-500">{v.name}</span>
                    </div>
                    <span className="font-bold dark:text-white">{v.value}%</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* LOWER GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            
            {/* Branchen Stats */}
            <Card className="lg:col-span-1" title="Top Branchen" icon={BarChart3}>
              <div className="space-y-4 mt-4">
                {SECTOR_DATA.map((item, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <span>{item.name}</span>
                      <span>{item.value}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full transition-all duration-1000" 
                        style={{ width: `${item.value}%` }} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Benchmark Multi-Bar */}
            <Card className="lg:col-span-2" title="Markt Benchmark Vergleich" icon={Activity}>
              <div className="h-[250px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={BENCHMARK_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartTheme.grid} />
                    <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: chartTheme.text, fontWeight: 700 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: chartTheme.text }} domain={[0, 100]} />
                    <Tooltip contentStyle={{ backgroundColor: chartTheme.tooltip, border: 'none', borderRadius: '12px' }} />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '11px', fontWeight: 'bold' }} />
                    <Bar dataKey="market" name="Marktdurchschnitt" fill="#64748b" radius={[4, 4, 0, 0]} barSize={40} />
                    <Bar dataKey="company" name="Unser Unternehmen" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Risk Summary List */}
            <Card className="lg:col-span-1" title="Top-Risiken Detail" icon={Shield}>
              <div className="space-y-3 mt-2 overflow-y-auto max-h-[260px] pr-2 scrollbar-thin">
                {[
                  { title: "SQL Injection", risk: "Hoch", color: "rose" },
                  { title: "XSS Attacks", risk: "Medium", color: "amber" },
                  { title: "Code Injection", risk: "Hoch", color: "rose" },
                  { title: "Credential Leak", risk: "Medium", color: "amber" }
                ].map((risk, i) => (
                  <div key={i} className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl group hover:border-blue-500/30 transition-all cursor-pointer">
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{risk.title}</p>
                      <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase ${risk.color === 'rose' ? 'bg-rose-500/10 text-rose-500' : 'bg-amber-500/10 text-amber-500'}`}>
                        {risk.risk}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 line-clamp-1 italic">Gefahr: Möglicher unbefugter Zugriff.</p>
                  </div>
                ))}
              </div>
            </Card>

          </div>
        </div>

        {/* FOOTER */}
        <footer className="py-8 px-8 border-t border-slate-200 dark:border-slate-900 flex justify-between items-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            2026 SecuMetrix • Intelligence Systems
          </p>
          <div className="flex gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-blue-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Compliance</a>
          </div>
        </footer>
      </main>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: rgba(100, 116, 139, 0.2); border-radius: 20px; }
      `}</style>
    </div>
  );
}