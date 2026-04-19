import React from "react";
import { Folder, Link, GithubLogo, Code, Trash, Plus, RocketLaunch } from "@phosphor-icons/react";

interface Project {
  id?: number;
  name: string;
  description: string;
  link: string;
  githubLink: string;
  technologies: string;
}

interface Props {
  projects: Project[];
  setProjects: (projects: Project[]) => void;
}

export default function ProjectsForm({ projects, setProjects }: Props) {
  const addProject = () => {
    setProjects([
      ...projects,
      { name: "", description: "", link: "", githubLink: "", technologies: "" },
    ]);
  };

  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const newProjects = [...projects];
    newProjects[index] = { ...newProjects[index], [name]: value };
    setProjects(newProjects);
  };

  const removeProject = (index: number) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  const inputBaseClass = "w-full p-4 bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-medium text-slate-700";
  const labelBaseClass = "text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2 flex items-center gap-2 ml-1";

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 text-left pb-10">
      {/* Header Section */}
      <div className="border-b border-slate-100 pb-5 flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 rounded-xl">
              <Folder size={28} weight="fill" className="text-blue-600" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Projects</h2>
          </div>
          <p className="text-slate-500 font-medium text-sm">Highlight your technical expertise through real-world examples.</p>
        </div>
        <button
          onClick={addProject}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-100"
        >
          <Plus size={18} weight="bold" /> Add Project
        </button>
      </div>

      {/* Empty State */}
      {projects.length === 0 && (
        <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-[3rem] bg-slate-50/30">
          <RocketLaunch size={48} weight="thin" className="mx-auto text-slate-300 mb-4" />
          <p className="text-slate-400 font-medium">No projects added yet. Time to show off your code!</p>
        </div>
      )}

      {/* Projects List */}
      <div className="grid grid-cols-1 gap-8">
        {projects.map((proj, index) => (
          <div
            key={index}
            className="group relative bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all animate-in zoom-in-95"
          >
            <button
              onClick={() => removeProject(index)}
              className="absolute -top-3 -right-3 p-2.5 bg-white text-slate-300 rounded-full shadow-md border border-slate-100 hover:text-red-500 hover:border-red-100 transition-all z-10"
              title="Remove project"
            >
              <Trash size={20} weight="bold" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {/* Project Name */}
              <div className="md:col-span-2 space-y-1">
                <label className={labelBaseClass}>Project Name *</label>
                <input
                  name="name"
                  value={proj.name}
                  onChange={(e) => handleChange(index, e)}
                  className={`${inputBaseClass} text-lg font-bold`}
                  placeholder="e.g. My Resume Builder"
                />
              </div>

              {/* Demo Link */}
              <div className="space-y-1">
                <label className={labelBaseClass}>
                  <Link size={14} weight="bold" className="text-blue-500" /> Live Demo URL
                </label>
                <input
                  name="link"
                  value={proj.link}
                  onChange={(e) => handleChange(index, e)}
                  className={`${inputBaseClass} text-sm`}
                  placeholder="https://your-demo.com"
                />
              </div>

              {/* GitHub Link */}
              <div className="space-y-1">
                <label className={labelBaseClass}>
                  <GithubLogo size={14} weight="bold" className="text-slate-700" /> Repository Link
                </label>
                <input
                  name="githubLink"
                  value={proj.githubLink}
                  onChange={(e) => handleChange(index, e)}
                  className={`${inputBaseClass} text-sm`}
                  placeholder="github.com/username/repo"
                />
              </div>

              {/* Technologies */}
              <div className="md:col-span-2 space-y-1">
                <label className={labelBaseClass}>
                  <Code size={14} weight="bold" className="text-emerald-500" /> Stack / Technologies
                </label>
                <input
                  name="technologies"
                  value={proj.technologies}
                  onChange={(e) => handleChange(index, e)}
                  className={inputBaseClass}
                  placeholder="React, Tailwind CSS, TypeScript..."
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2 space-y-1">
                <label className={labelBaseClass}>Project Description</label>
                <textarea
                  name="description"
                  value={proj.description}
                  onChange={(e) => handleChange(index, e)}
                  className={`${inputBaseClass} h-36 resize-none leading-relaxed`}
                  placeholder="What problem did this solve? What was your specific contribution?"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Tip */}
      {projects.length > 0 && (
        <div className="flex items-center justify-center gap-3 py-4">
          <div className="h-px w-12 bg-slate-100" />
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
            End of Projects
          </p>
          <div className="h-px w-12 bg-slate-100" />
        </div>
      )}
    </div>
  );
}