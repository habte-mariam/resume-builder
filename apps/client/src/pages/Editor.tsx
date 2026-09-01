import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import PersonalInfo from "../components/PersonalInfo";
import ExperienceForm from "../components/ExperienceForm";
import { EducationForm } from "../components/EducationForm";
import ProjectsForm from "../components/ProjectsForm";
import SkillsForm from "../components/SkillsForm";
import AwardsForm from "../components/AwardsForm";
import VolunteerForm from "../components/VolunteerForm";
import PublicationsForm from "../components/PublicationsForm";
import ReferencesForm from "../components/ReferencesForm";
import LanguagesForm from "../components/LanguagesForm";
import InterestsForm from "../components/InterestsForm";
import {
  CaretLeft,
  CaretRight,
  CheckCircle,
  House,
  Eye,
} from "@phosphor-icons/react";

import ResumePreviewModal from "../components/templates/ResumePreviewModal";

export interface ProfileData {
  fullName: string;
  email: string;
  phoneNumber: string;
  altPhone?: string;
  jobTitle: string;
  location: string;
  summary: string;
  gender?: string;
  age?: string;
  nationality?: string;
  telegram?: string;
  website: string;
  github: string;
  linkedin: string;
  twitter: string;
  stackOverflow: string;
  avatarUrl: string;
}

export interface SkillItem {
  name: string;
  level: string;
  category: string;
}

export interface ResumeData {
  profile: ProfileData;
  experience: Record<string, unknown>[];
  education: Record<string, unknown>[];
  projects: Record<string, unknown>[];
  skills: SkillItem[];
  awards: Record<string, unknown>[];
  volunteer: Record<string, unknown>[];
  publications: Record<string, unknown>[];
  references: Record<string, unknown>[];
  languages: Record<string, unknown>[];
  interests: Record<string, unknown>[];
  [key: string]: unknown;
}

const INITIAL_PROFILE: ProfileData = {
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
  avatarUrl: "",
};

