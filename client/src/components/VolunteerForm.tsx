import React from "react";
import { HandHeart, Calendar, Trash, Plus, Heartbeat } from "@phosphor-icons/react";

interface Volunteer {
  id?: number;
  organization: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface Props {
  volunteerWork: Volunteer[];
  setVolunteerWork: (volunteer: Volunteer[]) => void;
}

export default function VolunteerForm({ volunteerWork, setVolunteerWork }: Props) {
  const addVolunteer = () => {
    setVolunteerWork([
      ...volunteerWork,
      { organization: "", role: "", startDate: "", endDate: "", description: "" }
    ]);
  };

  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const newList = [...volunteerWork];
    newList[index] = { ...newList[index], [name]: value };
    setVolunteerWork(newList);
  };

  const removeVolunteer = (index: number) => {
    setVolunteerWork(volunteerWork.filter((_, i) => i !== index));
  };

  const labelClass = "text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1.5 flex items-center gap-2 ml-1";
  const inputClass = "w-full p-4 bg-slate-50 border-2 border-transparent focus:border-red-500 focus:bg-white rounded-2xl outline-none font-semibold transition-all placeholder:text-slate-300";

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 text-left pb-10">

      {/* Header Section */}
      <div className="border-b border-slate-100 pb-5 flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-50 rounded-xl">
              <HandHeart size={28} weight="fill" className="text-red-500" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Volunteer Experience</h2>
          </div>
          <p className="text-slate-500 font-medium text-sm">Showcase your contributions to the community and social causes.</p>
        </div>
        <button
          onClick={addVolunteer}
          className="flex items-center gap-2 bg-red-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-red-600 transition-all active:scale-95 shadow-lg shadow-red-100"
        >
          <Plus size={18} weight="bold" /> Add Experience
        </button>
      </div>

      {/* Empty State */}
      {volunteerWork.length === 0 && (
        <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-[3rem] bg-slate-50/50">
          <Heartbeat size={48} weight="thin" className="mx-auto text-slate-300 mb-4" />
          <p className="text-slate-400 font-medium">No volunteer work added yet. Shared impact counts!</p>
        </div>
      )}

      {/* Volunteer Work List */}
      <div className="space-y-8">
        {volunteerWork.map((vol, index) => (
          <div
            key={index}
            className="group relative bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-red-500/5 transition-all animate-in zoom-in-95"
          >
            {/* Remove Button */}
            <button
              onClick={() => removeVolunteer(index)}
              className="absolute -top-3 -right-3 p-2.5 bg-white text-slate-300 rounded-full shadow-md border border-slate-100 hover:text-red-500 hover:border-red-100 transition-all z-10"
              title="Remove entry"
            >
              <Trash size={20} weight="bold" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {/* Organization */}
              <div className="space-y-1">
                <label className={labelClass}>Organization *</label>
                <input
                  name="organization"
                  value={vol.organization}
                  onChange={(e) => handleChange(index, e)}
                  className={`${inputClass} text-slate-800`}
                  placeholder="e.g. Red Cross / Local Charity"
                />
              </div>

              {/* Role */}
              <div className="space-y-1">
                <label className={labelClass}>Your Role *</label>
                <input
                  name="role"
                  value={vol.role}
                  onChange={(e) => handleChange(index, e)}
                  className={inputClass}
                  placeholder="e.g. Community Coordinator"
                />
              </div>

              {/* Start Date */}
              <div className="space-y-1">
                <label className={labelClass}>Start Date</label>
                <div className="relative">
                  <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    name="startDate"
                    value={vol.startDate}
                    onChange={(e) => handleChange(index, e)}
                    className={`${inputClass} pl-12`}
                    placeholder="e.g. Jan 2022"
                  />
                </div>
              </div>

              {/* End Date */}
              <div className="space-y-1">
                <label className={labelClass}>End Date</label>
                <div className="relative">
                  <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    name="endDate"
                    value={vol.endDate}
                    onChange={(e) => handleChange(index, e)}
                    className={`${inputClass} pl-12`}
                    placeholder="e.g. Present"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="md:col-span-2 space-y-1">
                <label className={labelClass}>Impact & Responsibilities</label>
                <textarea
                  name="description"
                  value={vol.description}
                  onChange={(e) => handleChange(index, e)}
                  className={`${inputClass} h-36 resize-none leading-relaxed`}
                  placeholder="Describe your key achievements and the positive change you helped create..."
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Tip */}
      {volunteerWork.length > 0 && (
        <div className="text-center pt-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Giving back shows leadership and empathy.
          </p>
        </div>
      )}
    </div>
  );
}