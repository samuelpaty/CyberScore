"use client";

import React, { useState, useEffect, useReducer } from "react";
import {
    User,
    Shield,
    Globe,
    HardDrive,
    AlertCircle,
    GraduationCap,
    FileCheck,
    Plus,
    Trash2,
    Edit3,
    Upload,
    Download,
    Check,
    Info,
    ChevronRight,
    Camera,
    Briefcase,
    Network,
    Database,
    Mail,
    Phone,
    Building,
    MapPin,
    Search,
    Bell,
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
    Percent,
    File,
    Radio,
    CheckCircle,
} from "lucide-react";
import Sidebar from "@/components/sidebar";
import AppHeader from "@/components/appHeader";
import CompanyHeader from "@/components/companyHeader";

// --- TYPES ------------------------------------------------------------------
type TabType =
    | "Basic"
    | "DigitalAssets"
    | "Infrastructure"
    | "Incidents"
    | "Trainings"
    | "Insurance";

interface AddressUnit {
    id: string;
    address: string;
}

interface DigitalAsset {
    id: string;
    addressUnitId: string;
    organizationName: string;
    assetName: string;
    businessUnitId: string;
    riskScenario: string;
    estimatedValue: number;
    // Data Assets
    dataTypes: string[];
    dataSensitivity: string;
    storageLocation: string;
    backupFrequency: string;
    // Systems & Infrastructure
    softwareTypes: string[];
    criticalitySystem: string;
    securityControls: string;
    // Intellectual Property
    ipTypes: string[];
    ipEstimatedValue: number;
    protectionMechanisms: string;
    // Operational Assets
    operationalAssets: string[];
    operationalDependency: string;
    downtimeTolerance: string;
    // Miscellaneous
    miscellaneousAssets: string[];
    accessControls: string;
    thirdPartyRisks: string;
}

interface Incident {
    id: string;
    attackTypeId: string;
    incidentDate: string;
    historicalAssetAmount: number;
    primaryLossAmount: number;
    primaryLossPercentage: number;
    secondaryLossAmount: number;
    description: string;
}

interface Training {
    id: string;
    name: string;
    description: string;
    attackTypeId: string;
    amount: number;
    participants: number;
    completed: number;
    startDate: string;
    endDate: string;
    files: File[];
}

interface InsurancePolicy {
    id: string;
    policyNumber: string;
    insurerName: string;
    effectiveDate: string;
    expirationDate: string;
    policyStatusId: string;
    coverageLimit: number;
    deductible: number;
    coveredRisks: string[];
    exclusions: string;
    incidentLimit: number;
    annualPremium: number;
    securityRequirements: string;
    isDamageReported: boolean;
    claimsContact: string;
}

// --- REUSABLE UI COMPONENTS --------------------------------------------------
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

