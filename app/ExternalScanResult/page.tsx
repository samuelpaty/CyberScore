"use client";

import React, { useState, useEffect } from "react";
import {
  Shield,
  Globe,
  AlertCircle,
  Plus,
  Upload,
  Download,
  Check,
  Info,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Search,
  Save,
  X,
  FileText,
  AlertTriangle,
  Cloud,
  Server,
  ShieldCheck,
  Zap,
  ChevronDown,
  Box,
  Edit2,
  Activity,
  Lightbulb,
  Users,
  Calendar,
  DollarSign,
  Filter,
  RefreshCw,
  Printer,
  ExternalLink,
  Send,
  Clock,
  Target,
  Database,
  Fingerprint,
  Cpu,
  Scan,
} from "lucide-react";
import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Legend,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import Sidebar from "@/components/sidebar";
import CompanyHeader from "@/components/companyHeader";
import { useThemeStore } from "@/store/useThemeStore";

// --- TYPES ------------------------------------------------------------------
interface ScanResult {
  id: string;
  domain: string;
  ssl: string;
  ports: number;
  email: string;
  dns: string;
  webServer: string;
  header: string;
  darkWeb: string;
  burden: string;
  sslVulnerability: string;
  score: number;
  severity: "Low" | "Medium" | "High" | "Critical";
  scannedAt: string;
  reportUrl?: string;
}

interface VulnerabilityDetail {
  severity: "Low" | "Medium" | "High" | "Critical";
  testName: string;
  description: string;
  score: number;
}

// --- REUSABLE UI COMPONENTS (dashboard theme) -------------------------------
const GlassCard = ({
  children,
  title,
  icon: Icon,
  className = "",
}: {
  children: React.ReactNode;
  title?: string;
  icon?: React.ElementType;
  className?: string;
}) => (
  <div
    className={`bg-white dark:bg-[#0d1117]/80 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl p-6 transition-all duration-500 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/5 group ${className}`}
  >
    {title && (
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="p-2 bg-slate-100 dark:bg-white/5 rounded-xl text-blue-500 group-hover:scale-110 transition-transform">
              <Icon size={18} />
            </div>
          )}
          <h3 className="font-bold text-slate-800 dark:text-slate-100 tracking-tight uppercase text-xs tracking-[0.1em]">
            {title}
          </h3>
        </div>
      </div>
    )}
    {children}
  </div>
);

const FormLabel = ({
  children,
  required = false,
  info = "",
}: {
  children: React.ReactNode;
  required?: boolean;
  info?: string;
}) => (
  <label className="block text-[10px] font-black uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
    {children}
    {required && <span className="text-rose-500">*</span>}
    {info && (
      <div className="group relative inline-block">
        <Info size={14} className="text-blue-500 cursor-help" />
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-64 p-3 bg-slate-900 border border-white/10 text-[10px] text-slate-300 rounded-xl shadow-2xl z-50 normal-case font-medium backdrop-blur-xl">
          {info}
        </div>
      </div>
    )}
  </label>
);

