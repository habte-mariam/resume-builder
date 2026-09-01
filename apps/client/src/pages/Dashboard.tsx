import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import {
  Plus,
  UserCircle,
  Layout,
  X,
  FolderSimple,
  Clock,
  MagnifyingGlass,
  SquaresFour,
  List as MenuIcon,
  DotsThreeVertical,
  Check
} from "@phosphor-icons/react";

// ከእርስዎ Folder Structure ጋር የተጣጣሙ Imports
import { SAMPLE_CV_DATA } from "../data/sampleCvData";
import JhonyKillerTemplate from "../components/templates/JhonyKillerTemplate";
import ClassicTemplate from "../components/templates/ClassicTemplate";
import ModernTemplate from "../components/templates/ModernTemplate";

type Resume = {
  id: string;
  title?: string;
  templateId?: string;
};

const TEMPLATES = [
  {
    id: "jhony-killer",
    title: "Modern Executive",
    description: "ዘመናዊ የሁለት አምድ (2-Column) ዲዛይን ለቴክኖሎጂ እና ለሙያተኞች",
    tag: "Popular"
  },
  {
    id: "classic",
    title: "Classic Professional",
    description: "ቀላል እና ግልጽ የሆነ ባህላዊ የCV አቀራረብ",
    tag: "Classic"
  },
  {
    id: "modern",
    title: "Modern Minimalist",
    description: "ለአነስተኛ እና ማራኪ የጽሑፍ አቀራረብ የሚሆን ዲዛይን",
    tag: "Simple"
  }
];