const MultiSelect = ({
    options,
    selected,
    onChange,
    placeholder = "Select...",
}: {
    options: { value: string; label: string }[];
    selected: string[];
    onChange: (selected: string[]) => void;
    placeholder?: string;
}) => {
    const [open, setOpen] = useState(false);

    const toggleOption = (value: string) => {
        if (selected.includes(value)) {
            onChange(selected.filter((v) => v !== value));
        } else {
            onChange([...selected, value]);
        }
    };

    return (
        <div className="relative">
            <div
                onClick={() => setOpen(!open)}
                className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-sm cursor-pointer flex justify-between items-center min-h-[46px]"
            >
                <div className="flex flex-wrap gap-1">
                    {selected.length === 0 ? (
                        <span className="text-slate-400">{placeholder}</span>
                    ) : (
                        selected.map((val) => (
                            <span
                                key={val}
                                className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md text-xs font-medium"
                            >
                                {options.find((o) => o.value === val)?.label || val}
                            </span>
                        ))
                    )}
                </div>
                <ChevronDown size={16} className="text-slate-400 ml-2" />
            </div>
            {open && (
                <div className="absolute z-50 mt-1 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl shadow-lg max-h-60 overflow-auto">
                    {options.map((opt) => (
                        <label
                            key={opt.value}
                            className="flex items-center gap-2 px-4 py-2 text-sm cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            <input
                                type="checkbox"
                                checked={selected.includes(opt.value)}
                                onChange={() => toggleOption(opt.value)}
                                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                            />
                            {opt.label}
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
};

const RadioGroup = ({
    options,
    value,
    onChange,
    name,
}: {
    options: { value: string; label: string }[];
    value: string;
    onChange: (value: string) => void;
    name: string;
}) => (
    <div className="flex gap-4">
        {options.map((opt) => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                <input
                    type="radio"
                    name={name}
                    value={opt.value}
                    checked={value === opt.value}
                    onChange={(e) => onChange(e.target.value)}
                    className="text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {opt.label}
                </span>
            </label>
        ))}
    </div>
);

const FileUpload = ({
    onChange,
    multiple = false,
    accept,
}: {
    onChange: (files: FileList | null) => void;
    multiple?: boolean;
    accept?: string;
}) => {
    const [dragActive, setDragActive] = useState(false);
    const inputRef = React.useRef<HTMLInputElement>(null);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onChange(e.dataTransfer.files);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.files);
    };

    return (
        <div
            className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-colors ${dragActive
                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                : "border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-900/30"
                }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
        >
            <input
                ref={inputRef}
                type="file"
                multiple={multiple}
                accept={accept}
                onChange={handleChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <Upload className="mx-auto text-slate-400 mb-2" size={24} />
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Drag & drop or click to upload
            </p>
            {accept && (
                <p className="text-[10px] text-slate-400 mt-1">Accepted: {accept}</p>
            )}
        </div>
    );
};

const SectionHeader = ({
    title,
    description,
}: {
    title: string;
    description: string;
}) => (
    <div className="mb-8">
        <h3 className="text-2xl font-black tracking-tighter dark:text-white mb-1">
            {title}
        </h3>
        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
            {description}
        </p>
    </div>
);

const ActionButton = ({
    children,
    onClick,
    variant = "primary",
    icon: Icon,
    className = "",
}: {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "success" | "danger";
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
    };

    return (
        <button
            onClick={onClick}
            className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${themes[variant]} ${className}`}
        >
            {Icon && <Icon size={16} />}
            {children}
        </button>
    );
};

const AssetCategory = ({
    icon,
    title,
    children,
}: {
    icon: React.ReactNode;
    title: string;
    children: React.ReactNode;
}) => (
    <div className="space-y-5 p-5 border border-slate-100 dark:border-white/5 rounded-2xl bg-white/50 dark:bg-slate-800/20 shadow-sm">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-50 dark:border-white/5">
            <span className="p-1.5 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 shadow-sm">
                {icon}
            </span>
            <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200 tracking-tight">
                {title}
            </h4>
        </div>
        <div className="space-y-4">{children}</div>
    </div>
);

// --- MAIN COMPONENT ----------------------------------------------------------
export default function UserProfileMain() {
    const [activeTab, setActiveTab] = useState<TabType>("Basic");
    const [profilePercent, setProfilePercent] = useState(69);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => setIsClient(true), []);

    if (!isClient) return null;

    const tabs: { id: TabType; label: string; icon: any }[] = [
        { id: "Basic", label: "Basisdaten", icon: User },
        { id: "DigitalAssets", label: "Digitale Assets", icon: Globe },
        { id: "Infrastructure", label: "Infrastruktur", icon: HardDrive },
        { id: "Incidents", label: "Sicherheitsvorfälle", icon: AlertCircle },
        { id: "Trainings", label: "Schulungen", icon: GraduationCap },
        { id: "Insurance", label: "Cyber-Versicherung", icon: FileCheck },
    ];

    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-[#06090f] text-slate-900 dark:text-slate-200 transition-colors duration-500 overflow-hidden font-sans selection:bg-blue-500/30">
            {/* BACKGROUND EFFECTS */}
            <div className="fixed top-0 right-0 w-[50vw] h-[50vh] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="fixed bottom-0 left-0 w-[40vw] h-[40vh] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />
            <Sidebar />
<main className="ml-64 flex-1 flex flex-col pl-5 overflow-y-auto relative">
            {/* HEADER BAR */}
                <CompanyHeader />
            <div className=" max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                
                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-2">
                            <Zap size={14} className="animate-pulse" />
                            Operational Console
                        </div>
                        <h2 className="text-4xl font-black tracking-tighter dark:text-white">
                            Benutzerprofil
                        </h2>
                    </div>

                    <div className="bg-white dark:bg-[#0d1117] p-5 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-2xl flex items-center gap-8 min-w-[340px] group transition-all hover:border-blue-500/30">
                        <div className="flex-1">
                            <div className="flex justify-between items-center mb-2.5">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                                    Profil-Vollständigkeit
                                </span>
                                <span className="text-sm font-black text-blue-500">
                                    {profilePercent}%
                                </span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                                <div
                                    className="bg-gradient-to-r from-blue-600 to-indigo-400 h-full rounded-full shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-all duration-1000 ease-out"
                                    style={{ width: `${profilePercent}%` }}
                                />
                            </div>
                        </div>
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                            <ShieldCheck size={24} />
                        </div>
                    </div>
                </div>

                {/* TABS */}
                <div className="flex flex-wrap gap-2 bg-white dark:bg-slate-900/30 p-2 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-sm backdrop-blur-xl">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
              flex items-center gap-2.5 px-6 py-3.5 rounded-[1.5rem] text-[11px] font-black uppercase tracking-[0.1em] transition-all
              ${activeTab === tab.id
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                                }
            `}
                        >
                            <tab.icon
                                size={16}
                                className={activeTab === tab.id ? "animate-pulse" : ""}
                            />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* CONTENT */}
                <div className="bg-white dark:bg-[#0d1117]/80 backdrop-blur-3xl border border-slate-200 dark:border-white/5 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
                    <div className="relative z-10">
                        {activeTab === "Basic" && <BasicInfoSection />}
                        {activeTab === "DigitalAssets" && <DigitalAssetsSection />}
                        {activeTab === "Infrastructure" && <InfrastructureSection />}
                        {activeTab === "Incidents" && <IncidentSection />}
                        {activeTab === "Trainings" && <TrainingSection />}
                        {activeTab === "Insurance" && <InsuranceSection />}
                    </div>
                </div>
            </div>
            </main>
        </div>

    );
}

// --- BASIC INFO SECTION ------------------------------------------------------
function BasicInfoSection() {
    const [formData, setFormData] = useState({
        firstName: "Felix",
        lastName: "Mustermann",
        email: "felix@vertriebssoftware24.de",
        phone: "+49 30 1234567",
        companyDomain: "vertriebssoftware24.de",
        sectorId: "retail",
        totalEmployeesRange: "250-499",
        stateId: "bayern",
        cityId: "aichach",
        insurerAccess: true,
        scanReportAccess: false,
    });

    const [addresses, setAddresses] = useState<AddressUnit[]>([
        { id: "1", address: "Hauptstraße 12, 10115 Berlin" },
    ]);
    const [profilePic, setProfilePic] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string>(
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
    );

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSelectChange = (name: string, value: string) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (files: FileList | null) => {
        if (files && files[0]) {
            setProfilePic(files[0]);
            setPreviewUrl(URL.createObjectURL(files[0]));
        }
    };

    const addAddress = () =>
        setAddresses([...addresses, { id: Date.now().toString(), address: "" }]);
    const removeAddress = (id: string) =>
        setAddresses(addresses.filter((a) => a.id !== id));
    const updateAddress = (id: string, value: string) => {
        setAddresses(
            addresses.map((a) => (a.id === id ? { ...a, address: value } : a))
        );
    };

    const handleSave = () => {
        // Production: API call with formData, addresses, profilePic
        console.log("Saving basic info", { formData, addresses, profilePic });
    };

    // Mock data for dropdowns (would come from API)
    const sectors = [
        { value: "retail", label: "Retail" },
        { value: "tech", label: "Technology" },
    ];
    const employeeRanges = [
        { value: "1-49", label: "1-49" },
        { value: "50-249", label: "50-249" },
        { value: "250-499", label: "250-499" },
    ];
    const states = [{ value: "bayern", label: "Bayern" }];
    const cities = [
        { value: "aichach", label: "Aichach" },
        { value: "berlin", label: "Berlin" },
    ];

    return (
        <div className="space-y-10">
            <SectionHeader
                title="Allgemeine Informationen"
                description="Stammdaten und Zugriffskontrolle Ihrer Organisation"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left Column: Avatar & Toggles */}
                <div className="lg:col-span-4 flex flex-col items-center">
                    <div className="relative group cursor-pointer mb-6">
                        <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-10 group-hover:opacity-20 transition-opacity rounded-full" />
                        <div className="relative w-48 h-48 rounded-[3rem] bg-white dark:bg-slate-800 border-4 border-slate-100 dark:border-slate-900 shadow-2xl overflow-hidden p-2">
                            <img
                                src={previewUrl}
                                className="w-full h-full rounded-[2.5rem] object-cover"
                                alt="Profile"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Camera className="text-white" size={32} />
                            </div>
                            <input
                                type="file"
                                accept="image/png, image/jpeg, image/jpg"
                                onChange={(e) => handleFileChange(e.target.files)}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                        </div>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">
                        Letzter Login: Heute, 08:32
                    </p>

                    <div className="w-full space-y-4">
                        <div className="p-5 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-100 dark:border-white/5">
                            <FormLabel info="Versicherer können anonymisierte Berichte sehen">
                                Versicherer-Zugriff
                            </FormLabel>
                            <label className="flex items-center gap-3 cursor-pointer group mt-2">
                                <div className="relative w-12 h-6 bg-slate-200 dark:bg-slate-800 rounded-full transition-colors group-has-[:checked]:bg-blue-600">
                                    <input
                                        type="checkbox"
                                        name="insurerAccess"
                                        checked={formData.insurerAccess}
                                        onChange={handleInputChange}
                                        className="sr-only peer"
                                    />
                                    <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-6" />
                                </div>
                                <span className="text-sm font-bold dark:text-slate-300">
                                    {formData.insurerAccess ? "Aktiviert" : "Deaktiviert"}
                                </span>
                            </label>
                        </div>

                        <div className="p-5 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-100 dark:border-white/5">
                            <FormLabel info="Scan-Ergebnisse werden geteilt">
                                Bericht-Freigabe
                            </FormLabel>
                            <label className="flex items-center gap-3 cursor-pointer group mt-2">
                                <div className="relative w-12 h-6 bg-slate-200 dark:bg-slate-800 rounded-full transition-colors group-has-[:checked]:bg-blue-600">
                                    <input
                                        type="checkbox"
                                        name="scanReportAccess"
                                        checked={formData.scanReportAccess}
                                        onChange={handleInputChange}
                                        className="sr-only peer"
                                    />
                                    <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-6" />
                                </div>
                                <span className="text-sm font-bold dark:text-slate-300">
                                    {formData.scanReportAccess ? "Aktiviert" : "Deaktiviert"}
                                </span>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Right Column: Form Fields */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <FormLabel required>Vorname</FormLabel>
                            <Input
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleInputChange}
                                placeholder="Felix"
                            />
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Nachname</FormLabel>
                            <Input
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleInputChange}
                                placeholder="Mustermann"
                            />
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>E-Mail Adresse</FormLabel>
                            <div className="relative">
                                <Input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="pl-10"
                                />
                                <Mail
                                    size={16}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Telefon</FormLabel>
                            <div className="relative">
                                <Input
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="pl-10"
                                />
                                <Phone
                                    size={16}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                            </div>
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <FormLabel required>Unternehmensdomäne</FormLabel>
                            <div className="relative">
                                <Input
                                    name="companyDomain"
                                    value={formData.companyDomain}
                                    readOnly
                                    className="pl-10 opacity-70 bg-slate-50 cursor-not-allowed"
                                />
                                <Globe
                                    size={16}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                            </div>
                        </div>

                        {/* Industry */}
                        <div className="space-y-2">
                            <FormLabel required>Branche</FormLabel>
                            <Select
                                value={formData.sectorId}
                                onChange={(v) => handleSelectChange("sectorId", v)}
                            >
                                {sectors.map((s) => (
                                    <option key={s.value} value={s.value}>
                                        {s.label}
                                    </option>
                                ))}
                            </Select>
                        </div>

                        {/* Employees */}
                        <div className="space-y-2">
                            <FormLabel required>Anzahl Mitarbeiter</FormLabel>
                            <Select
                                value={formData.totalEmployeesRange}
                                onChange={(v) => handleSelectChange("totalEmployeesRange", v)}
                            >
                                {employeeRanges.map((r) => (
                                    <option key={r.value} value={r.value}>
                                        {r.label}
                                    </option>
                                ))}
                            </Select>
                        </div>

                        {/* State */}
                        <div className="space-y-2">
                            <FormLabel required>Bundesland</FormLabel>
                            <Select
                                value={formData.stateId}
                                onChange={(v) => handleSelectChange("stateId", v)}
                            >
                                {states.map((s) => (
                                    <option key={s.value} value={s.value}>
                                        {s.label}
                                    </option>
                                ))}
                            </Select>
                        </div>

                        {/* City */}
                        <div className="space-y-2">
                            <FormLabel required>Stadt</FormLabel>
                            <Select
                                value={formData.cityId}
                                onChange={(v) => handleSelectChange("cityId", v)}
                            >
                                {cities.map((c) => (
                                    <option key={c.value} value={c.value}>
                                        {c.label}
                                    </option>
                                ))}
                            </Select>
                        </div>
                    </div>

                    {/* Address Repeater */}
                    <div className="pt-8 border-t border-slate-100 dark:border-white/5 space-y-6">
                        <h4 className="text-sm font-black uppercase tracking-widest text-slate-400">
                            Adress-Einheiten
                        </h4>
                        <div className="space-y-3">
                            {addresses.map((addr, idx) => (
                                <div
                                    key={addr.id}
                                    className="flex items-center gap-3 animate-in fade-in slide-in-from-left-4 duration-300"
                                >
                                    <div className="flex-1 relative">
                                        <Input
                                            value={addr.address}
                                            onChange={(e) => updateAddress(addr.id, e.target.value)}
                                            placeholder="Geben Sie eine Adresse ein..."
                                            className="pl-10"
                                        />
                                        <MapPin
                                            size={16}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                    </div>
                                    {idx > 0 && (
                                        <button
                                            onClick={() => removeAddress(addr.id)}
                                            className="p-3 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-colors"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    )}
                                </div>
                            ))}
                            <button
                                onClick={addAddress}
                                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-500 hover:text-blue-600 transition-colors py-2"
                            >
                                <Plus size={14} /> Weitere Adresse hinzufügen
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-end pt-8 border-t border-slate-100 dark:border-white/5 gap-4">
                <ActionButton variant="secondary">Abbrechen</ActionButton>
                <ActionButton icon={Save} onClick={handleSave}>
                    Profil Speichern
                </ActionButton>
            </div>
        </div>
    );
}

