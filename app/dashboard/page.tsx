"use client";

import React, { useState, useEffect } from 'react';
import {
  Shield,
  Activity,
  Server,
  AlertTriangle,
  Target,
  Search,
  Bell,
  Settings,
  ChevronRight,
  Sun,
  Moon,
  LayoutDashboard,
  Globe,
  Database,
  Lock,
  Zap,
  Fingerprint,
  Cpu,
  Scan
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from 'recharts';
import Sidebar from '@/components/sidebar';
import AppHeader from '@/components/appHeader';
import { useThemeStore } from "@/store/useThemeStore";
import CompanyHeader from '@/components/companyHeader';
// --- DATA CONFIGURATION ---

const OVERALL_SCORE = 64.5;

const SCAN_METRICS = [
  { id: 'perimeter', label: 'Perimeter', value: 77, color: '#3b82f6', icon: Globe, date: '14.04.2026' },
  { id: 'outside_in', label: 'Outside-In', value: 74, color: '#ef4444', icon: Target, date: '13.04.2026' },
  { id: 'internal', label: 'Internal', value: 64, color: '#f59e0b', icon: Database, date: '16.04.2026' },
  { id: 'din27076', label: 'DIN27076', value: 43, color: '#10b981', icon: Shield, date: '14.04.2026' },
];

const THREATS = [
  { name: 'Code Injection', value: 22.73, color: '#f97316' },
  { name: 'XSS', value: 22.73, color: '#ef4444' },
  { name: 'SQL Injection', value: 22.73, color: '#0ea5e9' },
  { name: 'Malware', value: 4.55, color: '#8b5cf6' },
  { name: 'Ransomware', value: 4.55, color: '#3b82f6' },
  { name: 'DDoS', value: 9.10, color: '#10b981' },
  { name: 'Other', value: 13.65, color: '#64748b' },
];

const TARGETS = [
  { id: 1, host: 'Arnav Augurs', tags: ['Ransomware', 'Malware', 'DDoS', 'APT'], level: 'Medium', score: 64 },
  { id: 2, host: 'vertriebssoftware24.de', tags: ['SQLi', 'XSS', 'Code Injection'], level: 'Medium', score: 65 },
  { id: 3, host: 'vertriebssoftware24.de', tags: ['SQLi', 'XSS', 'Code Injection'], level: 'Medium', score: 74 },
  { id: 4, host: 'vertriebssoftware24.de', tags: ['SQLi', 'XSS'], level: 'Medium', score: 76 },
];

const SECTOR_DATA = [
  { subject: 'External', market: 38, company: 76 },
  { subject: 'DIN27076', market: 43, company: 43 },
  { subject: 'Internal', market: 64, company: 64 },
  { subject: 'Outside-In', market: 74, company: 74 },
];

const HISTORY_DATA = Array.from({ length: 50 }, (_, i) => ({
  time: i,
  score: 55 + Math.random() * 35,
}));

// --- SHARED UI COMPONENTS ---

const NavItem = ({ icon: Icon, label, active = false, collapsed = false }: any) => (
  <div className={`
    group flex items-center gap-4 px-4 py-3 cursor-pointer transition-all duration-300 relative
    ${active ? 'text-blue-500 bg-blue-500/5' : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'}
    ${collapsed ? 'justify-center' : ''}
  `}>
    {active && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]" />}
    <Icon size={20} className={active ? 'drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : ''} />
    {!collapsed && <span className="text-sm font-semibold tracking-wide">{label}</span>}
    {!collapsed && active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />}
  </div>
);

const GlassCard = ({ children, title, icon: Icon, className = "" }: any) => (
  <div className={`
    bg-white dark:bg-[#0d1117]/80 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl p-6 transition-all duration-500 
    hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/5 group ${className}
  `}>
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="p-2 bg-slate-100 dark:bg-white/5 rounded-xl text-blue-500 group-hover:scale-110 transition-transform">
            <Icon size={18} />
          </div>
        )}
        <h3 className="font-bold text-slate-800 dark:text-slate-100 tracking-tight uppercase text-xs tracking-[0.1em]">{title}</h3>
      </div>
      <button className="text-slate-400 hover:text-blue-500 transition-colors"><ChevronRight size={16} /></button>
    </div>
    {children}
  </div>
);

// --- MAIN APPLICATION ---