function RenderTemplatePreview({ templateId }: { templateId: string }) {
  const data = SAMPLE_CV_DATA;

  const renderComponent = () => {
    switch (templateId) {
      case "jhony-killer":
        return <JhonyKillerTemplate data={data} />;
      case "classic":
        return <ClassicTemplate data={data} />;
      case "modern":
      default:
        return <ModernTemplate data={data} />;
    }
  };

  return (
    <div className="w-full h-full overflow-hidden relative bg-white select-none pointer-events-none">
      <div 
        className="w-200 origin-top-left transform scale-[0.25] sm:scale-[0.28] md:scale-[0.3]" 
        style={{ height: "1130px" }}
      >
        {renderComponent()}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cvName, setCvName] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("jhony-killer");
  const [loading, setLoading] = useState(false);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/resumes`);
        setResumes(response.data);
      } catch (error) {
        console.error("Failed to fetch resumes:", error);
      }
    };
    fetchResumes();
  }, [API_BASE_URL]);

  const closeModal = () => {
    if (loading) return;
    setIsModalOpen(false);
    setCvName("");
    setSelectedTemplate("jhony-killer");
  };

  const handleCreate = async () => {
    if (!cvName.trim()) return;

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/api/resumes`, {
        title: cvName.trim(),
        templateId: selectedTemplate,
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
        }
      });

      const newResume = response.data;
      closeModal();
      navigate(`/editor/${newResume.id}`);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("Network Error Details:", error.response?.data || error.message);
      } else {
        console.error("Unexpected Error:", error);
      }
      alert("ከቤክአንድ ጋር መገናኘት አልተቻለም። ሰርቨሩ በ 5000 ላይ መነሳቱን አረጋግጥ። / Failed to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const filteredResumes = resumes.filter((r) =>
    r.title?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#FBFBFB] text-slate-900 font-sans">
      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-100 p-6 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between lg:justify-start gap-3 mb-10 px-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Layout size={18} weight="fill" className="text-white" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">Builder</span>
          </div>
          <button className="lg:hidden text-slate-500 hover:text-black" onClick={() => setIsMobileMenuOpen(false)}>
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

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <header className="lg:hidden flex justify-between items-center p-4 bg-white border-b sticky top-0 z-40">
          <button onClick={() => setIsMobileMenuOpen(true)}>
            <MenuIcon size={24} />
          </button>
          <div className="font-black text-xl tracking-tighter">BUILDER</div>
          <UserCircle size={28} weight="duotone" className="text-slate-400" />
        </header>

        <div className="p-6 lg:p-12 max-w-6xl w-full mx-auto space-y-12">
          {/* Header Area */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">My Resumes</h1>
              <p className="text-slate-500 font-medium">Create or manage your professional documents.</p>
            </div>
            <div className="relative group w-full md:w-72">
              <MagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="pl-11 pr-6 py-3 bg-white border border-slate-200 rounded-2xl w-full outline-none focus:border-black shadow-sm transition-all"
              />
            </div>
          </div>

          {/* Section 1: My Resumes Grid */}
          <div>
            <h2 className="text-xl font-bold mb-4 text-slate-800">የእርስዎ የሲቪ ዝርዝር</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Create New Card */}
              <button
                onClick={() => setIsModalOpen(true)}
                className="h-56 bg-linear-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 flex flex-col justify-between items-start text-white shadow-lg hover:scale-[1.02] transition-all relative overflow-hidden group cursor-pointer"
              >
                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-md">
                  <Plus size={24} weight="bold" />
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-bold">Create New</h3>
                  <p className="text-blue-100 text-sm opacity-80">Build your career profile</p>
                </div>
              </button>

              {/* Dynamic Resumes */}
              {filteredResumes.map((resume) => (
                <div
                  key={resume.id}
                  onClick={() => navigate(`/editor/${resume.id}`)}
                  className="h-56 bg-white border border-slate-100 rounded-3xl p-6 flex flex-col shadow-sm hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="flex-1 bg-slate-50 rounded-2xl mb-4 flex items-center justify-center group-hover:bg-slate-100 transition-colors">
                    <Layout size={40} className="text-slate-300" />
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-slate-800 truncate max-w-37.5">
                        {resume.title || "Untitled Resume"}
                      </h3>
                      <span className="text-[11px] text-slate-400 font-bold uppercase flex items-center gap-1 mt-1">
                        <Clock size={14} /> Recently updated
                      </span>
                    </div>
                    <DotsThreeVertical size={20} weight="bold" className="text-slate-400 hover:text-slate-700" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Available Templates Showcase */}
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-800">የሲቪ Templates (ዲዛይኖች)</h2>
              <p className="text-sm text-slate-500">ከነዚህ ዲዛይኖች አንዱን በመምረጥ መጀመር ይችላሉ</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TEMPLATES.map((tmpl) => (
                <div
                  key={tmpl.id}
                  className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-48 bg-slate-100 overflow-hidden border-b border-slate-100">
                      <RenderTemplatePreview templateId={tmpl.id} />
                      <span className="absolute top-3 right-3 bg-black text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full z-10">
                        {tmpl.tag}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-extrabold text-slate-900 text-lg">{tmpl.title}</h3>
                      <p className="text-slate-500 text-xs mt-1 leading-relaxed">{tmpl.description}</p>
                    </div>
                  </div>
                  <div className="p-5 pt-0">
                    <button
                      onClick={() => {
                        setSelectedTemplate(tmpl.id);
                        setIsModalOpen(true);
                      }}
                      className="w-full py-2.5 bg-slate-900 hover:bg-black text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                    >
                      በዚህ Template ጀምር
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* CREATE RESUME MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in"
            onClick={closeModal}
          />
          <div className="relative bg-white w-full max-w-lg rounded-3xl p-6 md:p-8 shadow-2xl border border-slate-100 animate-in zoom-in-95 z-10 max-h-[90vh] overflow-y-auto">
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 text-slate-400 hover:text-black cursor-pointer"
              disabled={loading}
            >
              <X size={24} weight="bold" />
            </button>

            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black tracking-tight mb-1">Create Resume</h2>
                <p className="text-slate-500 text-sm">ስም ይስጡ እና የሚፈልጉትን Template ይምረጡ።</p>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">Resume Title</label>
                <input
                  type="text"
                  value={cvName}
                  onChange={(e) => setCvName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                  placeholder="e.g. Software Engineer CV"
                  className="w-full text-base font-bold py-3 px-4 border border-slate-200 rounded-xl focus:border-black outline-none transition-all"
                  autoFocus
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-slate-400 mb-2 block">Select Template</label>
                <div className="grid grid-cols-3 gap-3">
                  {TEMPLATES.map((tmpl) => (
                    <button
                      key={tmpl.id}
                      type="button"
                      onClick={() => setSelectedTemplate(tmpl.id)}
                      className={`p-3 border rounded-2xl flex flex-col items-center gap-2 transition-all cursor-pointer text-left relative ${
                        selectedTemplate === tmpl.id
                          ? "border-black bg-slate-50 ring-2 ring-black"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {selectedTemplate === tmpl.id && (
                        <span className="absolute top-2 right-2 bg-black text-white p-0.5 rounded-full">
                          <Check size={12} weight="bold" />
                        </span>
                      )}
                      <Layout size={24} className={selectedTemplate === tmpl.id ? "text-black" : "text-slate-400"} />
                      <span className="text-xs font-bold text-center line-clamp-1">{tmpl.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleCreate}
                disabled={!cvName.trim() || loading}
                className="w-full py-4 bg-black text-white rounded-xl font-bold hover:bg-slate-800 disabled:bg-slate-200 transition-all shadow-xl shadow-slate-100 cursor-pointer"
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