"use client";

import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard, Map, Briefcase, PenTool, Users, UserCheck, 
  ShieldAlert, ClipboardCheck, Bot, Search, Bell, ChevronDown,
  Building2, Activity, AlertTriangle, Globe, BarChart3, TrendingUp,
  ChevronRight, Terminal, Shield, Target, Sun, Moon, Maximize2, Filter,
  ExternalLink, Info, Download, Database
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, Legend
} from 'recharts';

// --- DATA FROM SCREENSHOTS (EXACT VALUES) ---

const TREND_DATA = [
  { name: 'Apr 2025', value: 44.52 }, { name: 'May 2025', value: 53.70 },
  { name: 'Jun 2025', value: 55.78 }, { name: 'Jul 2025', value: 32.24 },
  { name: 'Aug 2025', value: 31.74 }, { name: 'Sep 2025', value: 54.54 },
  { name: 'Oct 2025', value: 64.91 }, { name: 'Nov 2025', value: 66.07 },
  { name: 'Dec 2025', value: 64.01 }, { name: 'Feb 2026', value: 58.53 },
  { name: 'Mar 2026', value: 85.39 },
];

const RISK_PIE_DATA = [
  { name: 'Code Injection Attacks', value: 33.33, color: '#10b981' },
  { name: 'SQL Injection', value: 33.33, color: '#3b82f6' },
  { name: 'Cross-Site Scripting (XSS)', value: 33.34, color: '#6366f1' },
];

const INDUSTRY_DATA = [
  { name: 'Chemische Industrie', value: 78.28 },
  { name: 'Forschung & Wiss.', value: 58.95 },
  { name: 'Gesundheitswesen', value: 84.59 },
  { name: 'Informationstech.', value: 67.95 },
  { name: 'Kunst & Kultur', value: 77.30 },
];

const REGIONAL_DATA = [
  { name: 'Americas', value: 79.77 }, { name: 'Australia', value: 81.78 },
  { name: 'DACH', value: 82.24 }, { name: 'Germany', value: 58.95 },
  { name: 'India', value: 80.21 },
];

const SIZE_DATA = [
  { name: '0-24', value: 71.86 }, { name: '25-49', value: 45.43 },
  { name: '100-240', value: 67.10 }, { name: '250-499', value: 71.50 },
];

const BENCHMARK_DATA = [
  { category: 'Perimeter', market: 67.61, company: 70.39 },
  { category: 'Outside In', market: 58.53, company: 61.95 },
];

// --- SUB-COMPONENTS ---

const BentoCard = ({ children, title, icon: Icon, className = "", action }) => (
  <div className={`bg-white dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-blue-500/20 transition-all duration-500 relative group flex flex-col ${className}`}>
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        {Icon && <div className="p-2 bg-blue-50 dark:bg-blue-500/10 rounded-xl text-blue-600 dark:text-blue-400"><Icon size={18} /></div>}
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{title}</h3>
      </div>
      {action && <div className="z-10">{action}</div>}
    </div>
    <div className="flex-1">{children}</div>
  </div>
);

const NavItem = ({ icon: Icon, label, active = false }) => (
  <div className={`flex items-center justify-between px-4 py-3 cursor-pointer rounded-xl transition-all duration-300 group ${active ? 'bg-blue-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'}`}>
    <div className="flex items-center gap-3">
      <Icon size={18} className={active ? 'text-white' : 'group-hover:text-blue-500'} />
      <span className="text-sm font-semibold tracking-wide">{label}</span>
    </div>
    {active && <ChevronRight size={14} />}
  </div>
);

