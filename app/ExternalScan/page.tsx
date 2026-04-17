"use client";

import React, { useState, useEffect, useRef } from "react";
import {
    Globe,
    Lock,
    Activity,
    Mail,
    Server,
    FileText,
    Search,
    ShieldAlert,
    Shield,
    Play,
    Square,
    CheckCircle2,
    Terminal,
    RefreshCw,
    XCircle,
    Zap,
    Wifi,
    Cpu,
    Target,
    Crosshair,
    Info,
    X,
    Printer,
    Send,
    ChevronDown,
} from "lucide-react";
import Sidebar from "@/components/sidebar";
import CompanyHeader from "@/components/companyHeader";

// --- TYPES ------------------------------------------------------------------
type ScanStatus = "idle" | "pending" | "running" | "completed" | "failed";

interface ScanTask {
    id: string;
    label: string;
    icon: any;
    status: ScanStatus;
    progress: number;
    score: number | null;
    detailText: string;
    description: string;
    jsonResult: string;
    severity: "Low" | "Medium" | "High" | "Critical";
}

interface BlacklistItem {
    provider: string;
    reason: string;
    ttl: string;
    responseTime: string;
    status: "Clean" | "Blacklisted";
}

// --- INITIAL DATA -----------------------------------------------------------
const INITIAL_TASKS: ScanTask[] = [
    {
        id: "ssl",
        label: "SSL Protocol",
        icon: Lock,
        status: "idle",
        progress: 0,
        score: null,
        detailText: "Certificates aur ciphers ki janch",
        description: "",
        jsonResult: "",
        severity: "Critical",
    },
    {
        id: "cop",
        label: "Port Exposure",
        icon: Activity,
        status: "idle",
        progress: 0,
        score: null,
        detailText: "Khule hue ports ka analysis",
        description: "",
        jsonResult: "",
        severity: "Critical",
    },
    {
        id: "email",
        label: "Email DNS Sec",
        icon: Mail,
        status: "idle",
        progress: 0,
        score: null,
        detailText: "SPF, DKIM, DMARC validation",
        description: "",
        jsonResult: "",
        severity: "Critical",
    },
    {
        id: "dns",
        label: "DNS Health",
        icon: Globe,
        status: "idle",
        progress: 0,
        score: null,
        detailText: "Zone transfer aur records check",
        description: "",
        jsonResult: "",
        severity: "Critical",
    },
    {
        id: "webserver",
        label: "Server Fingerprint",
        icon: Server,
        status: "idle",
        progress: 0,
        score: null,
        detailText: "Server version aur misconfigurations",
        description: "",
        jsonResult: "",
        severity: "Critical",
    },
    {
        id: "header",
        label: "HTTP Headers",
        icon: FileText,
        status: "idle",
        progress: 0,
        score: null,
        detailText: "Security headers ki maujudgi",
        description: "",
        jsonResult: "",
        severity: "Critical",
    },
    {
        id: "dws",
        label: "Dark Web Intel",
        icon: Search,
        status: "idle",
        progress: 0,
        score: null,
        detailText: "Compromised credentials ki khoj",
        description: "",
        jsonResult: "",
        severity: "Critical",
    },
    {
        id: "burden",
        label: "DDoS Resilience",
        icon: ShieldAlert,
        status: "idle",
        progress: 0,
        score: null,
        detailText: "Load capacity aur rate limiting",
        description: "",
        jsonResult: "",
        severity: "Critical",
    },
    {
        id: "sslvul",
        label: "Crypto Vulns",
        icon: Shield,
        status: "idle",
        progress: 0,
        score: null,
        detailText: "Heartbleed, POODLE jaisi kamiyan",
        description: "",
        jsonResult: "",
        severity: "Critical",
    },
];

const BLACKLIST_DUMMY_DATA: BlacklistItem[] = [
    {
        provider: "Spamhaus ZEN",
        reason: "PBL (Policy Block List) mein shamil",
        ttl: "300s",
        responseTime: "45ms",
        status: "Clean",
    },
    {
        provider: "Barracuda Rep",
        reason: "Koi reputation issue nahi mila",
        ttl: "3600s",
        responseTime: "12ms",
        status: "Clean",
    },
    {
        provider: "SURBL Multi",
        reason: "Subnet par malware host detect hua",
        ttl: "600s",
        responseTime: "110ms",
        status: "Blacklisted",
    },
];

const DOMAIN_OPTIONS = [
    { value: "api.company.com", label: "api.company.com" },
    { value: "example.com", label: "example.com" },
    { value: "test.org", label: "test.org" },
];

