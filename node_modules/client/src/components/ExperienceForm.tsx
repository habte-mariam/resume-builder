import React from "react";
import {
  Briefcase, MapPin, Calendar, Trash, Plus, Buildings, IdentificationBadge
} from "@phosphor-icons/react";

interface Experience {
  id: number;
  profileId?: number;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

interface Props {
  experience: Experience[];
  setexperience: (experience: Experience[]) => void;
}

export default function ExperienceForm({ experience, setexperience }: Props) {

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now(),
      company: "",
      role: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: ""
    };
    setexperience([...experience, newExp]);
  };

  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const newexperience = [...experience];

    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      newexperience[index] = {
        ...newexperience[index],
        [name]: checked,
        endDate: checked ? "" : newexperience[index].endDate
      };
    } else {
      newexperience[index] = { ...newexperience[index], [name]: value };
    }
    setexperience(newexperience);
  };

  const removeExperience = (index: number) => {
    setexperience(experience.filter((_, i) => i !== index));
  };

  const inputClass = "w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-sm font-medium";
  const labelClass = "text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2 block ml-1";
  const iconClass = "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400";

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Header Section */}
      <div className="border-b border-slate-100 pb-6 flex justify-between items-end">
        <div>
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
            <Briefcase size={28} weight="fill" className="text-blue-600" />
            Work Experience
          </h3>
          <p className="text-slate-500 text-sm mt-1">List your professional history, including internships and freelance work.</p>
        </div>
      </div>

      {/* Empty State */}
      {experience.length === 0 ? (
        <div className="border-2 border-dashed border-slate-200 rounded-4xl p-12 text-center bg-slate-50/50">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-300">
            <Briefcase size={32} weight="duotone" />
          </div>
          <h4 className="text-slate-900 font-bold">No experience added yet</h4>
          <p className="text-slate-500 text-sm mt-1 mb-6">Adding work history increases your chances of getting hired.</p>
          <button
            onClick={addExperience}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
          >
            <Plus size={18} weight="bold" /> Add Work History
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {experience.map((exp, index) => (
            <div
              key={exp.id}
              className="group relative bg-white border border-slate-100 rounded-4xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all animate-in zoom-in-95 duration-300"
            >
              {/* Floating Trash Button */}
              <button
                onClick={() => removeExperience(index)}
                className="absolute top-4 right-4 p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100 z-10"
                title="Remove Entry"
              >
                <Trash size={20} weight="bold" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Company Name */}
                <div className="relative">
                  <label className={labelClass}>Company Name</label>
                  <Buildings size={18} className={iconClass} />
                  <input
                    name="company"
                    value={exp.company}
                    onChange={(e) => handleChange(index, e)}
                    className={inputClass}
                    placeholder="e.g. Google or Ethio Telecom"
                    autoComplete="organization"
                  />
                </div>

                {/* Job Role */}
                <div className="relative">
                  <label className={labelClass}>Job Title / Role</label>
                  <IdentificationBadge size={18} className={iconClass} />
                  <input
                    name="role"
                    value={exp.role}
                    onChange={(e) => handleChange(index, e)}
                    className={inputClass}
                    placeholder="e.g. Senior Software Engineer"
                    autoComplete="organization-title"
                  />
                </div>

                {/* Location */}
                <div className="md:col-span-2 relative">
                  <label className={labelClass}>Location</label>
                  <MapPin size={18} className={iconClass} />
                  <input
                    name="location"
                    value={exp.location}
                    onChange={(e) => handleChange(index, e)}
                    className={inputClass}
                    placeholder="e.g. Addis Ababa, Ethiopia or Remote"
                  />
                </div>

                {/* Start Date */}
                <div className="relative">
                  <label className={labelClass}>Start Date</label>
                  <Calendar size={18} className={iconClass} />
                  <input
                    name="startDate"
                    value={exp.startDate}
                    onChange={(e) => handleChange(index, e)}
                    className={inputClass}
                    placeholder="e.g. Jan 2020"
                  />
                </div>

                {/* End Date */}
                <div className="relative">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">End Date</label>
                    <label className="flex items-center gap-2 cursor-pointer group/toggle">
                      <input
                        type="checkbox"
                        name="current"
                        checked={exp.current}
                        onChange={(e) => handleChange(index, e)}
                        className="sr-only peer"
                      />
                      <div className="w-7 h-4 bg-slate-200 rounded-full peer peer-checked:bg-blue-600 transition-all relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:after:translate-x-3"></div>
                      <span className={`text-[10px] font-bold uppercase transition-colors ${exp.current ? "text-blue-600" : "text-slate-400"}`}>Current</span>
                    </label>
                  </div>
                  <div className="relative">
                    <Calendar size={18} className={iconClass} />
                    <input
                      name="endDate"
                      disabled={exp.current}
                      value={exp.current ? "" : exp.endDate}
                      onChange={(e) => handleChange(index, e)}
                      className={`${inputClass} ${exp.current ? "bg-slate-100/50 text-slate-400 border-dashed opacity-60" : ""}`}
                      placeholder={exp.current ? "Present" : "e.g. Dec 2023"}
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="md:col-span-2 space-y-2">
                  <label className={labelClass}>Role Summary & Key Achievements</label>
                  <textarea
                    name="description"
                    value={exp.description}
                    onChange={(e) => handleChange(index, e)}
                    className={`${inputClass} pl-4 min-h-35 py-3 resize-none`}
                    placeholder="• Developed and maintained web applications...&#10;• Led a team of 5 developers to deliver projects on time..."
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full-width Add Button */}
      {experience.length > 0 && (
        <button
          onClick={addExperience}
          className="w-full py-4 border-2 border-dashed border-blue-100 rounded-3xl bg-blue-50/30 text-blue-600 font-black flex items-center justify-center gap-2 hover:bg-blue-50 hover:border-blue-200 transition-all active:scale-[0.99] group"
        >
          <div className="bg-blue-600 text-white p-1 rounded-lg group-hover:scale-110 transition-transform">
            <Plus size={16} weight="bold" />
          </div>
          Add Another Experience
        </button>
      )}
    </div>
  );
}