export default function Editor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const isLocalhost = Boolean(
    window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname === "[::1]"
  );

  const API_BASE_URL = isLocalhost
    ? "http://127.0.0.1:5000"
    : import.meta.env.VITE_API_URL || "https://resume-builder-xmsz.onrender.com";

  const [cvData, setCvData] = useState<ResumeData>({
    profile: INITIAL_PROFILE,
    experience: [],
    education: [],
    projects: [],
    skills: [],
    awards: [],
    volunteer: [],
    publications: [],
    references: [],
    languages: [],
    interests: [],
  });

  useEffect(() => {
    let isMounted = true;

    const fetchResumeData = async () => {
      if (!id) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await axios.get(`${API_BASE_URL}/api/resumes/${id}`);
        const data = response.data;

        if (isMounted) {
          const profile = data.profile || {};
          setCvData({
            profile: {
              fullName: data.fullName ?? profile.fullName ?? "",
              email: data.email ?? profile.email ?? "",
              phoneNumber: data.phoneNumber ?? profile.phoneNumber ?? "",
              altPhone: data.altPhone ?? profile.altPhone ?? "",
              jobTitle: data.jobTitle ?? profile.jobTitle ?? "",
              location: data.location ?? profile.location ?? "",
              summary: data.summary ?? profile.summary ?? "",
              gender: data.gender ?? profile.gender ?? "",
              age: data.age ?? profile.age ?? "",
              nationality: data.nationality ?? profile.nationality ?? "",
              telegram: data.telegram ?? profile.telegram ?? "",
              website: data.website ?? profile.website ?? "",
              github: data.github ?? profile.github ?? "",
              linkedin: data.linkedin ?? profile.linkedin ?? "",
              twitter: data.twitter ?? profile.twitter ?? "",
              stackOverflow: data.stackOverflow ?? profile.stackOverflow ?? "",
              avatarUrl: data.avatarUrl ?? profile.avatarUrl ?? "",
            },
            experience: Array.isArray(data.experience) ? data.experience : [],
            education: Array.isArray(data.education) ? data.education : [],
            projects: Array.isArray(data.projects) ? data.projects : [],
            skills: Array.isArray(data.skills) ? data.skills : [],
            awards: Array.isArray(data.awards) ? data.awards : [],
            volunteer: Array.isArray(data.volunteer) ? data.volunteer : [],
            publications: Array.isArray(data.publications) ? data.publications : [],
            references: Array.isArray(data.references) ? data.references : [],
            languages: Array.isArray(data.languages) ? data.languages : [],
            interests: Array.isArray(data.interests) ? data.interests : [],
          });
        }
      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchResumeData();

    return () => {
      isMounted = false;
    };
  }, [id, API_BASE_URL]);

  const steps = [
    { label: "Profile", icon: "👤" },
    { label: "Experience", icon: "💼" },
    { label: "Education", icon: "🎓" },
    { label: "Skills", icon: "🛠️" },
    { label: "Projects", icon: "🚀" },
    { label: "Awards", icon: "🏆" },
    { label: "Volunteer", icon: "🤝" },
    { label: "Publications", icon: "📚" },
    { label: "References", icon: "📞" },
    { label: "Languages", icon: "🌐" },
    { label: "Interests", icon: "🎨" },
  ];

  const handleProfileChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setCvData((prev) => ({
      ...prev,
      profile: { ...prev.profile, [name]: value },
    }));
  };

  const updateArrayData = <K extends keyof ResumeData>(key: K, newData: ResumeData[K]) => {
    setCvData((prev) => ({ ...prev, [key]: newData }));
  };

  const handleBulkSkillImport = (text: string) => {
    const newSkills: SkillItem[] = text
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map((s) => ({ name: s, level: "Intermediate", category: "General" }));

    setCvData((prev) => ({ ...prev, skills: [...prev.skills, ...newSkills] }));
  };

  const handleSave = async () => {
    if (!id) return;
    try {
      const payload = {
        ...cvData.profile,
        experience: cvData.experience,
        education: cvData.education,
        projects: cvData.projects,
        skills: cvData.skills,
        awards: cvData.awards,
        volunteer: cvData.volunteer,
        publications: cvData.publications,
        references: cvData.references,
        languages: cvData.languages,
        interests: cvData.interests,
      };

      await axios.put(`${API_BASE_URL}/api/resumes/${id}`, payload);
      alert("Resume saved successfully! 🎉 / CV በጥሩ ሁኔታ ተቀምጧል!");
      setIsPreviewOpen(false);
    } catch (error) {
      console.error("Save Error:", error);
      alert("Unable to save changes. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#F8FAFC]">
        <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <PersonalInfo
            data={cvData.profile}
            onChange={handleProfileChange}
            onImageChange={(url) =>
              setCvData((p) => ({ ...p, profile: { ...p.profile, avatarUrl: url } }))
            }
          />
        );
      case 1:
        return (
          <ExperienceForm
            experience={cvData.experience as unknown as Parameters<typeof ExperienceForm>[0]["experience"]}
            setexperience={(d) => updateArrayData("experience", d as unknown as Record<string, unknown>[])}
          />
        );
      case 2:
        return (
          <EducationForm
            educationList={cvData.education as unknown as Parameters<typeof EducationForm>[0]["educationList"]}
            setEducation={(d) => updateArrayData("education", d as unknown as Record<string, unknown>[])}
          />
        );
      case 3:
        return (
          <div className="space-y-6">
            <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 mb-4">
              <label className="text-xs font-bold text-blue-600 uppercase mb-2 block">
                Bulk Skill Import (e.g. React, Node, UI Design)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type skills separated by commas and press Enter..."
                  className="flex-1 p-3 rounded-xl border border-blue-200 text-sm outline-none focus:border-blue-400 bg-white"
                  onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                    if (e.key === "Enter" && e.currentTarget.value.trim()) {
                      handleBulkSkillImport(e.currentTarget.value);
                      e.currentTarget.value = "";
                    }
                  }}
                />
              </div>
            </div>
            <SkillsForm
              skills={cvData.skills}
              setSkills={(d) => updateArrayData("skills", d)}
            />
          </div>
        );
      case 4:
        return (
          <ProjectsForm
            projects={cvData.projects as unknown as Parameters<typeof ProjectsForm>[0]["projects"]}
            setProjects={(d) => updateArrayData("projects", d as unknown as Record<string, unknown>[])}
          />
        );
      case 5:
        return (
          <AwardsForm
            awards={cvData.awards as unknown as Parameters<typeof AwardsForm>[0]["awards"]}
            setAwards={(d) => updateArrayData("awards", d as unknown as Record<string, unknown>[])}
          />
        );
      case 6:
        return (
          <VolunteerForm
            volunteerWork={cvData.volunteer as unknown as Parameters<typeof VolunteerForm>[0]["volunteerWork"]}
            setVolunteerWork={(d) => updateArrayData("volunteer", d as unknown as Record<string, unknown>[])}
          />
        );
      case 7:
        return (
          <PublicationsForm
            publications={cvData.publications as unknown as Parameters<typeof PublicationsForm>[0]["publications"]}
            setPublications={(d) => updateArrayData("publications", d as unknown as Record<string, unknown>[])}
          />
        );
      case 8:
        return (
          <ReferencesForm
            references={cvData.references as unknown as Parameters<typeof ReferencesForm>[0]["references"]}
            setReferences={(d) => updateArrayData("references", d as unknown as Record<string, unknown>[])}
          />
        );
      case 9:
        return (
          <LanguagesForm
            languages={cvData.languages as unknown as Parameters<typeof LanguagesForm>[0]["languages"]}
            setLanguages={(d) => updateArrayData("languages", d as unknown as Record<string, unknown>[])}
          />
        );
      case 10:
        return (
          <InterestsForm
            interests={cvData.interests as unknown as Parameters<typeof InterestsForm>[0]["interests"]}
            setInterests={(d) => updateArrayData("interests", d as unknown as Record<string, unknown>[])}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-[#F8FAFC] overflow-hidden">
      {/* Sidebar (Desktop) / Header (Mobile) */}
      <aside className="w-full lg:w-80 bg-white border-b lg:border-r border-slate-200 lg:p-6 flex flex-col z-50">
        <div className="flex items-center justify-between p-4 lg:p-0 lg:mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-white font-black">
              R
            </div>
            <h1 className="text-xl font-black text-slate-900 tracking-tighter">CV EDITOR</h1>
          </div>
          <button
            onClick={() => navigate("/")}
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-all flex items-center gap-2 font-bold text-sm"
          >
            <House size={20} weight="bold" /> <span className="hidden sm:inline">Home</span>
          </button>
        </div>

        {/* Step Indicator */}
        <nav className="flex lg:flex-col overflow-x-auto lg:overflow-y-auto px-4 pb-4 lg:px-0 lg:pb-0 gap-1 lg:space-y-1 no-scrollbar">
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`shrink-0 lg:w-full flex items-center gap-3 px-4 py-2.5 lg:py-3 rounded-xl text-xs lg:text-sm font-bold transition-all whitespace-nowrap ${
                currentStep === idx
                  ? "bg-slate-900 text-white shadow-lg shadow-slate-200"
                  : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"
              }`}
            >
              <span className="text-base lg:text-lg opacity-80">{step.icon}</span>
              <span className="flex-1 text-left">{step.label}</span>
              <div className="hidden lg:block">
                {currentStep > idx && (
                  <CheckCircle size={18} weight="fill" className="text-emerald-500" />
                )}
              </div>
            </button>
          ))}
        </nav>

        {/* Desktop Preview Button */}
        <div className="hidden lg:block mt-6 pt-6 border-t border-slate-100">
          <button
            onClick={() => setIsPreviewOpen(true)}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-100"
          >
            <Eye size={20} weight="bold" />
            Preview & Save
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative pb-32 lg:pb-12">
        {/* Sticky Progress Bar */}
        <div className="sticky top-0 z-40 bg-[#F8FAFC]/80 backdrop-blur-md px-6 lg:px-12 py-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-end mb-2">
              <h2 className="text-xl lg:text-2xl font-black text-slate-900 tracking-tight">
                {steps[currentStep].label} Information
              </h2>
              <span className="text-[10px] lg:text-xs font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase">
                Step {currentStep + 1} of {steps.length}
              </span>
            </div>
            <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-500"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-6 lg:p-12">
          <div className="min-h-[50vh]">{renderStep()}</div>

          {/* Navigation Buttons - Desktop */}
          <div className="hidden lg:flex mt-12 pt-8 border-t border-slate-200 items-center justify-between">
            <button
              onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
              disabled={currentStep === 0}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${
                currentStep === 0
                  ? "opacity-0 invisible"
                  : "text-slate-500 hover:bg-slate-100 active:scale-95"
              }`}
            >
              <CaretLeft size={20} weight="bold" /> Back
            </button>

            <button
              onClick={() =>
                currentStep < steps.length - 1
                  ? setCurrentStep((s) => s + 1)
                  : setIsPreviewOpen(true)
              }
              className="flex items-center gap-2 bg-slate-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-black active:scale-95 transition-all"
            >
              {currentStep < steps.length - 1 ? (
                <>
                  Next Step <CaretRight size={20} weight="bold" />
                </>
              ) : (
                <>
                  Finish & Preview <CheckCircle size={20} weight="bold" />
                </>
              )}
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Footer Navigation */}
      <footer className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 flex items-center justify-between gap-4 z-50">
        <button
          onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
          disabled={currentStep === 0}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all ${
            currentStep === 0
              ? "bg-slate-50 text-slate-300"
              : "bg-slate-100 text-slate-600 active:scale-95"
          }`}
        >
          <CaretLeft size={18} weight="bold" /> Back
        </button>

        <button
          onClick={() =>
            currentStep < steps.length - 1
              ? setCurrentStep((s) => s + 1)
              : setIsPreviewOpen(true)
          }
          className="flex-[1.5] flex items-center justify-center gap-2 bg-blue-600 text-white py-3.5 rounded-xl font-bold active:scale-95 transition-all shadow-lg shadow-blue-100"
        >
          {currentStep < steps.length - 1 ? (
            <>
              Next <CaretRight size={18} weight="bold" />
            </>
          ) : (
            <>
              Finish <CheckCircle size={18} weight="bold" />
            </>
          )}
        </button>
      </footer>

      {/* Modal Integration */}
      <ResumePreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onConfirm={handleSave}
        data={cvData}
      />
    </div>
  );
}