// --- HELPER FUNCTIONS --------------------------------------------------------
const getSeverityFromScore = (score: number): "Low" | "Medium" | "High" | "Critical" => {
    if (score > 85) return "Low";
    if (score > 60) return "Medium";
    if (score > 45) return "High";
    return "Critical";
};

const getTestDescription = (testId: string, score: number): string => {
    const descriptions: Record<string, string> = {
        ssl: score > 85 ? "SSL/TLS configuration is strong." : "Weak cipher suites detected.",
        cop: score > 85 ? "No unnecessary open ports." : "Open ports: 21, 23, 3389.",
        email: score > 85 ? "SPF, DKIM, DMARC configured." : "Missing email security records.",
        dns: score > 85 ? "DNS configuration is secure." : "Zone transfer enabled.",
        webserver: score > 85 ? "Server headers properly set." : "Server version exposed.",
        header: score > 85 ? "Security headers present." : "Missing HSTS, CSP headers.",
        dws: score > 85 ? "No dark web exposure." : "Credentials found in breach databases.",
        burden: score > 85 ? "Low operational burden." : "High maintenance overhead.",
        sslvul: score > 85 ? "No known SSL vulnerabilities." : "Vulnerable to POODLE, Heartbleed.",
    };
    return descriptions[testId] || "Scan completed.";
};