// --- DIGITAL ASSETS SECTION --------------------------------------------------
function DigitalAssetsSection() {
    const [showForm, setShowForm] = useState(false);
    const [assets, setAssets] = useState<DigitalAsset[]>([]);
    const [currentAsset, setCurrentAsset] = useState<DigitalAsset>({
        id: "",
        addressUnitId: "",
        organizationName: "ACME Corp",
        assetName: "",
        businessUnitId: "",
        riskScenario: "",
        estimatedValue: 0,
        dataTypes: [],
        dataSensitivity: "",
        storageLocation: "",
        backupFrequency: "",
        softwareTypes: [],
        criticalitySystem: "",
        securityControls: "",
        ipTypes: [],
        ipEstimatedValue: 0,
        protectionMechanisms: "",
        operationalAssets: [],
        operationalDependency: "",
        downtimeTolerance: "",
        miscellaneousAssets: [],
        accessControls: "",
        thirdPartyRisks: "",
    });

    // Mock options
    const addressUnits = [{ value: "1", label: "Berlin HQ" }];
    const businessUnits = [
        { value: "sales", label: "Sales" },
        { value: "it", label: "IT" },
    ];
    const dataTypeOptions = [
        { value: "pii", label: "PII" },
        { value: "financial", label: "Financial" },
    ];
    const sensitivityOptions = ["Low", "Medium", "High"];
    const storageOptions = ["On-Premise", "Cloud"];
    const backupOptions = ["Daily", "Weekly", "Monthly"];
    const softwareOptions = [
        { value: "erp", label: "ERP" },
        { value: "crm", label: "CRM" },
    ];
    const ipTypeOptions = [
        { value: "patent", label: "Patent" },
        { value: "copyright", label: "Copyright" },
    ];
    const operationalAssetOptions = [
        { value: "servers", label: "Servers" },
        { value: "machines", label: "Industrial Machines" },
    ];
    const dependencyOptions = ["Low", "Medium", "High"];
    const downtimeOptions = ["<1 Hour", "1-6 Hours"];
    const miscOptions = [
        { value: "furniture", label: "Furniture" },
        { value: "vehicles", label: "Vehicles" },
    ];
    const accessControlOptions = ["Strong", "Moderate"];

    const handleSave = () => {
        if (currentAsset.id) {
            setAssets(assets.map((a) => (a.id === currentAsset.id ? currentAsset : a)));
        } else {
            setAssets([...assets, { ...currentAsset, id: Date.now().toString() }]);
        }
        setShowForm(false);
        resetForm();
    };

    const resetForm = () => {
        setCurrentAsset({
            id: "",
            addressUnitId: "",
            organizationName: "ACME Corp",
            assetName: "",
            businessUnitId: "",
            riskScenario: "",
            estimatedValue: 0,
            dataTypes: [],
            dataSensitivity: "",
            storageLocation: "",
            backupFrequency: "",
            softwareTypes: [],
            criticalitySystem: "",
            securityControls: "",
            ipTypes: [],
            ipEstimatedValue: 0,
            protectionMechanisms: "",
            operationalAssets: [],
            operationalDependency: "",
            downtimeTolerance: "",
            miscellaneousAssets: [],
            accessControls: "",
            thirdPartyRisks: "",
        });
    };

    return (
        <div className="space-y-10">
            <SectionHeader
                title="Digitale Assets"
                description="Schutzbedarfsanalyse Ihrer geschäftskritischen Werte"
            />
            <div className="flex justify-end">
                <ActionButton icon={Plus} onClick={() => setShowForm(true)}>
                    Asset Hinzufügen
                </ActionButton>
            </div>

            {showForm && (
                <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 rounded-2xl shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/5">
                        <h3 className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
                            <Box className="w-4 h-4 text-blue-500" />
                            Allgemeine Asset-Informationen
                        </h3>
                    </div>

                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <FormLabel required>Adress-Einheit</FormLabel>
                            <Select
                                value={currentAsset.addressUnitId}
                                onChange={(v) =>
                                    setCurrentAsset({ ...currentAsset, addressUnitId: v })
                                }
                            >
                                <option value="">Select</option>
                                {addressUnits.map((u) => (
                                    <option key={u.value} value={u.value}>
                                        {u.label}
                                    </option>
                                ))}
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <FormLabel>Organisation</FormLabel>
                            <Input value={currentAsset.organizationName} readOnly />
                        </div>

                        <div className="space-y-2">
                            <FormLabel required>Asset Name / ID</FormLabel>
                            <Input
                                value={currentAsset.assetName}
                                onChange={(e) =>
                                    setCurrentAsset({ ...currentAsset, assetName: e.target.value })
                                }
                                placeholder="z.B. ERP System"
                            />
                        </div>

                        <div className="space-y-2">
                            <FormLabel required>Geschäftsbereich</FormLabel>
                            <Select
                                value={currentAsset.businessUnitId}
                                onChange={(v) =>
                                    setCurrentAsset({ ...currentAsset, businessUnitId: v })
                                }
                            >
                                <option value="">Select</option>
                                {businessUnits.map((u) => (
                                    <option key={u.value} value={u.value}>
                                        {u.label}
                                    </option>
                                ))}
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <FormLabel required>Risiko-Szenario</FormLabel>
                            <Input
                                value={currentAsset.riskScenario}
                                onChange={(e) =>
                                    setCurrentAsset({ ...currentAsset, riskScenario: e.target.value })
                                }
                                placeholder="Angriffsart"
                            />
                        </div>

                        <div className="space-y-2">
                            <FormLabel required>Geschätzter Asset-Wert (€)</FormLabel>
                            <Input
                                type="number"
                                value={currentAsset.estimatedValue}
                                onChange={(e) =>
                                    setCurrentAsset({
                                        ...currentAsset,
                                        estimatedValue: parseFloat(e.target.value) || 0,
                                    })
                                }
                                placeholder="0.00"
                            />
                        </div>
                    </div>

                    {/* Categories */}
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-50/30 dark:bg-transparent border-t border-slate-100 dark:border-white/5">
                        {/* Data Assets */}
                        <AssetCategory icon={<Database className="w-4 h-4" />} title="Daten-Assets">
                            <div className="space-y-2">
                                <FormLabel>Datentyp</FormLabel>
                                <MultiSelect
                                    options={dataTypeOptions}
                                    selected={currentAsset.dataTypes}
                                    onChange={(v) => setCurrentAsset({ ...currentAsset, dataTypes: v })}
                                    placeholder="Wählen..."
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <FormLabel>Sensitivität</FormLabel>
                                    <Select
                                        value={currentAsset.dataSensitivity}
                                        onChange={(v) =>
                                            setCurrentAsset({ ...currentAsset, dataSensitivity: v })
                                        }
                                    >
                                        <option value="">Select</option>
                                        {sensitivityOptions.map((o) => (
                                            <option key={o} value={o}>
                                                {o}
                                            </option>
                                        ))}
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <FormLabel>Speicherort</FormLabel>
                                    <Select
                                        value={currentAsset.storageLocation}
                                        onChange={(v) =>
                                            setCurrentAsset({ ...currentAsset, storageLocation: v })
                                        }
                                    >
                                        <option value="">Select</option>
                                        {storageOptions.map((o) => (
                                            <option key={o} value={o}>
                                                {o}
                                            </option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <FormLabel>Backup-Frequenz</FormLabel>
                                <Select
                                    value={currentAsset.backupFrequency}
                                    onChange={(v) =>
                                        setCurrentAsset({ ...currentAsset, backupFrequency: v })
                                    }
                                >
                                    <option value="">Select</option>
                                    {backupOptions.map((o) => (
                                        <option key={o} value={o}>
                                            {o}
                                        </option>
                                    ))}
                                </Select>
                            </div>
                        </AssetCategory>

                        {/* Systems & Infrastructure */}
                        <AssetCategory
                            icon={<Server className="w-4 h-4" />}
                            title="Systeme & Infrastruktur"
                        >
                            <div className="space-y-2">
                                <FormLabel>Software-Typ</FormLabel>
                                <MultiSelect
                                    options={softwareOptions}
                                    selected={currentAsset.softwareTypes}
                                    onChange={(v) =>
                                        setCurrentAsset({ ...currentAsset, softwareTypes: v })
                                    }
                                />
                            </div>
                            <div className="space-y-2">
                                <FormLabel>Kritikalität</FormLabel>
                                <Select
                                    value={currentAsset.criticalitySystem}
                                    onChange={(v) =>
                                        setCurrentAsset({ ...currentAsset, criticalitySystem: v })
                                    }
                                >
                                    <option value="">Select</option>
                                    {sensitivityOptions.map((o) => (
                                        <option key={o} value={o}>
                                            {o}
                                        </option>
                                    ))}
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <FormLabel>Sicherheitskontrollen</FormLabel>
                                <textarea
                                    className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-sm"
                                    rows={2}
                                    value={currentAsset.securityControls}
                                    onChange={(e) =>
                                        setCurrentAsset({ ...currentAsset, securityControls: e.target.value })
                                    }
                                    placeholder="Firewall, MFA, EDR..."
                                />
                            </div>
                        </AssetCategory>

                        {/* Intellectual Property */}
                        <AssetCategory
                            icon={<Lightbulb className="w-4 h-4" />}
                            title="Geistiges Eigentum"
                        >
                            <div className="space-y-2">
                                <FormLabel>IP-Typ</FormLabel>
                                <MultiSelect
                                    options={ipTypeOptions}
                                    selected={currentAsset.ipTypes}
                                    onChange={(v) => setCurrentAsset({ ...currentAsset, ipTypes: v })}
                                />
                            </div>
                            <div className="space-y-2">
                                <FormLabel>Geschätzter IP-Wert (€)</FormLabel>
                                <Input
                                    type="number"
                                    value={currentAsset.ipEstimatedValue}
                                    onChange={(e) =>
                                        setCurrentAsset({
                                            ...currentAsset,
                                            ipEstimatedValue: parseFloat(e.target.value) || 0,
                                        })
                                    }
                                    placeholder="0.00"
                                />
                            </div>
                            <div className="space-y-2">
                                <FormLabel>Schutzmechanismen</FormLabel>
                                <textarea
                                    className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-sm"
                                    rows={2}
                                    value={currentAsset.protectionMechanisms}
                                    onChange={(e) =>
                                        setCurrentAsset({
                                            ...currentAsset,
                                            protectionMechanisms: e.target.value,
                                        })
                                    }
                                />
                            </div>
                        </AssetCategory>

                        {/* Operational Assets */}
                        <AssetCategory
                            icon={<Activity className="w-4 h-4" />}
                            title="Betriebliche Assets"
                        >
                            <div className="space-y-2">
                                <FormLabel>Betriebliche Assets</FormLabel>
                                <MultiSelect
                                    options={operationalAssetOptions}
                                    selected={currentAsset.operationalAssets}
                                    onChange={(v) =>
                                        setCurrentAsset({ ...currentAsset, operationalAssets: v })
                                    }
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <FormLabel>Abhängigkeit</FormLabel>
                                    <Select
                                        value={currentAsset.operationalDependency}
                                        onChange={(v) =>
                                            setCurrentAsset({ ...currentAsset, operationalDependency: v })
                                        }
                                    >
                                        <option value="">Select</option>
                                        {dependencyOptions.map((o) => (
                                            <option key={o} value={o}>
                                                {o}
                                            </option>
                                        ))}
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <FormLabel>Ausfalltoleranz</FormLabel>
                                    <Select
                                        value={currentAsset.downtimeTolerance}
                                        onChange={(v) =>
                                            setCurrentAsset({ ...currentAsset, downtimeTolerance: v })
                                        }
                                    >
                                        <option value="">Select</option>
                                        {downtimeOptions.map((o) => (
                                            <option key={o} value={o}>
                                                {o}
                                            </option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        </AssetCategory>

                        {/* Miscellaneous */}
                        <div className="md:col-span-2">
                            <AssetCategory
                                icon={<Box className="w-4 h-4" />}
                                title="Sonstiges"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <FormLabel>Sonstige Assets</FormLabel>
                                        <MultiSelect
                                            options={miscOptions}
                                            selected={currentAsset.miscellaneousAssets}
                                            onChange={(v) =>
                                                setCurrentAsset({ ...currentAsset, miscellaneousAssets: v })
                                            }
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <FormLabel>Zugriffskontrollen</FormLabel>
                                        <Select
                                            value={currentAsset.accessControls}
                                            onChange={(v) =>
                                                setCurrentAsset({ ...currentAsset, accessControls: v })
                                            }
                                        >
                                            <option value="">Select</option>
                                            {accessControlOptions.map((o) => (
                                                <option key={o} value={o}>
                                                    {o}
                                                </option>
                                            ))}
                                        </Select>
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <FormLabel>Drittanbieter-Risiken</FormLabel>
                                        <textarea
                                            className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-sm"
                                            rows={3}
                                            value={currentAsset.thirdPartyRisks}
                                            onChange={(e) =>
                                                setCurrentAsset({
                                                    ...currentAsset,
                                                    thirdPartyRisks: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                </div>
                            </AssetCategory>
                        </div>
                    </div>

                    <div className="p-6 flex justify-end bg-slate-50/50 dark:bg-white/5 border-t border-slate-100 dark:border-white/5 gap-3">
                        <ActionButton variant="secondary" onClick={() => setShowForm(false)}>
                            Abbrechen
                        </ActionButton>
                        <ActionButton icon={Save} onClick={handleSave}>
                            Asset Speichern
                        </ActionButton>
                    </div>
                </div>
            )}

            {/* Assets Table */}
            {!showForm && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-emerald-500" />
                            Erfasste Assets
                        </h4>
                        <span className="text-xs text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                            Total: {assets.length} Assets
                        </span>
                    </div>

                    <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                                    <th className="px-6 py-4 font-semibold">Adresse</th>
                                    <th className="px-6 py-4 font-semibold">Asset Name</th>
                                    <th className="px-6 py-4 font-semibold">Wert</th>
                                    <th className="px-6 py-4 font-semibold">IP-Wert</th>
                                    <th className="px-6 py-4 font-semibold text-center">Status</th>
                                    <th className="px-6 py-4 font-semibold text-right">Aktionen</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                                {assets.map((asset) => (
                                    <tr
                                        key={asset.id}
                                        className="hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors"
                                    >
                                        <td className="px-6 py-4 text-sm font-medium">
                                            {addressUnits.find((u) => u.value === asset.addressUnitId)?.label ||
                                                "—"}
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            <div className="font-semibold text-slate-800 dark:text-slate-200">
                                                {asset.assetName}
                                            </div>
                                            <div className="text-xs text-slate-400">
                                                {asset.businessUnitId} / {asset.criticalitySystem || "—"}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-mono">
                                            €{asset.estimatedValue.toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-sm font-mono">
                                            €{asset.ipEstimatedValue.toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                                                Aktiv
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => {
                                                        setCurrentAsset(asset);
                                                        setShowForm(true);
                                                    }}
                                                    className="p-2 hover:bg-blue-50 dark:hover:bg-blue-500/10 text-blue-600 rounded-lg transition-colors"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        setAssets(assets.filter((a) => a.id !== asset.id))
                                                    }
                                                    className="p-2 hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 rounded-lg transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {assets.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                                            Keine Assets erfasst.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

// --- INFRASTRUCTURE SECTION --------------------------------------------------
function InfrastructureSection() {
    const [selectedCategory, setSelectedCategory] = useState("network");
    const categories = [
        { id: "general", label: "Allgemein" },
        { id: "network", label: "Netzwerk & Cloud" },
        { id: "endpoints", label: "Endpunkte" },
        { id: "backup", label: "Backup & Disaster" },
    ];

    // Mock questions per category
    const questions = {
        network: {
            question: "Welche Cloud-Provider werden genutzt?",
            options: [
                "Amazon Web Services (AWS)",
                "Microsoft Azure",
                "Google Cloud Platform",
                "Hetzner / Private Cloud",
                "On-Premise Server",
                "Andere",
            ],
        },
    };

    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

    return (
        <div className="space-y-10">
            <SectionHeader
                title="IT-Infrastruktur"
                description="Dokumentation der Systemumgebung und Security-Kontrollen"
            />

            {/* Excel Workflow Card */}
            <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500/5 to-blue-600/5 border border-emerald-500/20 rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center gap-10">
                <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12">
                    <FileText size={180} />
                </div>
                <div className="w-20 h-20 bg-emerald-500 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-emerald-500/30 shrink-0">
                    <Upload size={40} />
                </div>
                <div className="flex-1 text-center md:text-left">
                    <h4 className="text-xl font-black dark:text-white mb-2 uppercase tracking-tighter">
                        Excel Workflow Management
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-xl">
                        Automatisieren Sie die Datenerfassung. Laden Sie unsere zertifizierte
                        Vorlage herunter, füllen Sie Ihre Infrastrukturdetails aus und laden
                        Sie das Dokument hier hoch.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 shrink-0 relative z-10">
                    <ActionButton variant="secondary" icon={Download}>
                        Template
                    </ActionButton>
                    <ActionButton variant="success" icon={Upload}>
                        Upload
                    </ActionButton>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6">
                {/* Categories Sidebar */}
                <div className="lg:col-span-3 space-y-1.5">
                    <FormLabel>Kategorien</FormLabel>
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest cursor-pointer transition-all ${selectedCategory === cat.id
                                ? "bg-blue-600 text-white shadow-xl shadow-blue-500/20"
                                : "text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5"
                                }`}
                        >
                            {cat.label}
                        </div>
                    ))}
                </div>

                {/* Question Area */}
                <div className="lg:col-span-9 bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] p-10 border border-slate-100 dark:border-white/5">
                    <div className="flex items-center gap-5 mb-10">
                        <div className="w-12 h-12 bg-blue-600/10 text-blue-500 rounded-2xl flex items-center justify-center font-black text-xl border border-blue-500/20">
                            2
                        </div>
                        <div>
                            <h5 className="text-lg font-black dark:text-white uppercase tracking-tighter leading-tight">
                                {questions.network.question}
                            </h5>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">
                                Multi-Select möglich
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {questions.network.options.map((opt) => (
                            <label
                                key={opt}
                                className="flex items-center justify-between p-6 bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-3xl cursor-pointer hover:border-blue-500 hover:shadow-lg transition-all group"
                            >
                                <span className="text-sm font-bold text-slate-600 dark:text-slate-300 group-hover:text-blue-500 transition-colors">
                                    {opt}
                                </span>
                                <div className="relative w-6 h-6 border-2 border-slate-200 dark:border-slate-800 rounded-lg group-has-[:checked]:bg-blue-600 group-has-[:checked]:border-blue-600 transition-all flex items-center justify-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedOptions.includes(opt)}
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                setSelectedOptions([...selectedOptions, opt]);
                                            } else {
                                                setSelectedOptions(selectedOptions.filter((o) => o !== opt));
                                            }
                                        }}
                                        className="sr-only peer"
                                    />
                                    <Check
                                        size={14}
                                        className="text-white opacity-0 peer-checked:opacity-100 transition-opacity"
                                    />
                                </div>
                            </label>
                        ))}
                    </div>

                    <div className="flex justify-between items-center mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
                        <button className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-2">
                            <ChevronRight size={16} className="rotate-180" /> Zurück
                        </button>
                        <ActionButton icon={ChevronRight} className="flex-row-reverse">
                            Nächste Frage
                        </ActionButton>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- INCIDENT SECTION --------------------------------------------------------
function IncidentSection() {
    const [incidents, setIncidents] = useState<Incident[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [currentIncident, setCurrentIncident] = useState<Incident>({
        id: "",
        attackTypeId: "",
        incidentDate: "",
        historicalAssetAmount: 0,
        primaryLossAmount: 0,
        primaryLossPercentage: 0,
        secondaryLossAmount: 0,
        description: "",
    });

    const attackTypes = [
        { value: "phishing", label: "Phishing" },
        { value: "ransomware", label: "Ransomware" },
    ];

    // Calculate primary loss percentage when amounts change
    useEffect(() => {
        if (currentIncident.historicalAssetAmount > 0) {
            const percentage =
                (currentIncident.primaryLossAmount / currentIncident.historicalAssetAmount) *
                100;
            setCurrentIncident((prev) => ({
                ...prev,
                primaryLossPercentage: Math.min(100, parseFloat(percentage.toFixed(2))),
            }));
        }
    }, [currentIncident.primaryLossAmount, currentIncident.historicalAssetAmount]);

    const handleSave = () => {
        if (currentIncident.id) {
            setIncidents(
                incidents.map((i) => (i.id === currentIncident.id ? currentIncident : i))
            );
        } else {
            setIncidents([...incidents, { ...currentIncident, id: Date.now().toString() }]);
        }
        setShowForm(false);
        resetForm();
    };

    const resetForm = () => {
        setCurrentIncident({
            id: "",
            attackTypeId: "",
            incidentDate: new Date().toISOString().split("T")[0],
            historicalAssetAmount: 0,
            primaryLossAmount: 0,
            primaryLossPercentage: 0,
            secondaryLossAmount: 0,
            description: "",
        });
    };

    return (
        <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <SectionHeader
                    title="Sicherheitsvorfälle"
                    description="Historie der registrierten Angriffe und Anomalien"
                />
                <ActionButton icon={Plus} onClick={() => setShowForm(true)}>
                    Vorfall Melden
                </ActionButton>
            </div>

            {showForm ? (
                <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 rounded-2xl p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <FormLabel required>Angriffstyp</FormLabel>
                            <Select
                                value={currentIncident.attackTypeId}
                                onChange={(v) =>
                                    setCurrentIncident({ ...currentIncident, attackTypeId: v })
                                }
                            >
                                <option value="">Select</option>
                                {attackTypes.map((t) => (
                                    <option key={t.value} value={t.value}>
                                        {t.label}
                                    </option>
                                ))}
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Vorfallsdatum</FormLabel>
                            <Input
                                type="date"
                                value={currentIncident.incidentDate}
                                onChange={(e) =>
                                    setCurrentIncident({ ...currentIncident, incidentDate: e.target.value })
                                }
                            />
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Asset-Wert zum Vorfallszeitpunkt (€)</FormLabel>
                            <Input
                                type="number"
                                value={currentIncident.historicalAssetAmount}
                                onChange={(e) =>
                                    setCurrentIncident({
                                        ...currentIncident,
                                        historicalAssetAmount: parseFloat(e.target.value) || 0,
                                    })
                                }
                            />
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Primärverlust (€)</FormLabel>
                            <Input
                                type="number"
                                value={currentIncident.primaryLossAmount}
                                onChange={(e) =>
                                    setCurrentIncident({
                                        ...currentIncident,
                                        primaryLossAmount: parseFloat(e.target.value) || 0,
                                    })
                                }
                            />
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Primärverlust (%)</FormLabel>
                            <Input
                                type="number"
                                value={currentIncident.primaryLossPercentage}
                                readOnly
                                className="bg-slate-50 cursor-not-allowed"
                            />
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Sekundärverlust (€)</FormLabel>
                            <Input
                                type="number"
                                value={currentIncident.secondaryLossAmount}
                                onChange={(e) =>
                                    setCurrentIncident({
                                        ...currentIncident,
                                        secondaryLossAmount: parseFloat(e.target.value) || 0,
                                    })
                                }
                            />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <FormLabel required>Beschreibung</FormLabel>
                            <textarea
                                className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-sm"
                                rows={3}
                                value={currentIncident.description}
                                onChange={(e) =>
                                    setCurrentIncident({ ...currentIncident, description: e.target.value })
                                }
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-white/5">
                        <ActionButton variant="secondary" onClick={() => setShowForm(false)}>
                            Abbrechen
                        </ActionButton>
                        <ActionButton icon={Save} onClick={handleSave}>
                            Vorfall Speichern
                        </ActionButton>
                    </div>
                </div>
            ) : incidents.length === 0 ? (
                <div className="p-20 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[3rem]">
                    <div className="w-20 h-20 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6">
                        <AlertTriangle size={32} className="text-slate-300 dark:text-slate-700" />
                    </div>
                    <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-2">
                        Keine Sicherheitsvorfälle gefunden
                    </p>
                    <p className="text-xs text-slate-500 font-medium mb-8">
                        Es wurden bisher keine kritischen Ereignisse in Ihrem Portfolio registriert.
                    </p>
                    <button
                        onClick={() => setShowForm(true)}
                        className="text-blue-500 font-black uppercase tracking-widest text-[11px] hover:underline flex items-center gap-2 mx-auto"
                    >
                        <Plus size={14} /> Ersten Eintrag erstellen
                    </button>
                </div>
            ) : (
                <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="border-b border-slate-200 dark:border-white/10">
                            <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                                <th className="px-6 py-4">Angriffstyp</th>
                                <th className="px-6 py-4">Datum</th>
                                <th className="px-6 py-4">Primärverlust</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Aktionen</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                            {incidents.map((inc) => (
                                <tr key={inc.id}>
                                    <td className="px-6 py-4 text-sm font-medium">
                                        {attackTypes.find((t) => t.value === inc.attackTypeId)?.label}
                                    </td>
                                    <td className="px-6 py-4 text-sm">{inc.incidentDate}</td>
                                    <td className="px-6 py-4 text-sm">
                                        €{inc.primaryLossAmount.toLocaleString()} (
                                        {inc.primaryLossPercentage}%)
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-3 py-1 bg-rose-500/10 text-rose-500 text-[10px] font-black rounded-full uppercase">
                                            Gemeldet
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => {
                                                    setCurrentIncident(inc);
                                                    setShowForm(true);
                                                }}
                                                className="p-2 hover:bg-blue-50 dark:hover:bg-blue-500/10 text-blue-600 rounded-lg"
                                            >
                                                <Edit3 size={16} />
                                            </button>
                                            <button
                                                onClick={() =>
                                                    setIncidents(incidents.filter((i) => i.id !== inc.id))
                                                }
                                                className="p-2 hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 rounded-lg"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

// --- TRAINING SECTION --------------------------------------------------------
function TrainingSection() {
    const [trainings, setTrainings] = useState<Training[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [currentTraining, setCurrentTraining] = useState<Training>({
        id: "",
        name: "",
        description: "",
        attackTypeId: "",
        amount: 0,
        participants: 0,
        completed: 0,
        startDate: "",
        endDate: "",
        files: [],
    });

    const attackTypes = [
        { value: "phishing", label: "Phishing" },
        { value: "ransomware", label: "Ransomware" },
    ];

    const handleSave = () => {
        if (currentTraining.id) {
            setTrainings(
                trainings.map((t) => (t.id === currentTraining.id ? currentTraining : t))
            );
        } else {
            setTrainings([...trainings, { ...currentTraining, id: Date.now().toString() }]);
        }
        setShowForm(false);
        resetForm();
    };

    const resetForm = () => {
        setCurrentTraining({
            id: "",
            name: "",
            description: "",
            attackTypeId: "",
            amount: 0,
            participants: 0,
            completed: 0,
            startDate: "",
            endDate: "",
            files: [],
        });
    };

    return (
        <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <SectionHeader
                    title="Mitarbeiter Schulungen"
                    description="Übersicht der Cyber-Awareness Trainings"
                />
                <ActionButton icon={Plus} onClick={() => setShowForm(true)}>
                    Training Erfassen
                </ActionButton>
            </div>

            {showForm ? (
                <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 rounded-2xl p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <FormLabel required>Training Name</FormLabel>
                            <Input
                                value={currentTraining.name}
                                onChange={(e) =>
                                    setCurrentTraining({ ...currentTraining, name: e.target.value })
                                }
                            />
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Angriffstyp</FormLabel>
                            <Select
                                value={currentTraining.attackTypeId}
                                onChange={(v) =>
                                    setCurrentTraining({ ...currentTraining, attackTypeId: v })
                                }
                            >
                                <option value="">Select</option>
                                {attackTypes.map((t) => (
                                    <option key={t.value} value={t.value}>
                                        {t.label}
                                    </option>
                                ))}
                            </Select>
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <FormLabel required>Beschreibung</FormLabel>
                            <textarea
                                className="w-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-sm"
                                rows={3}
                                value={currentTraining.description}
                                onChange={(e) =>
                                    setCurrentTraining({ ...currentTraining, description: e.target.value })
                                }
                            />
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Kosten (€)</FormLabel>
                            <Input
                                type="number"
                                value={currentTraining.amount}
                                onChange={(e) =>
                                    setCurrentTraining({
                                        ...currentTraining,
                                        amount: parseFloat(e.target.value) || 0,
                                    })
                                }
                            />
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Teilnehmer</FormLabel>
                            <Input
                                type="number"
                                value={currentTraining.participants}
                                onChange={(e) =>
                                    setCurrentTraining({
                                        ...currentTraining,
                                        participants: parseInt(e.target.value) || 0,
                                    })
                                }
                            />
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Abgeschlossen</FormLabel>
                            <Input
                                type="number"
                                value={currentTraining.completed}
                                onChange={(e) =>
                                    setCurrentTraining({
                                        ...currentTraining,
                                        completed: parseInt(e.target.value) || 0,
                                    })
                                }
                            />
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Startdatum</FormLabel>
                            <Input
                                type="date"
                                value={currentTraining.startDate}
                                onChange={(e) =>
                                    setCurrentTraining({ ...currentTraining, startDate: e.target.value })
                                }
                            />
                        </div>
                        <div className="space-y-2">
                            <FormLabel required>Enddatum</FormLabel>
                            <Input
                                type="date"
                                value={currentTraining.endDate}
                                onChange={(e) =>
                                    setCurrentTraining({ ...currentTraining, endDate: e.target.value })
                                }
                            />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <FormLabel>Anhänge</FormLabel>
                            <FileUpload
                                multiple
                                accept=".pdf,.doc,.docx,.xls,.xlsx"
                                onChange={(files) => {
                                    if (files) {
                                        setCurrentTraining({
                                            ...currentTraining,
                                            files: [...currentTraining.files, ...Array.from(files)],
                                        });
                                    }
                                }}
                            />
                            {currentTraining.files.length > 0 && (
                                <div className="mt-2 space-y-1">
                                    {currentTraining.files.map((file, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center justify-between text-sm bg-slate-100 dark:bg-slate-800 p-2 rounded-lg"
                                        >
                                            <span className="truncate">{file.name}</span>
                                            <button
                                                onClick={() =>
                                                    setCurrentTraining({
                                                        ...currentTraining,
                                                        files: currentTraining.files.filter((_, i) => i !== idx),
                                                    })
                                                }
                                                className="text-rose-500"
                                            >
                                                <X size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-white/5">
                        <ActionButton variant="secondary" onClick={() => setShowForm(false)}>
                            Abbrechen
                        </ActionButton>
                        <ActionButton icon={Save} onClick={handleSave}>
                            Training Speichern
                        </ActionButton>
                    </div>
                </div>
            ) : (
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-white/5">
                    <table className="w-full text-left">
                        <thead className="border-b border-slate-200 dark:border-white/10">
                            <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                                <th className="px-8 py-6">Training</th>
                                <th className="px-8 py-6">Teilnehmer</th>
                                <th className="px-8 py-6">Abschluss</th>
                                <th className="px-8 py-6">Status</th>
                                <th className="px-8 py-6 text-right">Aktionen</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                            {trainings.map((training) => (
                                <tr key={training.id} className="group hover:bg-blue-500/5">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-indigo-500/10 text-indigo-500 rounded-xl flex items-center justify-center">
                                                <GraduationCap size={20} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold dark:text-slate-200">
                                                    {training.name}
                                                </p>
                                                <p className="text-[10px] text-slate-500">
                                                    {training.startDate} – {training.endDate}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-sm font-bold">
                                        {training.completed} / {training.participants}
                                    </td>
                                    <td className="px-8 py-6 text-sm font-bold text-emerald-500 font-mono">
                                        {training.participants > 0
                                            ? Math.round((training.completed / training.participants) * 100)
                                            : 0}
                                        %
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-black rounded-full uppercase">
                                            Aktiv
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => {
                                                    setCurrentTraining(training);
                                                    setShowForm(true);
                                                }}
                                                className="p-2 hover:bg-blue-50 dark:hover:bg-blue-500/10 text-blue-600 rounded-lg"
                                            >
                                                <Edit3 size={16} />
                                            </button>
                                            <button
                                                onClick={() =>
                                                    setTrainings(trainings.filter((t) => t.id !== training.id))
                                                }
                                                className="p-2 hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 rounded-lg"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {trainings.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-8 py-12 text-center text-slate-400">
                                        Keine Schulungen erfasst.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

// --- INSURANCE SECTION -------------------------------------------------------
function InsuranceSection() {
    const [policy, setPolicy] = useState<InsurancePolicy>({
        id: "",
        policyNumber: "",
        insurerName: "",
        effectiveDate: "",
        expirationDate: "",
        policyStatusId: "active",
        coverageLimit: 0,
        deductible: 0,
        coveredRisks: [],
        exclusions: "",
        incidentLimit: 0,
        annualPremium: 0,
        securityRequirements: "",
        isDamageReported: false,
        claimsContact: "",
    });

    const policyStatusOptions = [
        { value: "active", label: "Aktiv" },
        { value: "pending", label: "In Prüfung" },
        { value: "expired", label: "Abgelaufen" },
    ];

    const coveredRiskOptions = [
        { value: "business_interruption", label: "Betriebsunterbrechung" },
        { value: "data_recovery", label: "Datenrettung" },
        { value: "cyber_extortion", label: "Cyber-Erpressung" },
        { value: "forensics", label: "IT-Forensik" },
    ];

    const handleSave = () => {
        console.log("Saving policy", policy);
        // Production: API call
    };

    return (
        <div className="space-y-10">
            <SectionHeader
                title="Cyber-Versicherung"
                description="Vertragsdetails und Deckungsumfänge Ihrer Police"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="space-y-2">
                    <FormLabel required>Versicherungsscheinnummer</FormLabel>
                    <Input
                        value={policy.policyNumber}
                        onChange={(e) => setPolicy({ ...policy, policyNumber: e.target.value })}
                    />
                </div>
                <div className="space-y-2">
                    <FormLabel required>Versicherungsgesellschaft</FormLabel>
                    <Input
                        value={policy.insurerName}
                        onChange={(e) => setPolicy({ ...policy, insurerName: e.target.value })}
                    />
                </div>
                <div className="space-y-2">
                    <FormLabel required>Police Status</FormLabel>
                    <Select
                        value={policy.policyStatusId}
                        onChange={(v) => setPolicy({ ...policy, policyStatusId: v })}
                    >
                        {policyStatusOptions.map((o) => (
                            <option key={o.value} value={o.value}>
                                {o.label}
                            </option>
                        ))}
                    </Select>
                </div>
                <div className="space-y-2">
                    <FormLabel>Deckungssumme (€)</FormLabel>
                    <Input
                        type="number"
                        value={policy.coverageLimit}
                        onChange={(e) =>
                            setPolicy({ ...policy, coverageLimit: parseFloat(e.target.value) || 0 })
                        }
                    />
                </div>
                <div className="space-y-2">
                    <FormLabel>Selbstbeteiligung (€)</FormLabel>
                    <Input
                        type="number"
                        value={policy.deductible}
                        onChange={(e) =>
                            setPolicy({ ...policy, deductible: parseFloat(e.target.value) || 0 })
                        }
                    />
                </div>
                <div className="space-y-2">
                    <FormLabel required>Jahresprämie (€)</FormLabel>
                    <Input
                        type="number"
                        value={policy.annualPremium}
                        onChange={(e) =>
                            setPolicy({ ...policy, annualPremium: parseFloat(e.target.value) || 0 })
                        }
                    />
                </div>
                <div className="space-y-2">
                    <FormLabel>Gültig ab</FormLabel>
                    <Input
                        type="date"
                        value={policy.effectiveDate}
                        onChange={(e) => setPolicy({ ...policy, effectiveDate: e.target.value })}
                    />
                </div>
                <div className="space-y-2">
                    <FormLabel>Ablaufdatum</FormLabel>
                    <Input
                        type="date"
                        value={policy.expirationDate}
                        onChange={(e) => setPolicy({ ...policy, expirationDate: e.target.value })}
                    />
                </div>
                <div className="space-y-2">
                    <FormLabel>Schadenskontakt (Tel)</FormLabel>
                    <Input
                        value={policy.claimsContact}
                        onChange={(e) => setPolicy({ ...policy, claimsContact: e.target.value })}
                    />
                </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900/50 p-10 rounded-[3rem] border border-slate-100 dark:border-white/5 space-y-6">
                <div className="space-y-2">
                    <FormLabel required>Versicherte Risiken</FormLabel>
                    <MultiSelect
                        options={coveredRiskOptions}
                        selected={policy.coveredRisks}
                        onChange={(v) => setPolicy({ ...policy, coveredRisks: v })}
                    />
                </div>
                <div className="space-y-2">
                    <FormLabel>Ausschlüsse</FormLabel>
                    <Input
                        value={policy.exclusions}
                        onChange={(e) => setPolicy({ ...policy, exclusions: e.target.value })}
                    />
                </div>
                <div className="space-y-2">
                    <FormLabel>Vorfallslimit (€)</FormLabel>
                    <Input
                        type="number"
                        value={policy.incidentLimit}
                        onChange={(e) =>
                            setPolicy({ ...policy, incidentLimit: parseFloat(e.target.value) || 0 })
                        }
                    />
                </div>
                <div className="space-y-2">
                    <FormLabel required>Sicherheitsanforderungen</FormLabel>
                    <textarea
                        className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3 text-sm"
                        rows={3}
                        value={policy.securityRequirements}
                        onChange={(e) =>
                            setPolicy({ ...policy, securityRequirements: e.target.value })
                        }
                    />
                </div>
                <div className="space-y-2">
                    <FormLabel>Schaden gemeldet?</FormLabel>
                    <RadioGroup
                        name="damageReported"
                        options={[
                            { value: "true", label: "Ja" },
                            { value: "false", label: "Nein" },
                        ]}
                        value={policy.isDamageReported ? "true" : "false"}
                        onChange={(v) =>
                            setPolicy({ ...policy, isDamageReported: v === "true" })
                        }
                    />
                </div>
            </div>

            <div className="flex justify-end gap-4">
                <ActionButton variant="secondary">Verwerfen</ActionButton>
                <ActionButton icon={Save} onClick={handleSave}>
                    Vertrag Aktualisieren
                </ActionButton>
            </div>
        </div>
    );
}