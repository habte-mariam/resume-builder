import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import {
    Plus, UserCircle, Layout, X, FolderSimple, Clock, MagnifyingGlass, List, SquaresFour, List as MenuIcon
} from "@phosphor-icons/react";

export default function Dashboard() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [cvName, setCvName] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // ✅ ለሁለቱም እንዲሰራ የሚከተለውን መንገድ ተጠቀም
    // ሎካል ላይ .env ፋይል ውስጥ VITE_API_URL ካለ እሱን ያነባል፣ ካልሆነ localhost ይጠቀማል
    const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
    const handleCreate = async () => {
        if (!cvName.trim()) return;

        setLoading(true);
        try {
            // 🚀 API_BASE_URL በመጠቀም ጥሪ እናደርጋለን
            const response = await axios.post(`${API_BASE_URL}/api/resumes`, {
                title: cvName,
                experience: [],
                education: [],
                skills: [],
                projects: [],
                awards: [],
                volunteer: [],
                publications: [],
                references: [],
                languages: [],
                interests: [],
                profile: {
                    fullName: "",
                    email: "",
                    phoneNumber: "",
                    altPhone: "",
                    jobTitle: "",
                    location: "",
                    summary: "",
                    gender: "",
                    age: "",
                    nationality: "",
                    telegram: "",
                    website: "",
                    github: "",
                    linkedin: "",
                    twitter: "",
                    stackOverflow: "",
                    avatarUrl: ""
                },
            });

            const newResume = response.data;
            setIsModalOpen(false);
            setCvName("");

            // ሰርቨሩ የሰጠንን ID ተጠቅመን ወደ Editor ገጽ እንሄዳለን
            navigate(`/editor/${newResume.id}`);
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("Network Error Details:", error.response?.data || error.message);
            } else {
                console.error("Unexpected Error:", error);
            }
            alert("ከቤክአንድ ጋር መገናኘት አልተቻለም። ሰርቨሩ በ 5000 ላይ መነሳቱን አረጋግጥ።");
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="flex flex-col lg:flex-row min-h-screen bg-[#FBFBFB] text-slate-900 font-sans">

            {/* --- SIDEBAR (PC) & MOBILE DRAWER --- */}
            <aside className={`
                fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-100 p-6 transform transition-transform duration-300 lg:relative lg:translate-x-0
                ${isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full lg:translate-x-0"}
            `}>
                <div className="flex items-center justify-between lg:justify-start gap-3 mb-10 px-2">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                            <Layout size={18} weight="fill" className="text-white" />
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase">Builder</span>
                    </div>
                    <button className="lg:hidden" onClick={() => setIsMobileMenuOpen(false)}>
                        <X size={24} />
                    </button>
                </div>

                <nav className="space-y-2 flex-1">
                    <button className="flex items-center gap-3 w-full p-3 bg-slate-900 text-white rounded-xl font-medium shadow-md transition-all">
                        <SquaresFour size={20} weight="fill" /> Dashboard
                    </button>
                    <button className="flex items-center gap-3 w-full p-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium transition-all">
                        <FolderSimple size={20} /> My Projects
                    </button>
                    <button className="flex items-center gap-3 w-full p-3 text-slate-500 hover:bg-slate-50 rounded-xl font-medium transition-all">
                        <UserCircle size={20} /> Profile
                    </button>
                </nav>

                <div className="mt-auto bg-blue-50 p-4 rounded-2xl">
                    <p className="text-xs font-bold text-blue-600 uppercase mb-1">Standard Plan</p>
                    <p className="text-[11px] text-blue-400 leading-tight">Syncing with your database is active.</p>
                </div>
            </aside>

            {/* --- MAIN CONTENT --- */}
            <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">

                {/* Mobile Header */}
                <header className="lg:hidden flex justify-between items-center p-4 bg-white border-b sticky top-0 z-40">
                    <button onClick={() => setIsMobileMenuOpen(true)}>
                        <MenuIcon size={24} />
                    </button>
                    <div className="font-black text-xl tracking-tighter">BUILDER</div>
                    <UserCircle size={28} weight="duotone" className="text-slate-400" />
                </header>

                <div className="p-6 lg:p-12 max-w-5xl w-full mx-auto">

                    {/* Header Area */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">My Resumes</h1>
                            <p className="text-slate-500 font-medium">Create or manage your professional documents.</p>
                        </div>
                        <div className="relative group w-full md:w-72">
                            <MagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-11 pr-6 py-3 bg-white border border-slate-200 rounded-2xl w-full outline-none focus:border-black shadow-sm transition-all"
                            />
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* New Card */}
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="h-56 md:h-64 bg-linear-to-br from-blue-600 to-indigo-700 rounded-4xl p-8 flex flex-col justify-between items-start text-white shadow-lg hover:scale-[1.02] transition-all relative overflow-hidden group"
                        >
                            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-md">
                                <Plus size={24} weight="bold" />
                            </div>
                            <div className="text-left">
                                <h3 className="text-xl font-bold">Create New</h3>
                                <p className="text-blue-100 text-sm opacity-80">Build your career profile</p>
                            </div>
                        </button>

                        {/* Example CV Card */}
                        <div className="h-56 md:h-64 bg-white border border-slate-100 rounded-4xl p-6 flex flex-col shadow-sm hover:shadow-md transition-all cursor-pointer group">
                            <div className="flex-1 bg-slate-50 rounded-2xl mb-4 flex items-center justify-center group-hover:bg-slate-100 transition-colors">
                                <Layout size={40} className="text-slate-200" />
                            </div>
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-slate-800">Untitled Resume</h3>
                                    <span className="text-[11px] text-slate-400 font-bold uppercase flex items-center gap-1">
                                        <Clock size={14} /> Recently updated
                                    </span>
                                </div>
                                <List size={20} weight="bold" className="text-slate-400" />
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* --- MODAL --- */}
            {isModalOpen && (
                <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-white/60 backdrop-blur-md animate-in fade-in"
                        onClick={() => !loading && setIsModalOpen(false)}
                    />
                    <div className="relative bg-white w-full max-w-md rounded-4xl p-8 md:p-10 shadow-2xl border border-slate-100 animate-in zoom-in-95">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-6 right-6 text-slate-400 hover:text-black"
                            disabled={loading}
                        >
                            <X size={24} weight="bold" />
                        </button>

                        <div className="space-y-6">
                            <div>
                                <h2 className="text-2xl font-black tracking-tight mb-1">Resume Name</h2>
                                <p className="text-slate-500 text-sm">Give your new resume a title.</p>
                            </div>
                            <input
                                type="text"
                                value={cvName}
                                onChange={(e) => setCvName(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
                                placeholder="e.g. Software Engineer Role"
                                className="w-full text-lg font-bold py-3 border-b-2 border-slate-100 focus:border-black outline-none transition-all"
                                autoFocus
                            />
                            <button
                                onClick={handleCreate}
                                disabled={!cvName.trim() || loading}
                                className="w-full py-4 bg-black text-white rounded-xl font-bold hover:bg-slate-800 disabled:bg-slate-200 transition-all shadow-xl shadow-slate-100"
                            >
                                {loading ? "Creating..." : "Start Building"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}