// --- MAIN COMPONENT ----------------------------------------------------------
export default function ExternalScanMillionDollar() {
    const [mounted, setMounted] = useState(false);
    const [targetUrl, setTargetUrl] = useState<string>("api.company.com");
    const [customUrl, setCustomUrl] = useState("");
    const [scanType, setScanType] = useState<"Public" | "Private">("Private");
    const [isScanning, setIsScanning] = useState<boolean>(false);
    const [tasks, setTasks] = useState<ScanTask[]>(INITIAL_TASKS);
    const [logs, setLogs] = useState<{ time: string; message: string; type: "info" | "success" | "warning" | "error" }[]>([]);
    const [overallProgress, setOverallProgress] = useState(0);
    const [finalScore, setFinalScore] = useState<number | null>(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showSolutionModal, setShowSolutionModal] = useState(false);
    const [showInviteModal, setShowInviteModal] = useState(false);
    const [selectedTest, setSelectedTest] = useState<ScanTask | null>(null);
    const [solutionContent, setSolutionContent] = useState("");
    const [isGeneratingSolution, setIsGeneratingSolution] = useState(false);
    const [inviteEmail, setInviteEmail] = useState("");
    const [inviteName, setInviteName] = useState("");
    const [accessDuration, setAccessDuration] = useState("96");
    const [confirmChecked, setConfirmChecked] = useState(false);
    const [showDomainDropdown, setShowDomainDropdown] = useState(false);

    const logsEndRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => setMounted(true), []);

    // Auto-scroll logs
    useEffect(() => {
        logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [logs]);

    // Close domain dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowDomainDropdown(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const addLog = (message: string, type: "info" | "success" | "warning" | "error" = "info") => {
        setLogs((prev) => [
            ...prev,
            {
                time: new Date().toLocaleTimeString("en-US", { hour12: false, hour: "numeric", minute: "numeric", second: "numeric", fractionalSecondDigits: 2 }),
                message,
                type,
            },
        ]);
    };

    const handleStartScan = () => {
        const finalTarget = targetUrl || customUrl;
        if (!finalTarget) {
            addLog("Error: Target domain khali nahi ho sakta.", "error");
            return;
        }

        setIsScanning(true);
        setFinalScore(null);
        setOverallProgress(0);
        setTasks(INITIAL_TASKS.map((t) => ({ ...t, status: "pending", progress: 0, score: null })));
        setLogs([]);
        addLog(`[SYSTEM_INIT] Target ${finalTarget} par perimeter scan shuru ho raha hai...`, "info");
        addLog(`[NETWORK] Mode: ${scanType}. Target nodes ko resolve kiya ja raha hai...`, "info");

        INITIAL_TASKS.forEach((task, index) => {
            setTimeout(() => {
                setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, status: "running" } : t)));
                addLog(`[THREAD_${index}] ${task.label} module activate kar diya gaya hai.`, "info");
            }, index * 400 + Math.random() * 800);
        });
    };

    const handleStopScan = () => {
        setIsScanning(false);
        setTasks((prev) =>
            prev.map((t) =>
                t.status === "running" || t.status === "pending" ? { ...t, status: "idle", progress: 0 } : t
            )
        );
        addLog(`[SYSTEM_HALT] User dwara scan bich mein rok diya gaya.`, "warning");
    };

    // Parallel scanning simulation
    useEffect(() => {
        if (!isScanning) return;

        const interval = setInterval(() => {
            setTasks((prevTasks) => {
                let allCompleted = true;
                let totalProgress = 0;

                const updatedTasks = prevTasks.map((task) => {
                    if (task.status === "running") {
                        allCompleted = false;
                        const increment = Math.random() * 8;
                        let newProgress = task.progress + increment;

                        if (newProgress >= 100) {
                            newProgress = 100;
                            const randomScore = Math.floor(Math.random() * 60) + 40;
                            const severity = getSeverityFromScore(randomScore);
                            const description = getTestDescription(task.id, randomScore);
                            addLog(
                                `[COMPLETED] ${task.label} pura hua. Integrity Score: ${randomScore}/100`,
                                randomScore < 60 ? "warning" : "success"
                            );

                            return {
                                ...task,
                                progress: 100,
                                status: "completed" as ScanStatus,
                                score: randomScore,
                                severity,
                                description,
                                jsonResult: `Detailed ${task.label} scan results...`,
                            };
                        }

                        totalProgress += newProgress;
                        return { ...task, progress: newProgress };
                    } else if (task.status === "pending") {
                        allCompleted = false;
                        return task;
                    } else if (task.status === "completed" || task.status === "failed") {
                        totalProgress += 100;
                        return task;
                    }
                    return task;
                });

                const newOverallProgress = Math.floor(totalProgress / INITIAL_TASKS.length);
                setOverallProgress(newOverallProgress);

                if (allCompleted) {
                    setIsScanning(false);
                    const avgScore = Math.floor(updatedTasks.reduce((acc, curr) => acc + (curr.score || 0), 0) / updatedTasks.length);
                    setFinalScore(avgScore);
                    addLog(`[SUCCESS] Scan successfully pura hua. Final System Score: ${avgScore}%`, "success");
                }

                return updatedTasks;
            });
        }, 400);

        return () => clearInterval(interval);
    }, [isScanning]);

    const getStatusColor = (status: ScanStatus) => {
        switch (status) {
            case "running": return "text-cyan-400";
            case "completed": return "text-emerald-400";
            case "failed": return "text-rose-400";
            case "pending": return "text-amber-400";
            default: return "text-slate-500";
        }
    };

    const getStatusBg = (status: ScanStatus) => {
        switch (status) {
            case "running": return "bg-cyan-500";
            case "completed": return "bg-emerald-500";
            case "failed": return "bg-rose-500";
            case "pending": return "bg-amber-500";
            default: return "bg-slate-700";
        }
    };

    const handleSolutionClick = (task: ScanTask) => {
        setSelectedTest(task);
        setShowSolutionModal(true);
        generateSolution(task);
    };

    const generateSolution = async (task: ScanTask) => {
        setIsGeneratingSolution(true);
        setSolutionContent("");
        await new Promise((resolve) => setTimeout(resolve, 3000));
        setSolutionContent(`
      <h4 class="text-white font-bold mb-3">Recommended Actions for ${task.label}</h4>
      <ul class="list-disc pl-5 space-y-1 text-slate-300 text-sm">
        <li>Update to the latest version.</li>
        <li>Apply security patches.</li>
        <li>Configure proper access controls.</li>
        <li>Run regular vulnerability scans.</li>
      </ul>
      <p class="mt-3 text-slate-400 text-sm">Additional hardening steps: ...</p>
    `);
        setIsGeneratingSolution(false);
    };

    const handleSendInvite = () => {
        if (!confirmChecked) {
            alert("Please confirm the invitation.");
            return;
        }
        console.log("Sending invite", { inviteEmail, inviteName, accessDuration });
        setShowInviteModal(false);
        setInviteEmail("");
        setInviteName("");
        setAccessDuration("96");
        setConfirmChecked(false);
    };

    const handlePrintReport = () => {
        window.print();
    };

    const completedTasks = tasks.filter((t) => t.status === "completed");

    if (!mounted) return null;

    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-[#06090f] text-slate-900 dark:text-slate-200 transition-colors duration-500 overflow-hidden font-sans selection:bg-blue-500/30">
            {/* GLOWING BACKGROUND EFFECTS */}
            <div className="fixed top-0 right-0 w-[50vw] h-[50vh] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="fixed bottom-0 left-0 w-[40vw] h-[40vh] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />
            <Sidebar />
            <main className="ml-64 flex-1 flex flex-col pl-5 overflow-y-auto relative">
            <CompanyHeader />
            {/* HEADER */}
            <header className="relative z-10 pl-5 flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="relative flex h-2 w-2">
                            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isScanning ? "bg-cyan-400" : "bg-emerald-400"}`}></span>
                            <span className={`relative inline-flex rounded-full h-2 w-2 ${isScanning ? "bg-cyan-500" : "bg-emerald-500"}`}></span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                            {isScanning ? "System Chal Raha Hai..." : "System Scan Ke Liye Taiyaar"}
                        </span>
                    </div>
                    <h1 className="text-4xl font-black text-white tracking-tight flex items-center gap-3">
                        <Target className="text-cyan-500" size={36} /> External Threat Radar
                    </h1>
                </div>

                <div className="flex items-center gap-4 bg-slate-900/50 border border-white/10 rounded-2xl p-2 backdrop-blur-md">
                    <div className="flex flex-col items-end px-4 border-r border-white/5">
                        <span className="text-[10px] font-mono text-slate-500 uppercase">Active Modules</span>
                        <span className="text-xl font-bold text-white">
                            {tasks.filter((t) => t.status === "running").length} <span className="text-sm text-slate-500">/ {tasks.length}</span>
                        </span>
                    </div>
                    <div className="flex flex-col items-end px-4">
                        <span className="text-[10px] font-mono text-slate-500 uppercase">Global Score</span>
                        <span className={`text-xl font-bold ${finalScore ? "text-emerald-400" : "text-slate-400"}`}>
                            {finalScore !== null ? `${finalScore}%` : "--"}
                        </span>
                    </div>
                </div>
            </header>

            {/* MAIN COMMAND CENTER GRID */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 relative z-10 pl-5">
                {/* LEFT COLUMN: CONTROLS & RADAR */}
                <div className="xl:col-span-4 flex flex-col gap-8">
                    {/* LAUNCH PAD (Controls) */}
                    <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-6 backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                        <h3 className="font-bold text-white text-xs uppercase tracking-[0.15em] mb-6 flex items-center gap-2">
                            <Zap size={16} className="text-cyan-500" /> Target Configuration
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Domain Darj Karein</label>
                                <div className="relative" ref={dropdownRef}>
                                    <div
                                        className="relative flex items-center bg-[#0f172a] border border-slate-700 rounded-xl overflow-hidden shadow-inner cursor-pointer"
                                        onClick={() => setShowDomainDropdown(!showDomainDropdown)}
                                    >
                                        <div className="pl-4 pr-3 py-3 text-slate-500">
                                            <Globe size={18} />
                                        </div>
                                        <input
                                            type="text"
                                            value={targetUrl || customUrl}
                                            onChange={(e) => {
                                                setCustomUrl(e.target.value);
                                                setTargetUrl("");
                                            }}
                                            disabled={isScanning}
                                            className="block w-full px-2 py-3 bg-transparent text-white focus:outline-none disabled:opacity-50 font-mono text-sm"
                                            placeholder="api.company.com"
                                        />
                                        <div className="pr-3 text-slate-500">
                                            <ChevronDown size={16} />
                                        </div>
                                    </div>
                                    {showDomainDropdown && !isScanning && (
                                        <div className="absolute z-50 mt-1 w-full bg-[#0f172a] border border-slate-700 rounded-xl shadow-lg overflow-hidden">
                                            {DOMAIN_OPTIONS.map((opt) => (
                                                <div
                                                    key={opt.value}
                                                    onClick={() => {
                                                        setTargetUrl(opt.value);
                                                        setCustomUrl("");
                                                        setShowDomainDropdown(false);
                                                    }}
                                                    className="px-4 py-2 text-sm cursor-pointer hover:bg-slate-800 text-slate-300"
                                                >
                                                    {opt.label}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Network Scope Chunein</label>
                                <div className="flex bg-[#0f172a] p-1.5 rounded-xl border border-slate-700 w-full relative">
                                    <div
                                        className="absolute inset-y-1.5 w-[calc(50%-6px)] bg-slate-800 rounded-lg shadow-md border border-slate-600 transition-transform duration-300 ease-out"
                                        style={{ transform: scanType === "Public" ? "translateX(0)" : "translateX(calc(100% + 4px))" }}
                                    />
                                    {["Public", "Private"].map((type) => (
                                        <button
                                            key={type}
                                            onClick={() => !isScanning && setScanType(type as any)}
                                            disabled={isScanning}
                                            className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all relative z-10 ${scanType === type ? "text-white" : "text-slate-500 hover:text-slate-300"
                                                } disabled:opacity-50`}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-2">
                                {!isScanning ? (
                                    <button
                                        onClick={handleStartScan}
                                        className="w-full relative group/btn overflow-hidden bg-cyan-500 text-slate-900 py-3.5 px-4 rounded-xl font-black uppercase tracking-widest text-sm transition-all hover:scale-[1.02] shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_40px_rgba(6,182,212,0.5)]"
                                    >
                                        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]"></div>
                                        <div className="flex items-center justify-center gap-2 relative z-10">
                                            <Play size={18} fill="currentColor" /> Scan Shuru Karein
                                        </div>
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleStopScan}
                                        className="w-full flex items-center justify-center gap-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/50 py-3.5 px-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all hover:scale-[1.02]"
                                    >
                                        <Square size={18} fill="currentColor" /> Scan Rokein
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* ANIMATED RADAR VISUALIZER */}
                    <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-6 backdrop-blur-2xl flex-1 min-h-[300px] flex items-center justify-center relative overflow-hidden">
                        <div className="absolute top-4 left-6">
                            <h3 className="font-bold text-slate-400 text-[10px] uppercase tracking-[0.15em] flex items-center gap-2">
                                <Crosshair size={14} /> Threat Scope
                            </h3>
                        </div>

                        <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center">
                            <div className="absolute inset-0 border border-slate-700 rounded-full"></div>
                            <div className="absolute inset-4 border border-slate-700/50 rounded-full"></div>
                            <div className="absolute inset-10 border border-slate-700/30 rounded-full"></div>

                            <div className="absolute w-full h-[1px] bg-slate-800"></div>
                            <div className="absolute h-full w-[1px] bg-slate-800"></div>

                            {isScanning && (
                                <>
                                    <div className="absolute inset-0 bg-cyan-500/5 rounded-full animate-ping opacity-50"></div>
                                    <div className="absolute inset-0 rounded-full overflow-hidden">
                                        <div className="absolute top-1/2 left-1/2 w-1/2 h-1/2 bg-gradient-to-tl from-cyan-500/40 to-transparent origin-top-left animate-[radarSpin_2s_linear_infinite]"></div>
                                    </div>
                                </>
                            )}

                            <div
                                className={`relative z-10 flex flex-col items-center justify-center w-20 h-20 rounded-full border-2 ${isScanning
                                        ? "border-cyan-500 bg-cyan-500/20"
                                        : finalScore !== null
                                            ? "border-emerald-500 bg-emerald-500/20"
                                            : "border-slate-600 bg-slate-800"
                                    } backdrop-blur-md transition-colors duration-500`}
                            >
                                <span className="text-2xl font-black text-white">{finalScore !== null ? finalScore : overallProgress}%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: MODULES MATRIX & TERMINAL */}
                <div className="xl:col-span-8 flex flex-col gap-8">
                    {/* SLEEK MODULES MATRIX */}
                    <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-6 backdrop-blur-2xl shadow-xl flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-white text-xs uppercase tracking-[0.15em] flex items-center gap-2">
                                <Cpu size={16} className="text-cyan-500" /> Module Execution Status
                            </h3>
                            <div className="text-[10px] font-mono text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-white/5">
                                {Math.floor(overallProgress)}% Pura Hua
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-2 max-h-[500px]">
                            {tasks.map((task) => (
                                <div
                                    key={task.id}
                                    className="group relative bg-[#0f172a]/50 border border-slate-800/50 rounded-xl p-4 hover:bg-slate-800/50 transition-colors duration-300"
                                >
                                    <div
                                        className={`absolute top-0 left-0 w-[3px] h-full rounded-l-xl transition-all duration-500 ${getStatusBg(task.status)} ${task.status === "running" ? "shadow-[0_0_10px_rgba(6,182,212,0.8)]" : "opacity-50"
                                            }`}
                                    />

                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 ml-2">
                                        <div className="flex items-center gap-4 min-w-[200px]">
                                            <div className={`p-2 rounded-lg bg-slate-900 border border-slate-700 ${getStatusColor(task.status)} transition-colors duration-300`}>
                                                <task.icon size={16} strokeWidth={2} />
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-white tracking-tight">{task.label}</h4>
                                                <p className="text-[10px] text-slate-500 font-medium">{task.detailText}</p>
                                            </div>
                                        </div>

                                        <div className="flex-1 flex flex-col justify-center px-4">
                                            <div className="flex justify-between items-end mb-1.5">
                                                <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">
                                                    {task.status === "running" ? (
                                                        <span className="text-cyan-400 animate-pulse">Scanning...</span>
                                                    ) : (
                                                        task.status
                                                    )}
                                                </span>
                                                <span className="text-[10px] font-mono text-slate-400">{Math.floor(task.progress)}%</span>
                                            </div>
                                            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full transition-all duration-300 ease-out rounded-full ${getStatusBg(task.status)} ${task.status === "running" ? "shadow-[0_0_10px_rgba(6,182,212,0.5)]" : ""
                                                        }`}
                                                    style={{ width: `${task.progress}%` }}
                                                />
                                            </div>
                                        </div>

                                        <div className="w-[60px] flex justify-end gap-2">
                                            {task.score !== null ? (
                                                <>
                                                    <div
                                                        className={`px-2 py-1 rounded text-[11px] font-mono font-bold border ${task.score >= 80
                                                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                                                : task.score >= 60
                                                                    ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                                                    : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                                                            }`}
                                                    >
                                                        {task.score}
                                                    </div>
                                                    <button
                                                        onClick={() => handleSolutionClick(task)}
                                                        className="text-cyan-400 hover:text-cyan-300"
                                                        title="AI Solution"
                                                    >
                                                        <Info size={16} />
                                                    </button>
                                                </>
                                            ) : (
                                                <div className="text-[10px] text-slate-600 font-mono">--</div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Action buttons row */}
                        {completedTasks.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-white/5 flex justify-end gap-3">
                                <button
                                    onClick={() => setShowDetailModal(true)}
                                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                                >
                                    <Search size={14} /> View Details
                                </button>
                                <button
                                    onClick={handlePrintReport}
                                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                                >
                                    <Printer size={14} /> Print Report
                                </button>
                                <button
                                    onClick={() => setShowInviteModal(true)}
                                    className="px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/30 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                                >
                                    <Send size={14} /> Invite
                                </button>
                            </div>
                        )}
                    </div>

                    {/* HACKER TERMINAL & BLACKLIST (Split View) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* TERMINAL LOGS */}
                        <div className="bg-[#050505] border border-white/10 rounded-3xl overflow-hidden flex flex-col h-[300px] shadow-2xl relative">
                            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

                            <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/[0.02]">
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                                </div>
                                <span className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">Live Console</span>
                                <Wifi size={12} className="text-slate-600" />
                            </div>

                            <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar font-mono text-[11px]">
                                {logs.length === 0 ? (
                                    <div className="text-slate-600 h-full flex flex-col items-center justify-center gap-3 opacity-50">
                                        <Terminal size={24} strokeWidth={1} />
                                        <span className="tracking-widest uppercase">Awaiting Commands...</span>
                                    </div>
                                ) : (
                                    logs.map((log, idx) => (
                                        <div key={idx} className="flex gap-3 leading-relaxed">
                                            <span className="text-slate-600 shrink-0">[{log.time}]</span>
                                            <span
                                                className={`
                          ${log.type === "error" ? "text-rose-400 drop-shadow-[0_0_5px_rgba(251,113,133,0.5)]" : ""}
                          ${log.type === "success" ? "text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.5)]" : ""}
                          ${log.type === "warning" ? "text-amber-400" : ""}
                          ${log.type === "info" ? "text-cyan-300" : "text-slate-300"}
                        `}
                                            >
                                                {log.message}
                                            </span>
                                        </div>
                                    ))
                                )}
                                <div ref={logsEndRef} />
                            </div>
                            {isScanning && (
                                <div className="px-4 py-2 border-t border-white/5 text-cyan-500 font-mono text-[10px] flex items-center gap-2 bg-cyan-500/5">
                                    <RefreshCw size={10} className="animate-spin" /> <span className="animate-pulse">Fetching payload...</span>
                                </div>
                            )}
                        </div>

                        {/* REPUTATION ENGINE (BLACKLIST) */}
                        <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-6 backdrop-blur-2xl flex flex-col h-[300px]">
                            <h3 className="font-bold text-white text-xs uppercase tracking-[0.15em] mb-4 flex items-center gap-2">
                                <ShieldAlert size={16} className="text-rose-500" /> Reputation Check (Blacklist)
                            </h3>

                            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
                                <div className="space-y-3">
                                    {BLACKLIST_DUMMY_DATA.map((item, idx) => (
                                        <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-xl p-3 hover:bg-slate-800/80 transition-colors">
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="flex items-center gap-2">
                                                    {item.status === "Clean" ? (
                                                        <CheckCircle2 size={14} className="text-emerald-500" />
                                                    ) : (
                                                        <XCircle size={14} className="text-rose-500" />
                                                    )}
                                                    <span className="text-xs font-bold text-white">{item.provider}</span>
                                                </div>
                                                <span
                                                    className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest border ${item.status === "Clean"
                                                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                                            : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                                                        }`}
                                                >
                                                    {item.status}
                                                </span>
                                            </div>
                                            <p className="text-[10px] text-slate-400 mb-2">
                                                Karan (Reason): <span className="text-slate-300">{item.reason}</span>
                                            </p>
                                            <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 pt-2 border-t border-slate-800">
                                                <span>TTL: {item.ttl}</span>
                                                <span>Latency: {item.responseTime}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* DETAIL MODAL */}
            {showDetailModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
                    <div className="bg-[#0f172a] w-full max-w-4xl max-h-[80vh] overflow-y-auto rounded-3xl shadow-2xl border border-white/10">
                        <div className="sticky top-0 bg-[#0f172a] border-b border-white/10 p-6 flex justify-between items-center">
                            <h3 className="text-xl font-black text-white">Scan Results: {targetUrl || customUrl}</h3>
                            <button onClick={() => setShowDetailModal(false)} className="p-2 hover:bg-slate-800 rounded-xl">
                                <X size={20} className="text-slate-400" />
                            </button>
                        </div>
                        <div className="p-6">
                            <table className="w-full text-sm">
                                <thead className="bg-slate-800/50 text-xs uppercase">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-slate-400">Severity</th>
                                        <th className="px-4 py-2 text-left text-slate-400">Test Name</th>
                                        <th className="px-4 py-2 text-left text-slate-400">Description</th>
                                        <th className="px-4 py-2 text-center text-slate-400">Score</th>
                                        <th className="px-4 py-2 text-center text-slate-400">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800">
                                    {completedTasks.map((task) => (
                                        <tr key={task.id}>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${task.severity === "Low"
                                                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                                            : task.severity === "Medium"
                                                                ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                                                : task.severity === "High"
                                                                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                                                    : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                                                        }`}
                                                >
                                                    {task.severity}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 font-medium text-white">{task.label}</td>
                                            <td className="px-4 py-3 text-slate-400">{task.description}</td>
                                            <td className="px-4 py-3 text-center font-mono text-white">{task.score}</td>
                                            <td className="px-4 py-3 text-center">
                                                <button
                                                    onClick={() => {
                                                        setShowDetailModal(false);
                                                        handleSolutionClick(task);
                                                    }}
                                                    className="text-cyan-400 hover:text-cyan-300 text-xs font-bold uppercase"
                                                >
                                                    <Info size={14} className="inline mr-1" />
                                                    Solution
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* SOLUTION MODAL */}
            {showSolutionModal && selectedTest && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
                    <div className="bg-[#0f172a] w-full max-w-3xl max-h-[80vh] overflow-y-auto rounded-3xl shadow-2xl border border-white/10 p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-black text-white">AI Solution: {selectedTest.label}</h3>
                            <button onClick={() => setShowSolutionModal(false)} className="p-1 hover:bg-slate-800 rounded-lg">
                                <X size={20} className="text-slate-400" />
                            </button>
                        </div>
                        <div className="prose prose-invert max-w-none">
                            {isGeneratingSolution ? (
                                <div className="flex items-center justify-center py-12">
                                    <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                                    <span className="ml-3 text-sm text-slate-400">Generating solution...</span>
                                </div>
                            ) : (
                                <div dangerouslySetInnerHTML={{ __html: solutionContent }} />
                            )}
                        </div>
                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                onClick={() => window.print()}
                                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold uppercase flex items-center gap-2"
                            >
                                <Printer size={14} /> Print
                            </button>
                            <button
                                onClick={() => generateSolution(selectedTest)}
                                disabled={isGeneratingSolution}
                                className="px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/30 rounded-lg text-xs font-bold uppercase flex items-center gap-2 disabled:opacity-50"
                            >
                                <RefreshCw size={14} className={isGeneratingSolution ? "animate-spin" : ""} /> Regenerate
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* INVITE MODAL */}
            {showInviteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
                    <div className="bg-[#0f172a] w-full max-w-md rounded-3xl shadow-2xl border border-white/10 p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-black text-white">Invite IT Support</h3>
                            <button onClick={() => setShowInviteModal(false)} className="p-1 hover:bg-slate-800 rounded-lg">
                                <X size={20} className="text-slate-400" />
                            </button>
                        </div>
                        <p className="text-xs text-slate-400 mb-6">Send an invitation to view this scan result.</p>

                        <div className="space-y-4">
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">
                                    Email Address <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    value={inviteEmail}
                                    onChange={(e) => setInviteEmail(e.target.value)}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                                    placeholder="tech@example.com"
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">
                                    Name <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={inviteName}
                                    onChange={(e) => setInviteName(e.target.value)}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Access Duration</label>
                                <div className="flex gap-2">
                                    {["48", "96", "144"].map((hours) => (
                                        <button
                                            key={hours}
                                            onClick={() => setAccessDuration(hours)}
                                            className={`px-4 py-2 rounded-xl text-xs font-bold ${accessDuration === hours
                                                    ? "bg-cyan-500 text-white"
                                                    : "bg-slate-800 text-slate-400 hover:bg-slate-700"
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
                                    className="rounded border-slate-600 bg-slate-800 text-cyan-500 focus:ring-cyan-500"
                                />
                                <label htmlFor="confirmInvite" className="text-xs text-slate-400">
                                    I confirm that I want to share this scan result.
                                </label>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                onClick={() => setShowInviteModal(false)}
                                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold uppercase"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSendInvite}
                                disabled={!confirmChecked}
                                className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg text-xs font-bold uppercase flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send size={14} /> Send Invitation
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* BOTTOM SECTION: DETAILED RESULTS TABLE */}
{completedTasks.length > 0 && (
  <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-6 backdrop-blur-2xl shadow-xl mt-8 transition-all duration-500">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-bold text-white text-sm uppercase tracking-[0.15em] flex items-center gap-2">
        <FileText size={16} className="text-cyan-500" /> Detailed Scan Findings
      </h3>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-mono text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-white/5">
          {completedTasks.length} Vulnerabilities Found
        </span>
        <button
          onClick={() => setShowDetailModal(true)}
          className="text-cyan-400 hover:text-cyan-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1"
        >
          <Search size={12} /> Expand View
        </button>
      </div>
    </div>

    <div className="overflow-x-auto custom-scrollbar">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-900/50 border-b border-slate-800">
          <tr className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <th className="px-4 py-3 w-[10%]">Severity</th>
            <th className="px-4 py-3 w-[20%]">Test Name</th>
            <th className="px-4 py-3 w-[45%]">Description</th>
            <th className="px-4 py-3 w-[10%] text-center">Score</th>
            <th className="px-4 py-3 w-[15%] text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {completedTasks.map((task) => (
            <tr
              key={task.id}
              className="group hover:bg-slate-800/30 transition-colors duration-200"
            >
              {/* Severity Badge */}
              <td className="px-4 py-3">
                <span
                  className={`inline-flex px-2 py-1 rounded text-[10px] font-bold uppercase border ${
                    task.severity === "Low"
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      : task.severity === "Medium"
                      ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                      : task.severity === "High"
                      ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                      : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                  }`}
                >
                  {task.severity}
                </span>
              </td>

              {/* Test Name */}
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <task.icon size={14} className="text-slate-500" />
                  <span className="font-medium text-white">{task.label}</span>
                </div>
              </td>

              {/* Description */}
              <td className="px-4 py-3">
                <p className="text-slate-400 text-xs line-clamp-2">{task.description}</p>
              </td>

              {/* Score */}
              <td className="px-4 py-3 text-center">
                <span
                  className={`font-mono font-bold text-sm ${
                    task.score && task.score >= 80
                      ? "text-emerald-400"
                      : task.score && task.score >= 60
                      ? "text-amber-400"
                      : "text-rose-400"
                  }`}
                >
                  {task.score}
                </span>
              </td>

              {/* Actions */}
              <td className="px-4 py-3 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleSolutionClick(task)}
                    className="p-1.5 hover:bg-cyan-500/10 rounded-lg text-cyan-400 hover:text-cyan-300 transition-colors"
                    title="View AI Solution"
                  >
                    <Info size={16} />
                  </button>
                  <button
                    onClick={() => {
                      // Optional: Expand row to show raw JSON
                      console.log(task.jsonResult);
                    }}
                    className="p-1.5 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-slate-300 transition-colors"
                    title="View Raw Data"
                  >
                    <ChevronDown size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Summary Footer */}
    <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500">
      <div className="flex items-center gap-4">
        <span>
          Critical: <span className="text-rose-400 font-bold">{completedTasks.filter(t => t.severity === 'Critical').length}</span>
        </span>
        <span>
          High: <span className="text-amber-400 font-bold">{completedTasks.filter(t => t.severity === 'High').length}</span>
        </span>
        <span>
          Medium: <span className="text-blue-400 font-bold">{completedTasks.filter(t => t.severity === 'Medium').length}</span>
        </span>
        <span>
          Low: <span className="text-emerald-400 font-bold">{completedTasks.filter(t => t.severity === 'Low').length}</span>
        </span>
      </div>
      <button
        onClick={handlePrintReport}
        className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300"
      >
        <Printer size={12} /> Print Full Report
      </button>
    </div>
  </div>
)}
</main>
            <style dangerouslySetInnerHTML={{
                __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; height: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(56, 189, 248, 0.2); border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(56, 189, 248, 0.5); }
        
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        @keyframes radarSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}} />
        </div>
    );
}