export default function App() {
    const { isDark, toggleTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = savedTheme ? savedTheme === 'dark' : prefersDark;
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark, mounted]);

  if (!mounted) return null;

  const chartTheme = {
    grid: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
    text: isDark ? '#94a3b8' : '#64748b',
    card: isDark ? '#0d1117' : '#ffffff',
    border: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#06090f] text-slate-900 dark:text-slate-200 transition-colors duration-500 overflow-hidden font-sans selection:bg-blue-500/30">
      
      {/* BACKGROUND EFFECTS */}
      <div className="fixed top-0 right-0 w-[50vw] h-[50vh] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[40vw] h-[40vh] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />

      {/* LEFT SIDEBAR */}
      <Sidebar/>

      {/* MAIN CONTENT DASHBOARD */}
      <main className="ml-64 flex-1 flex flex-col pl-5 overflow-y-auto relative">
        
        {/* HEADER BAR */}
       <CompanyHeader/>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-12 gap-6">
          
          {/* Risk Assessment Score */}
          <GlassCard className="col-span-12 lg:col-span-8 flex flex-col justify-between overflow-hidden relative" title="Central Risk Assessment" icon={Shield}>
            <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-blue-500/5 rounded-full blur-[60px] pointer-events-none" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full">
                <div className="relative flex flex-col items-center">
                    <div className="text-8xl font-black tracking-tighter text-slate-900 dark:text-white relative z-10">
                        {OVERALL_SCORE}<span className="text-2xl text-slate-400 font-bold">%</span>
                    </div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mt-2">Security Integrity</p>
                    
                    <div className="flex gap-2 mt-8">
                        {SCAN_METRICS.map(m => (
                            <div key={m.id} className="w-3 h-3 rounded-full shadow-lg" style={{ backgroundColor: m.color, boxShadow: `0 0 10px ${m.color}60` }} />
                        ))}
                    </div>
                </div>
                
                <div className="space-y-4">
                    {SCAN_METRICS.map(metric => (
                        <div key={metric.id} className="group cursor-default">
                            <div className="flex justify-between items-end mb-1.5">
                                <div className="flex items-center gap-2">
                                    <metric.icon size={14} style={{ color: metric.color }} />
                                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">{metric.label}</span>
                                </div>
                                <span className="text-sm font-black dark:text-white">{metric.value}%</span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-white/5 h-2 rounded-full overflow-hidden border border-slate-200 dark:border-white/5">
                                <div 
                                    className="h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_12px_rgba(59,130,246,0.3)]" 
                                    style={{ width: `${metric.value}%`, backgroundColor: metric.color }} 
                                />
                            </div>
                            <p className="text-[10px] text-slate-500 mt-1 font-medium">Last Audit: {metric.date}</p>
                        </div>
                    ))}
                </div>
            </div>
          </GlassCard>

          {/* System Pulse Chart */}
          <GlassCard className="col-span-12 lg:col-span-4" title="System Pulse" icon={Zap}>
            <div className="h-[250px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={HISTORY_DATA}>
                        <defs>
                            <linearGradient id="colorPulse" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} fill="url(#colorPulse)" />
                        <Tooltip content={() => null} cursor={{ stroke: '#3b82f6', strokeWidth: 1 }} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-3 bg-slate-100 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/5 shadow-inner">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Alerts</p>
                    <p className="text-xl font-black text-rose-500">24 Active</p>
                </div>
                <div className="p-3 bg-slate-100 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/5 shadow-inner">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Uptime</p>
                    <p className="text-xl font-black text-emerald-500">99.98%</p>
                </div>
            </div>
          </GlassCard>

          {/* Radar Sector Analysis */}
          <GlassCard className="col-span-12 lg:col-span-4 h-[450px]" title="Sector Balance" icon={Target}>
            <div className="h-full w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="75%" data={SECTOR_DATA}>
                        <PolarGrid stroke={chartTheme.grid} />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: chartTheme.text, fontSize: 10, fontWeight: 700 }} />
                        <Radar name="Company" dataKey="company" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
                        <Radar name="Market" dataKey="market" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
                        <Tooltip contentStyle={{ backgroundColor: chartTheme.card, border: `1px solid ${chartTheme.border}`, borderRadius: '12px' }} />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Threat Categorization Breakdown */}
          <GlassCard className="col-span-12 lg:col-span-4 h-[450px]" title="Threat Breakdown" icon={Activity}>
             <div className="h-[200px] w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={THREATS}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {THREATS.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: chartTheme.card, border: `1px solid ${chartTheme.border}`, borderRadius: '12px' }} />
                    </PieChart>
                </ResponsiveContainer>
             </div>
             <div className="space-y-2 mt-4 overflow-y-auto h-[130px] pr-2 custom-scrollbar">
                {THREATS.map(t => (
                    <div key={t.name} className="flex justify-between items-center text-[11px] font-bold">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: t.color }} />
                            <span className="text-slate-500 uppercase tracking-wider">{t.name}</span>
                        </div>
                        <span className="dark:text-white font-mono">{t.value}%</span>
                    </div>
                ))}
             </div>
          </GlassCard>

          {/* Asset Tracking List */}
          <GlassCard className="col-span-12 lg:col-span-4 h-[450px] flex flex-col" title="Asset Tracking" icon={Fingerprint}>
            <div className="space-y-3 mt-2 overflow-y-auto pr-2 flex-1 custom-scrollbar">
                {TARGETS.map(t => (
                    <div key={t.id} className="p-4 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-xl hover:border-blue-500/30 transition-all cursor-pointer group/item">
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="text-sm font-bold dark:text-white group-hover/item:text-blue-500 transition-colors truncate max-w-[150px]">{t.host}</h4>
                            <span className="text-[10px] font-mono bg-blue-500/10 text-blue-500 px-2 py-0.5 rounded-full border border-blue-500/20">{t.score}%</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {t.tags.slice(0, 3).map(tag => (
                                <span key={tag} className="text-[9px] font-bold text-slate-500 uppercase bg-white dark:bg-[#06090f] px-2 py-0.5 rounded border border-slate-200 dark:border-white/10 group-hover:border-blue-500/30 transition-colors">{tag}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
          </GlassCard>

        </div>

        <footer className="mt-12 text-center text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
            &copy; 2026 SecuMetrix • Secure. Proactive. Reliable. • Node ID: LX-098-F
        </footer>
      </main>

     
    </div>
  );
}