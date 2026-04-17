"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Database,
  Shield,
  Globe,
  Server,
  ShieldCheck,
  Newspaper,
  Network,
  Scan,
  Usb,
  HelpCircle,
  Download,
  Mail,
  Building2,
  ClipboardCheck,
  Bot,
  ChevronDown,
} from "lucide-react";
import { useRouter } from "next/navigation";

function NavItem({ icon: Icon, label, active = false,href  }: any) {
     const router = useRouter();
  return (
    <div  onClick={() => router.push(href)}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition
      ${
        active
          ? "bg-blue-600 text-white dark:bg-white dark:text-black"
          : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
      }`}
    >
      <Icon size={18} />
      <span className="text-sm font-semibold">{label}</span>
    </div>
  );
}

function NavGroup({ icon: Icon, label, children, defaultOpen = false }: any) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
      >
        <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
          <Icon size={18} />
          <span className="text-sm font-semibold">{label}</span>
        </div>
        <ChevronDown
          size={16}
          className={`transition ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
  <div className="ml-4 mt-1 space-y-1 pl-2">
    {children}
  </div>
)}
    </div>
  );
}

function SubItem({ icon: Icon, label, active = false,href }: any) {
  const router = useRouter();
  return (
    <div onClick={() => router.push(href)}
      className={`flex items-center gap-3 px-4 py-2 rounded-xl cursor-pointer transition
      ${
        active
          ? "bg-slate-900 text-white dark:bg-white dark:text-black"
          : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
      }`}
    >
      {/* small dot icon instead of full icon */}
      <div className="w-2 h-2 rounded-full bg-slate-400" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

export default function Sidebar() {
    
  return (
    <aside className="w-[280px] fixed top-0 bottom-0 left-0 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-900 z-50 flex flex-col">
      
      {/* HEADER */}
      <div className="h-20 flex items-center px-6 border-b border-slate-200 dark:border-slate-900">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
            <Shield className="text-white" size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold dark:text-white">SecuMetrix</h1>
            <p className="text-[10px] text-slate-500 uppercase">
              Cyber Intelligence
            </p>
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto custom-scrollbar">

        {/* TOP */}
        <NavItem icon={LayoutDashboard} label="Dashboard" active href="/dashboard" />
        <NavItem icon={Database} label="Basic Data Collection" href="/basicdatacollection"  />

        {/* CYBER SHIELD NETWORK */}
        <NavGroup icon={Network} label="Cyber Shield Network">
          <SubItem label="Recent Vulnerabilities" />
          <SubItem label="IT-Infrastructure" />
          <SubItem label="Cyber News" />
        </NavGroup>

        {/* PERIMETER */}
        <NavGroup icon={Shield} label="Perimeter Scanner">
          <SubItem label="Dashboard"  href="/ExternalScanResult"/>
          <SubItem label="Single Scan" href="/ExternalScan" />
          <SubItem label="Auto Scan Setup" />
        </NavGroup>

        {/* OUTSIDE-IN */}
        <NavGroup icon={Globe} label="Outside-In Scan">
          <SubItem label="Dashboard" />
          <SubItem label="Single Scan" />
          <SubItem label="Auto Scan Setup" />
        </NavGroup>

        {/* INTERNAL */}
        <NavGroup icon={Server} label="Internal Scanner">
          <SubItem label="Dashboard" />
          <SubItem label="IDS" />
          <SubItem label="License Management" />
        </NavGroup>

        {/* OTHER MENUS */}
        <NavItem icon={ShieldCheck} label="DIN27076" />
        <NavItem icon={ClipboardCheck} label="Fair Model Risk Evaluation" />
        <NavItem icon={Usb} label="USB Control" />
        <NavItem icon={HelpCircle} label="FAQ" />
        <NavItem icon={Download} label="Software Download" />
        <NavItem icon={Mail} label="Manage Phishing Phrases" />
        <NavItem icon={Building2} label="IT Service Providers" />
        <NavItem icon={ClipboardCheck} label="Obligation Check" />
        <NavItem icon={Bot} label="NikoAI" />
      </nav>

      
    </aside>
  );
}