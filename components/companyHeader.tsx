import React, { useState } from 'react';
import { 
  Bell, 
  Moon, 
  Search, 
  Sun, 
  Copy, 
  Check, 
  ChevronRight, 
  Shield,
  Zap,
  Sparkles,
  Crown,
  Gem,
  ExternalLink,
  Activity
} from 'lucide-react';
import { useThemeStore } from '@/store/useThemeStore';

/**
 * Modern App Header Component
 * Features a Bento-inspired layout for plan status and identity.
 */
export default function CompanyHeader() {
  const isDark = useThemeStore((s) => s.isDark);
   const toggleTheme = useThemeStore((s) => s.toggleTheme);

  const [copied, setCopied] = useState(false);
  const clientCode = "NI-908912";
  const activePlan = "Platinum";

  const planInfo = {
    name: "Platinum",
    renewalDate: "Oct 12",
    usage: {
      nodes: 4204,
      limit: 5000,
      percentage: 84
    }
  };

  const handleCopy = () => {
    const el = document.createElement('textarea');
    el.value = clientCode;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="w-full mb-10">
      <div className="flex items-center justify-between p-2 bg-white/40 dark:bg-[#0d1117]/40 backdrop-blur-2xl border border-slate-200 dark:border-white/5  transition-all duration-500">
        
        {/* SECTION 1: Identity & Brand */}
        <div className="flex items-center gap-2 pl-2">
          <div className="relative group cursor-pointer" onClick={handleCopy}>
            <div className="flex items-center gap-3 p-2 pr-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl transition-all hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-inner">
                <Shield size={20} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none mb-1">
                  System ID
                </span>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white font-mono">
                    {clientCode}
                  </h2>
                  <div className={`transition-all duration-300 ${copied ? 'text-emerald-500 scale-110' : 'text-slate-300 group-hover:text-blue-500'}`}>
                    {copied ? <Check size={14} strokeWidth={3} /> : <Copy size={12} />}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: The Modern Plan Widget (Bento Style) */}
        <div className="hidden xl:flex items-center gap-3 flex-1 px-6">
          <div className="flex items-center gap-1 p-1 bg-slate-100/50 dark:bg-black/20 border border-slate-200 dark:border-white/5 rounded-[20px] w-full max-w-2xl">
            
            {/* Plan Selector */}
            <div className="flex items-center bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[16px] p-1 shadow-sm">
              <TierButton label="Bronze" active={activePlan === "Bronze"} icon={<Zap size={14} />} color="amber" />
              <TierButton label="Silver" active={activePlan === "Silver"} icon={<Sparkles size={14} />} color="slate" />
              <TierButton label="Gold" active={activePlan === "Gold"} icon={<Crown size={14} />} color="yellow" />
              <TierButton label="Platinum" active={activePlan === "Platinum"} icon={<Gem size={14} />} color="indigo" />
            </div>

            {/* Live Metrics Widget */}
            <div className="flex-1 flex items-center justify-between px-4">
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-1">
                    <Activity size={12} className="text-blue-500 animate-pulse" />
                    <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Node Capacity</span>
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="text-sm font-black text-slate-800 dark:text-slate-100 leading-none">
                      {planInfo.usage.nodes.toLocaleString()}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 mb-0.5">/ {planInfo.usage.limit.toLocaleString()}</span>
                  </div>
                </div>

                <div className="relative w-32 h-2 bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_12px_rgba(59,130,246,0.5)] ${
                      planInfo.usage.percentage > 80 ? 'bg-gradient-to-r from-amber-400 to-orange-500' : 'bg-gradient-to-r from-blue-400 to-indigo-500'
                    }`} 
                    style={{ width: `${planInfo.usage.percentage}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-8 w-[1px] bg-slate-200 dark:bg-white/10" />
                <div className="flex flex-col items-end">
                  <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Next Cycle</span>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{planInfo.renewalDate}</span>
                </div>
                <button className="w-8 h-8 flex items-center justify-center rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-400 hover:text-blue-500 hover:border-blue-500/50 transition-all group">
                  <ExternalLink size={14} className="group-hover:scale-110 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: System Controls & Profile */}
        <div className="flex items-center gap-3 pr-2">
          {/* Global Search */}
          <div className="relative group hidden lg:block">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Command + K" 
              className="w-36 lg:w-48 pl-10 pr-4 py-2.5 bg-slate-100/50 dark:bg-black/20 border-transparent focus:bg-white dark:focus:bg-[#0d1117] border focus:border-blue-500/50 rounded-2xl text-xs font-medium transition-all outline-none"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100/50 dark:bg-black/20 p-1 rounded-2xl border border-slate-200 dark:border-white/5">
            <IconButton onClick={toggleTheme} icon={isDark ? <Sun size={18} /> : <Moon size={18} />} />
            <IconButton icon={<Bell size={18} />} badge />
          </div>

          <div className="h-8 w-[1px] bg-slate-200 dark:bg-white/10 mx-1" />

          <button className="flex items-center gap-3 p-1.5 hover:bg-white dark:hover:bg-white/5 border border-transparent hover:border-slate-200 dark:hover:border-white/10 rounded-2xl transition-all group shadow-sm hover:shadow-md">
            <div className="relative">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                className="w-9 h-9 rounded-xl bg-blue-50 object-cover border border-blue-500/10 transition-transform group-hover:scale-105" 
                alt="Avatar" 
              />
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-[3px] border-white dark:border-[#0d1117] rounded-full shadow-sm" />
            </div>
            <div className="hidden md:flex flex-col items-start text-left">
              <span className="text-sm font-black text-slate-900 dark:text-white leading-none">NI-908</span>
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-tighter mt-1">Super Admin</span>
            </div>
            <ChevronRight size={14} className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all" />
          </button>
        </div>
      </div>
    </header>
  );
}

/**
 * Modern Segmented Button for Tiers
 */
function TierButton({ label, active, icon, color }) {
  const configs = {
    amber: "from-orange-400 to-amber-600 shadow-amber-500/20",
    slate: "from-slate-400 to-slate-600 shadow-slate-500/20",
    yellow: "from-yellow-400 to-yellow-600 shadow-yellow-500/20",
    indigo: "from-blue-600 via-indigo-600 to-purple-600 shadow-indigo-500/30",
  };

  if (active) {
    return (
      <button className={`flex items-center gap-2 px-4 py-2 rounded-[12px] text-[10px] font-black uppercase tracking-widest text-white bg-gradient-to-br shadow-xl transition-all duration-300 scale-105 z-10 ${configs[color]}`}>
        {icon}
        {label}
      </button>
    );
  }

  return (
    <button className="flex items-center gap-2 px-3 py-2 rounded-[12px] text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-all">
      {label}
    </button>
  );
}

/**
 * Modern Action Button
 */
function IconButton({ icon, onClick, badge }) {
  return (
    <button 
      onClick={onClick}
      className="relative w-10 h-10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 hover:bg-white dark:hover:bg-white/10 rounded-xl transition-all active:scale-90"
    >
      {icon}
      {badge && (
        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-[#1a1f26]" />
      )}
    </button>
  );
}