const Input = ({
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    {...props}
    className={`w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all font-medium placeholder:text-slate-400 dark:placeholder:text-slate-600 ${className}`}
  />
);

const Select = ({
  children,
  value,
  onChange,
  className = "",
}: {
  children: React.ReactNode;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) => {
  const [open, setOpen] = useState(false);
  const options = React.Children.toArray(children) as React.ReactElement[];

  return (
    <div className="relative">
      <div
        onClick={() => setOpen(!open)}
        className={`w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-sm cursor-pointer flex justify-between items-center ${className}`}
      >
        <span className="font-medium text-slate-700 dark:text-slate-300">
          {value || "Select"}
        </span>
        <ChevronDown size={16} className="text-slate-400" />
      </div>
      {open && (
        <div className="absolute z-50 mt-1 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl shadow-lg overflow-hidden">
          {options.map((opt) => (
            <div
              key={opt.props.value}
              onClick={() => {
                onChange(opt.props.value);
                setOpen(false);
              }}
              className="px-4 py-2 text-sm cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {opt.props.children}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ActionButton = ({
  children,
  onClick,
  variant = "primary",
  icon: Icon,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "success" | "danger" | "outline";
  icon?: React.ElementType;
  className?: string;
}) => {
  const themes = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20",
    secondary:
      "bg-slate-200 dark:bg-white/5 hover:bg-slate-300 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300",
    success:
      "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-500/20",
    danger:
      "bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-500/20",
    outline:
      "border border-slate-300 dark:border-white/10 bg-transparent hover:bg-slate-100 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300",
  };

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${themes[variant]} ${className}`}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
};

// --- SEVERITY CARD (Recharts Radial) ---------------------------------------
const SeverityCard = ({
  title,
  value,
  percentage,
  color,
  onClick,
  isDark,
}: {
  title: string;
  value: number;
  percentage: number;
  color: string;
  onClick: () => void;
  isDark: boolean;
}) => {
  const size = 160; // 🔥 increased size
  const stroke = 14;
  const radius = size / 2;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset =
    circumference - (percentage / 100) * circumference;

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-[#0d1117]/80 backdrop-blur-md 
      border border-slate-200 dark:border-white/10 rounded-2xl p-6 
      cursor-pointer hover:shadow-2xl transition-all group active:scale-[0.98]"
    >
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {title}
        </h4>
        <span className="text-2xl font-black text-slate-800 dark:text-white">
          {value}
        </span>
      </div>

      <div className="flex items-center justify-center">
        <svg height={size} width={size}>
          {/* Background */}
          <circle
            stroke={isDark ? "#1e293b" : "#e2e8f0"}
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />

          {/* Progress */}
          <circle
            stroke={color}
            fill="transparent"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            style={{
              strokeDashoffset,
              transition: "stroke-dashoffset 0.6s ease",
            }}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            transform={`rotate(-90 ${radius} ${radius})`}
          />

          {/* Center Text */}
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-2xl font-black fill-slate-800 dark:fill-white"
          >
            {percentage.toFixed(0)}%
          </text>
        </svg>
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ----------------------------------------------------------
export default function ExternalScanResult() {
  const { isDark } = useThemeStore();
  const [mounted, setMounted] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [scanResults, setScanResults] = useState<ScanResult[]>([]);
  const [filteredResults, setFilteredResults] = useState<ScanResult[]>([]);
  const [severityFilter, setSeverityFilter] = useState<string | null>(null);
  const [selectedScan, setSelectedScan] = useState<ScanResult | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [vulnerabilityDetails, setVulnerabilityDetails] = useState<
    VulnerabilityDetail[]
  >([]);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Invite form state
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteName, setInviteName] = useState("");
  const [accessDuration, setAccessDuration] = useState("96");
  const [confirmChecked, setConfirmChecked] = useState(false);

  useEffect(() => setMounted(true), []);

  // Generate dummy data
  useEffect(() => {
    const dummyData: ScanResult[] = [
      {
        id: "1",
        domain: "example.com",
        ssl: "A+",
        ports: 2,
        email: "OK",
        dns: "OK",
        webServer: "nginx",
        header: "Missing HSTS",
        darkWeb: "None",
        burden: "Low",
        sslVulnerability: "None",
        score: 92,
        severity: "Low",
        scannedAt: "2026-04-15T10:30:00",
        reportUrl: "#",
      },
      {
        id: "2",
        domain: "test.org",
        ssl: "B",
        ports: 5,
        email: "SPF missing",
        dns: "OK",
        webServer: "Apache",
        header: "CSP not set",
        darkWeb: "Credential leak",
        burden: "Medium",
        sslVulnerability: "TLS 1.0",
        score: 68,
        severity: "Medium",
        scannedAt: "2026-04-14T14:20:00",
        reportUrl: "#",
      },
      {
        id: "3",
        domain: "shop.net",
        ssl: "C",
        ports: 8,
        email: "Open relay",
        dns: "Zone transfer",
        webServer: "IIS",
        header: "XSS vulnerable",
        darkWeb: "Data breach",
        burden: "High",
        sslVulnerability: "Heartbleed",
        score: 42,
        severity: "High",
        scannedAt: "2026-04-13T09:15:00",
        reportUrl: "#",
      },
      {
        id: "4",
        domain: "bank-secure.com",
        ssl: "F",
        ports: 12,
        email: "No SPF/DKIM",
        dns: "Cache poisoning",
        webServer: "Unknown",
        header: "Clickjacking",
        darkWeb: "Active sale",
        burden: "Critical",
        sslVulnerability: "POODLE",
        score: 23,
        severity: "Critical",
        scannedAt: "2026-04-16T08:00:00",
        reportUrl: "#",
      },
      ...Array.from({ length: 20 }, (_, i) => ({
        id: `${i + 5}`,
        domain: `site${i + 5}.io`,
        ssl: ["A+", "B", "C", "F"][i % 4],
        ports: Math.floor(Math.random() * 10) + 1,
        email: ["OK", "SPF missing", "Open relay"][i % 3],
        dns: ["OK", "Zone transfer", "Cache poisoning"][i % 3],
        webServer: ["nginx", "Apache", "IIS", "Unknown"][i % 4],
        header: ["Missing HSTS", "CSP not set", "XSS", "Clickjacking"][i % 4],
        darkWeb: ["None", "Credential leak", "Data breach", "Active sale"][i % 4],
        burden: ["Low", "Medium", "High", "Critical"][i % 4],
        sslVulnerability: ["None", "TLS 1.0", "Heartbleed", "POODLE"][i % 4],
        score: Math.floor(Math.random() * 100),
        severity: (() => {
          const s = Math.floor(Math.random() * 100);
          if (s > 85) return "Low";
          if (s > 60) return "Medium";
          if (s > 45) return "High";
          return "Critical";
        })(),
        scannedAt: new Date(
          Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
        ).toISOString(),
        reportUrl: "#",
      })),
    ];
    setScanResults(dummyData);
    setFilteredResults(dummyData);
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = [...scanResults];

    if (startDate) {
      filtered = filtered.filter((r) => r.scannedAt >= startDate);
    }
    if (endDate) {
      filtered = filtered.filter((r) => r.scannedAt <= endDate + "T23:59:59");
    }
    if (severityFilter) {
      filtered = filtered.filter((r) => r.severity === severityFilter);
    }
    if (searchTerm) {
      filtered = filtered.filter((r) =>
        r.domain.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredResults(filtered);
    setCurrentPage(1);
  }, [scanResults, startDate, endDate, severityFilter, searchTerm]);

  const severityCounts = {
    Low: scanResults.filter((r) => r.severity === "Low").length,
    Medium: scanResults.filter((r) => r.severity === "Medium").length,
    High: scanResults.filter((r) => r.severity === "High").length,
    Critical: scanResults.filter((r) => r.severity === "Critical").length,
  };
  const totalScans = scanResults.length;

  const handleSeverityClick = (severity: string) => {
    setSeverityFilter(severityFilter === severity ? null : severity);
  };

  const handleClearFilters = () => {
    setStartDate("");
    setEndDate("");
    setSeverityFilter(null);
    setSearchTerm("");
  };

  const openDetailModal = (scan: ScanResult) => {
    setSelectedScan(scan);
    const dummyVulns: VulnerabilityDetail[] = [
      {
        severity: "Critical",
        testName: "SSL/TLS Configuration",
        description: "Server supports weak ciphers and TLS 1.0.",
        score: 25,
      },
      {
        severity: "High",
        testName: "HTTP Headers",
        description: "Missing security headers (HSTS, CSP, X-Frame-Options).",
        score: 40,
      },
      {
        severity: "Medium",
        testName: "Open Ports",
        description: "Unnecessary ports (21, 23) are open.",
        score: 65,
      },
      {
        severity: "Low",
        testName: "Information Disclosure",
        description: "Server version exposed in headers.",
        score: 85,
      },
    ];
    setVulnerabilityDetails(dummyVulns);
    setShowDetailModal(true);
  };

  const handleSendInvite = () => {
    if (!confirmChecked) {
      alert("Please confirm the invitation.");
      return;
    }
    console.log("Sending invite", {
      scanId: selectedScan?.id,
      email: inviteEmail,
      name: inviteName,
      duration: accessDuration,
    });
    setShowInviteModal(false);
    setInviteEmail("");
    setInviteName("");
    setAccessDuration("96");
    setConfirmChecked(false);
  };

  // Pagination
  const paginatedResults = filteredResults.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const totalPages = Math.ceil(filteredResults.length / pageSize);

  // Detail chart data (category scores for radial bar)
  const categoryChartData = selectedScan
    ? [
        { name: "SSL", value: Math.max(0, selectedScan.score - 10), fill: "#10b981" },
        { name: "Headers", value: Math.max(0, selectedScan.score - 20), fill: "#3b82f6" },
        { name: "Ports", value: Math.max(0, selectedScan.score + 5), fill: "#f59e0b" },
        { name: "Email", value: Math.max(0, selectedScan.score - 5), fill: "#ef4444" },
        { name: "DNS", value: Math.max(0, selectedScan.score), fill: "#8b5cf6" },
        { name: "Web", value: Math.max(0, selectedScan.score - 15), fill: "#ec4899" },
      ]
    : [];

  if (!mounted) return null;

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#06090f] text-slate-900 dark:text-slate-200 transition-colors duration-500 overflow-hidden font-sans selection:bg-blue-500/30">
      <div className="fixed top-0 right-0 w-[50vw] h-[50vh] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[40vw] h-[40vh] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />
      <Sidebar />
      <main className="ml-64 flex-1 flex flex-col pl-5 overflow-y-auto relative">
        <CompanyHeader />
        <div className="max-w-7xl mx-auto space-y-6 py-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {/* HEADER */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-2">
                <Zap size={14} className="animate-pulse" />
                External Security Scanner
              </div>
              <h2 className="text-4xl font-black tracking-tighter dark:text-white">
                Scan Results
              </h2>
            </div>
            <ActionButton icon={RefreshCw} variant="secondary">
              New Scan
            </ActionButton>
          </div>

          {/* SEVERITY SUMMARY CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <SeverityCard
              title="Low"
              value={severityCounts.Low}
              percentage={totalScans ? (severityCounts.Low / totalScans) * 100 : 0}
              color="#10b981"
              onClick={() => handleSeverityClick("Low")}
              isDark={isDark}
            />
            <SeverityCard
              title="Medium"
              value={severityCounts.Medium}
              percentage={totalScans ? (severityCounts.Medium / totalScans) * 100 : 0}
              color="#3b82f6"
              onClick={() => handleSeverityClick("Medium")}
              isDark={isDark}
            />
            <SeverityCard
              title="High"
              value={severityCounts.High}
              percentage={totalScans ? (severityCounts.High / totalScans) * 100 : 0}
              color="#f59e0b"
              onClick={() => handleSeverityClick("High")}
              isDark={isDark}
            />
            <SeverityCard
              title="Critical"
              value={severityCounts.Critical}
              percentage={totalScans ? (severityCounts.Critical / totalScans) * 100 : 0}
              color="#ef4444"
              onClick={() => handleSeverityClick("Critical")}
              isDark={isDark}
            />
          </div>

          {/* FILTER BAR */}
          <GlassCard>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-slate-400" />
                <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-auto py-2"
                />
                <span className="text-slate-400">–</span>
                <Input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-auto py-2"
                />
              </div>
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <Input
                    placeholder="Search domain..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 py-2"
                  />
                </div>
              </div>
              <ActionButton
                variant="outline"
                icon={X}
                onClick={handleClearFilters}
                className="py-2"
              >
                Clear
              </ActionButton>
              {severityFilter && (
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-bold flex items-center gap-1">
                  {severityFilter}
                  <button onClick={() => setSeverityFilter(null)}>
                    <X size={12} />
                  </button>
                </span>
              )}
            </div>
          </GlassCard>

          {/* DATA TABLE */}
          <GlassCard className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider border-b border-slate-200 dark:border-white/10">
                  <tr>
                    <th className="px-4 py-3">Domain</th>
                    <th className="px-4 py-3 text-center">SSL</th>
                    <th className="px-4 py-3 text-center">Ports</th>
                    <th className="px-4 py-3 text-center">Email</th>
                    <th className="px-4 py-3 text-center">DNS</th>
                    <th className="px-4 py-3 text-center">Web Server</th>
                    <th className="px-4 py-3 text-center">Header</th>
                    <th className="px-4 py-3 text-center">Dark Web</th>
                    <th className="px-4 py-3 text-center">Burden</th>
                    <th className="px-4 py-3 text-center">SSL Vuln</th>
                    <th className="px-4 py-3 text-center">Score</th>
                    <th className="px-4 py-3 text-center">Scanned</th>
                    <th className="px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                  {paginatedResults.length === 0 ? (
                    <tr>
                      <td colSpan={13} className="px-4 py-12 text-center text-slate-400">
                        No scan results found.
                      </td>
                    </tr>
                  ) : (
                    paginatedResults.map((scan) => (
                      <tr
                        key={scan.id}
                        className="hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors"
                      >
                        <td className="px-4 py-3 font-medium">{scan.domain}</td>
                        <td className="px-4 py-3 text-center">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-bold ${
                              scan.ssl === "A+"
                                ? "bg-emerald-100 text-emerald-700"
                                : scan.ssl === "B"
                                ? "bg-blue-100 text-blue-700"
                                : scan.ssl === "C"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-rose-100 text-rose-700"
                            }`}
                          >
                            {scan.ssl}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">{scan.ports}</td>
                        <td className="px-4 py-3 text-center">{scan.email}</td>
                        <td className="px-4 py-3 text-center">{scan.dns}</td>
                        <td className="px-4 py-3 text-center">{scan.webServer}</td>
                        <td className="px-4 py-3 text-center">{scan.header}</td>
                        <td className="px-4 py-3 text-center">{scan.darkWeb}</td>
                        <td className="px-4 py-3 text-center">{scan.burden}</td>
                        <td className="px-4 py-3 text-center">{scan.sslVulnerability}</td>
                        <td className="px-4 py-3 text-center font-mono font-bold">
                          {scan.score}%
                        </td>
                        <td className="px-4 py-3 text-center text-xs">
                          {new Date(scan.scannedAt).toLocaleString()}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => openDetailModal(scan)}
                              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                                scan.severity === "Low"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : scan.severity === "Medium"
                                  ? "bg-blue-100 text-blue-700"
                                  : scan.severity === "High"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-rose-100 text-rose-700"
                              }`}
                            >
                              {scan.severity}
                            </button>
                            {scan.reportUrl && (
                              <a
                                href={scan.reportUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg text-slate-500 hover:text-blue-600"
                              >
                                <Printer size={16} />
                              </a>
                            )}
                            <button
                              onClick={() => {
                                setSelectedScan(scan);
                                setShowInviteModal(true);
                              }}
                              className="p-1.5 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg text-slate-500 hover:text-blue-600"
                              title="Send Invitation"
                            >
                              <Send size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="px-4 py-3 border-t border-slate-200 dark:border-white/10 flex justify-between items-center text-xs">
              <span className="text-slate-500">
                Showing {paginatedResults.length} of {filteredResults.length} results
              </span>
              <div className="flex gap-1">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 disabled:opacity-50"
                >
                  Previous
                </button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const page = i + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1 rounded-lg ${
                        currentPage === page
                          ? "bg-blue-600 text-white"
                          : "hover:bg-slate-100 dark:hover:bg-white/5"
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
                {totalPages > 5 && <span className="px-2">...</span>}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* DETAIL MODAL */}
        {showDetailModal && selectedScan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-[#0d1117] w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-white/10">
              <div className="sticky top-0 bg-white dark:bg-[#0d1117] border-b border-slate-200 dark:border-white/10 p-6 flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-black dark:text-white">
                    {selectedScan.domain}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Scanned: {new Date(selectedScan.scannedAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowInviteModal(true)}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl"
                    title="Send Invitation"
                  >
                    <Send size={20} />
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl"
                  >
                    <Printer size={20} />
                  </button>
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              <div className="p-6">
                {/* Radial Bar Chart (Recharts) */}
                <div className="mb-6">
                  <h4 className="text-sm font-black uppercase tracking-wider mb-3">
                    Category Scores
                  </h4>
                  <div className="h-[350px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart
                        cx="50%"
                        cy="50%"
                        innerRadius="20%"
                        outerRadius="90%"
                        barSize={15}
                        data={categoryChartData}
                        startAngle={90}
                        endAngle={-270}
                      >
                        <RadialBar
                          background={{ fill: isDark ? "#1e293b" : "#e2e8f0" }}
                          dataKey="value"
                          cornerRadius={10}
                          label={{ fill: isDark ? "#fff" : "#000", fontSize: 10 }}
                        />
                        <Legend
                          iconSize={10}
                          layout="horizontal"
                          verticalAlign="bottom"
                          align="center"
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: isDark ? "#0d1117" : "#fff",
                            border: `1px solid ${isDark ? "#ffffff10" : "#e2e8f0"}`,
                            borderRadius: "12px",
                          }}
                        />
                      </RadialBarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                {/* Vulnerability Table */}
                <h4 className="text-sm font-black uppercase tracking-wider mb-3">
                  Vulnerability Details
                </h4>
                <div className="border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 dark:bg-white/5 text-xs uppercase">
                      <tr>
                        <th className="px-4 py-2 text-left">Severity</th>
                        <th className="px-4 py-2 text-left">Test Name</th>
                        <th className="px-4 py-2 text-left">Description</th>
                        <th className="px-4 py-2 text-center">Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                      {vulnerabilityDetails.map((v, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                v.severity === "Low"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : v.severity === "Medium"
                                  ? "bg-blue-100 text-blue-700"
                                  : v.severity === "High"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-rose-100 text-rose-700"
                              }`}
                            >
                              {v.severity}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-medium">{v.testName}</td>
                          <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                            {v.description}
                          </td>
                          <td className="px-4 py-3 text-center font-mono">
                            {v.score}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* INVITE MODAL */}
        {showInviteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-[#0d1117] w-full max-w-md rounded-3xl shadow-2xl border border-white/10 p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-black dark:text-white">
                  Invite IT Support
                </h3>
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="p-1 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>
              <p className="text-xs text-slate-500 mb-6">
                Send an invitation to your IT support team to view this scan result.
              </p>

              <div className="space-y-4">
                <div>
                  <FormLabel required>Email Address</FormLabel>
                  <Input
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="tech@example.com"
                  />
                </div>
                <div>
                  <FormLabel required>Name</FormLabel>
                  <Input
                    value={inviteName}
                    onChange={(e) => setInviteName(e.target.value)}
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <FormLabel>Access Duration</FormLabel>
                  <div className="flex gap-2">
                    {["48", "96", "144"].map((hours) => (
                      <button
                        key={hours}
                        onClick={() => setAccessDuration(hours)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold ${
                          accessDuration === hours
                            ? "bg-blue-600 text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {hours} hours
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="confirmInvite"
                    checked={confirmChecked}
                    onChange={(e) => setConfirmChecked(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  <label htmlFor="confirmInvite" className="text-xs">
                    I confirm that I want to share this scan result.
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <ActionButton
                  variant="secondary"
                  onClick={() => setShowInviteModal(false)}
                >
                  Cancel
                </ActionButton>
                <ActionButton
                  icon={Send}
                  onClick={handleSendInvite}
                  disabled={!confirmChecked}
                >
                  Send Invitation
                </ActionButton>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}