// --- MAIN DASHBOARD ---

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = typeof window !== 'undefined' ? localStorage.getItem('secumetrix-theme') : 'dark';
    setTheme(saved || 'dark');
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.classList.toggle('dark', theme === 'dark');
      localStorage.setItem('secumetrix-theme', theme);
    }
  }, [theme, mounted]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const chartColors = useMemo(() => ({
    text: theme === 'dark' ? '#94a3b8' : '#64748b',
    grid: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
    tooltipBg: theme === 'dark' ? '#0f172a' : '#ffffff',
  }), [theme]);

  if (!mounted) return null;

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-colors duration-500 font-sans antialiased">
      
      {/* SIDEBAR - PRESERVED GERMAN MENU NAMES */}
      <aside className="w-[280px] fixed top-0 bottom-0 left-0 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-900 z-50 flex flex-col">
        <div className="h-20 flex items-center px-8 border-b border-slate-200 dark:border-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40">
              <Shield className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter text-slate-900 dark:text-white leading-none">SecuMetrix</h1>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Cyber Intelligence</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 py-8 px-4 space-y-1 overflow-y-auto scrollbar-hide">
          <NavItem icon={LayoutDashboard} label="Dashboard" active />
          <NavItem icon={Map} label="Cyber-Risk-Map" />
          <NavItem icon={Briefcase} label="Portfolio Verwaltung" />
          <NavItem icon={PenTool} label="Underwriting-Tool" />
          <NavItem icon={Users} label="Beratermanagement" />
          <NavItem icon={UserCheck} label="Kundenverwaltung" />
          <NavItem icon={ShieldAlert} label="Sicherheitsanalysen" />
          <NavItem icon={ClipboardCheck} label="Verpflichtungsmanagement" />
          <NavItem icon={Bot} label="NikoAI" />
        </nav>

        <div className="p-6 border-t border-slate-200 dark:border-slate-900">
          <div className="bg-blue-600/5 dark:bg-blue-500/10 rounded-2xl p-4 border border-blue-500/20">
            <p className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">Status</p>
            <p className="text-xs font-semibold dark:text-white">Alle Systeme im grünen Bereich</p>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="ml-[280px] flex-1">
        
        {/* TOP BAR */}
        <header className="h-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-900 px-10 flex items-center justify-between sticky top-0 z-40">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <span>Dashboard</span>
              <ChevronRight size={12} />
              <span className="text-blue-500">Portfolioanalyse</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group hidden xl:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Globaler Scan..." 
                className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full py-2.5 pl-12 pr-6 w-72 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all shadow-inner"
              />
            </div>

            <button onClick={toggleTheme} className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-500 hover:text-blue-500 transition-all shadow-sm">
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-500 hover:text-blue-500 transition-all shadow-sm relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-950" />
            </button>

            <div className="flex items-center gap-3 pl-6 border-l border-slate-200 dark:border-slate-900">
              <div className="text-right">
                <p className="text-sm font-bold dark:text-white leading-none">NI-908912</p>
                <p className="text-[10px] text-blue-500 font-black uppercase tracking-widest mt-1">Admin Access</p>
              </div>
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" className="w-11 h-11 rounded-2xl border-2 border-blue-500/20 bg-white" alt="Avatar" />
            </div>
          </div>
        </header>

        {/* DASHBOARD GRID */}
        <div className="p-10 space-y-8 max-w-[1600px] mx-auto">
          
          {/* KPI ROW - EXACT SCREENSHOT VALUES */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-600 rounded-3xl p-8 flex justify-between items-center text-white shadow-xl shadow-blue-500/20">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Unternehmen</p>
                <p className="text-5xl font-black tracking-tighter">19</p>
              </div>
              <Building2 size={48} className="opacity-30" />
            </div>
            <div className="bg-emerald-600 rounded-3xl p-8 flex justify-between items-center text-white shadow-xl shadow-emerald-500/20">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Durchschn. Punktestand</p>
                <p className="text-5xl font-black tracking-tighter">69.61%</p>
              </div>
              <Activity size={48} className="opacity-30" />
            </div>
            <div className="bg-rose-600 rounded-3xl p-8 flex justify-between items-center text-white shadow-xl shadow-rose-500/20">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">Kritische Feststellungen</p>
                <p className="text-5xl font-black tracking-tighter">667</p>
              </div>
              <AlertTriangle size={48} className="opacity-30" />
            </div>
          </div>

          {/* MAIN DATA ROW */}
          <div className="grid grid-cols-12 gap-6">
            <BentoCard className="col-span-12 lg:col-span-8 h-[450px]" title="Trendanalyse" icon={TrendingUp}>
              <div className="h-full w-full">
                <ResponsiveContainer width="100%" height="90%">
                  <AreaChart data={TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: chartColors.text, fontSize: 10, fontWeight: 700 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: chartColors.text, fontSize: 10 }} domain={[0, 100]} />
                    <Tooltip contentStyle={{ backgroundColor: chartColors.tooltipBg, border: 'none', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                    <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorVal)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </BentoCard>

            <BentoCard className="col-span-12 lg:col-span-4 h-[450px]" title="Aufschlüsselung der Schwachstellen" icon={Filter}>
              <div className="h-[280px] w-full flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={RISK_PIE_DATA} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={8} dataKey="value" stroke="none" cornerRadius={12}>
                      {RISK_PIE_DATA.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute flex flex-col items-center">
                  <p className="text-3xl font-black dark:text-white">33.3%</p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Gleiche Verteilung</p>
                </div>
              </div>
              <div className="space-y-3 mt-4">
                {RISK_PIE_DATA.map(item => (
                  <div key={item.name} className="flex justify-between items-center text-xs font-bold">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-slate-500">{item.name}</span>
                    </div>
                    <span className="dark:text-white">{item.value}%</span>
                  </div>
                ))}
              </div>
            </BentoCard>
          </div>

          {/* INSIGHTS ROW (TEXT SECTIONS) */}
          <div className="grid grid-cols-12 gap-6">
            <BentoCard className="col-span-12 lg:col-span-6" title="Trendentwicklung" icon={Activity}>
              <div className="p-4 bg-blue-600/5 border border-blue-500/10 rounded-2xl h-full flex items-center">
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  Die technischen Sicherheitswerte schwankten erheblich, mit einem <span className="text-rose-500 font-bold">Tiefstwert von 31.74</span> und einem <span className="text-emerald-500 font-bold">Höchstwert von 85.39</span>. Die Werte zeigten zunächst Schwankungen, stiegen dann deutlich über den empfohlenen Schwellenwert von 70 %, bevor sie wieder sanken. Zuletzt zeigen die Werte einen Aufwärtstrend, wobei sie weiterhin schwanken. Der zuletzt aufgezeichnete Wert beträgt <span className="text-blue-500 font-bold underline underline-offset-4">85.39</span>, was über dem empfohlenen Schwellenwert liegt.
                </p>
              </div>
            </BentoCard>

            <BentoCard className="col-span-12 lg:col-span-6" title="Top-Risiken im Überblick" icon={Target}>
              <div className="space-y-4">
                {[
                  { title: "SQL Injection", desc: "Gefahr: Möglicher unbefugter Zugriff auf sensible Datenbankdaten.", color: "blue" },
                  { title: "Cross-Site Scripting (XSS)", desc: "Gefahr: Angreifer können bösartige Skripte im Browser ausführen.", color: "indigo" },
                  { title: "Code Injection Attacks", desc: "Gefahr: Ausführung von fremdem Code auf dem Server möglich.", color: "emerald" }
                ].map((risk, i) => (
                  <div key={i} className="flex gap-4 p-4 hover:bg-slate-50 dark:hover:bg-white/5 rounded-2xl transition-colors">
                    <div className="w-10 h-10 shrink-0 bg-rose-500/10 text-rose-500 rounded-xl flex items-center justify-center font-black text-xs">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold dark:text-white mb-1">{risk.title} (33,33%)</h4>
                      <p className="text-xs text-slate-500 italic font-medium">{risk.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </BentoCard>
          </div>

          {/* SECONDARY GRAPHS ROW */}
          <div className="grid grid-cols-12 gap-6">
            <BentoCard className="col-span-12 lg:col-span-4 h-[350px]" title="Branchen" icon={BarChart3}>
              <div className="h-full w-full">
                <ResponsiveContainer width="100%" height="90%">
                  <BarChart data={INDUSTRY_DATA} layout="vertical" margin={{ left: -10, right: 20 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: chartColors.text, fontWeight: 700 }} width={120} />
                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: chartColors.tooltipBg, border: 'none', borderRadius: '12px' }} />
                    <Bar dataKey="value" fill="#3b82f6" radius={[0, 6, 6, 0]} barSize={12} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </BentoCard>

            <BentoCard className="col-span-12 lg:col-span-4 h-[350px]" title="Regionaler Vergleich" icon={Globe}>
              <div className="h-full w-full">
                <ResponsiveContainer width="100%" height="90%">
                  <LineChart data={REGIONAL_DATA} margin={{ left: -20, right: 20, top: 10 }}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: chartColors.text, fontWeight: 700 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: chartColors.text }} />
                    <Tooltip contentStyle={{ backgroundColor: chartColors.tooltipBg, border: 'none', borderRadius: '12px' }} />
                    <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, fill: '#8b5cf6', stroke: '#fff', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </BentoCard>

            <BentoCard className="col-span-12 lg:col-span-4 h-[350px]" title="Unternehmensgröße" icon={Database}>
              <div className="h-full w-full">
                <ResponsiveContainer width="100%" height="90%">
                  <BarChart data={SIZE_DATA} margin={{ left: -20, right: 20, top: 10 }}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: chartColors.text, fontWeight: 700 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: chartColors.text }} />
                    <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </BentoCard>
          </div>

          {/* FINAL BENCHMARK SECTION */}
          <BentoCard className="col-span-12 h-[400px]" title="Benchmark Vergleich" icon={Terminal}>
             <div className="h-full w-full">
                <ResponsiveContainer width="100%" height="90%">
                  <BarChart data={BENCHMARK_DATA} margin={{ top: 10, right: 30, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
                    <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: chartColors.text, fontWeight: 800 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: chartColors.text }} />
                    <Tooltip cursor={{ fill: theme === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)' }} />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '30px', fontSize: '12px', fontWeight: 'bold' }} />
                    <Bar dataKey="market" name="Marktdurchschnitt" fill="#64748b" radius={[8, 8, 0, 0]} barSize={60} />
                    <Bar dataKey="company" name="Unser Unternehmen" fill="#10b981" radius={[8, 8, 0, 0]} barSize={60} />
                  </BarChart>
                </ResponsiveContainer>
             </div>
          </BentoCard>

        </div>

        {/* FOOTER */}
        <footer className="py-10 border-t border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950 text-center">
            <div className="flex flex-col items-center gap-4">
                <div className="flex gap-8 text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]">
                    <a href="#" className="hover:text-blue-500 transition-colors">Compliance</a>
                    <a href="#" className="hover:text-blue-500 transition-colors">Privacy</a>
                    <a href="#" className="hover:text-blue-500 transition-colors">System Logs</a>
                </div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest opacity-60">
                    2026 SecuMetrix • Sicher. Proaktiv. Zuverlässig. • VERTRIEBSSOFTWARE24 GMBH
                </p>
            </div>
        </footer>
      </main>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}