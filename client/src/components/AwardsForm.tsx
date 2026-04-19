import React from "react";
import { Trophy, Medal, Link, Calendar, Trash, Plus, Certificate } from "@phosphor-icons/react";

interface Award {
  id?: number;
  title: string;
  issuer: string;
  date: string;
  url: string;
  description: string;
}

interface Props {
  awards: Award[];
  setAwards: (awards: Award[]) => void;
}

export default function AwardsForm({ awards, setAwards }: Props) {
  const addAward = () => {
    setAwards([...awards, { title: "", issuer: "", date: "", url: "", description: "" }]);
  };

  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const newAwards = [...awards];
    newAwards[index] = { ...newAwards[index], [name]: value };
    setAwards(newAwards);
  };

  const removeAward = (index: number) => {
    setAwards(awards.filter((_, i) => i !== index));
  };

  const inputClass = "w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-sm font-medium";
  const labelClass = "text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2 block ml-1";
  const iconClass = "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400";

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Section */}
      <div className="border-b border-slate-100 pb-6">
        <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
          <Trophy size={28} weight="fill" className="text-amber-500" />
          Awards & Certifications
        </h3>
        <p className="text-slate-500 text-sm mt-1">Showcase your achievements, honors, and professional certifications.</p>
      </div>

      {/* Empty State */}
      {awards.length === 0 ? (
        <div className="border-2 border-dashed border-slate-200 rounded-4xl p-12 text-center bg-slate-50/50">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4">
            <Medal size={32} weight="duotone" className="text-slate-300" />
          </div>
          <h4 className="text-slate-900 font-bold">No awards added yet</h4>
          <p className="text-slate-500 text-sm mt-1 mb-6">Highlight your recognition to stand out to employers.</p>
          <button
            onClick={addAward}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all active:scale-95"
          >
            <Plus size={18} weight="bold" /> Add First Award
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {awards.map((award, index) => (
            <div
              key={index}
              className="group relative bg-white border border-slate-100 rounded-4xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all animate-in zoom-in-95 duration-300"
            >
              {/* Floating Trash Button */}
              <button
                onClick={() => removeAward(index)}
                className="absolute top-4 right-4 p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100"
                title="Remove Entry"
              >
                <Trash size={20} weight="bold" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Award Title */}
                <div className="relative">
                  <label className={labelClass}>Award / Certification Title</label>
                  <Medal size={18} className={iconClass} />
                  <input
                    name="title"
                    value={award.title}
                    onChange={(e) => handleChange(index, e)}
                    className={inputClass}
                    placeholder="e.g. Employee of the Month"
                    autoComplete="off"
                  />
                </div>

                {/* Issuer */}
                <div className="relative">
                  <label className={labelClass}>Issuing Organization</label>
                  <Certificate size={18} className={iconClass} />
                  <input
                    name="issuer"
                    value={award.issuer}
                    onChange={(e) => handleChange(index, e)}
                    className={inputClass}
                    placeholder="e.g. Google Cloud / Microsoft"
                    autoComplete="organization"
                  />
                </div>

                {/* Date */}
                <div className="relative">
                  <label className={labelClass}>Date Received</label>
                  <Calendar size={18} className={iconClass} />
                  <input
                    name="date"
                    value={award.date}
                    onChange={(e) => handleChange(index, e)}
                    className={inputClass}
                    placeholder="e.g. March 2024"
                  />
                </div>

                {/* URL */}
                <div className="relative">
                  <label className={labelClass}>Credential URL</label>
                  <Link size={18} className={iconClass} />
                  <input
                    name="url"
                    value={award.url}
                    onChange={(e) => handleChange(index, e)}
                    className={inputClass}
                    placeholder="e.g. https://verify.com/cert/123"
                  />
                </div>

                {/* Description */}
                <div className="md:col-span-2 space-y-2">
                  <label className={labelClass}>Short Description</label>
                  <textarea
                    name="description"
                    value={award.description}
                    onChange={(e) => handleChange(index, e)}
                    className={`${inputClass} pl-4 min-h-25 py-3 resize-none`}
                    placeholder="Briefly describe why you received this award or what the certification covers..."
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full-width Add Button */}
      {awards.length > 0 && (
        <button
          onClick={addAward}
          className="w-full py-4 border-2 border-dashed border-blue-100 rounded-3xl bg-blue-50/30 text-blue-600 font-black flex items-center justify-center gap-2 hover:bg-blue-50 hover:border-blue-200 transition-all active:scale-[0.99] group"
        >
          <div className="bg-blue-600 text-white p-1 rounded-lg group-hover:scale-110 transition-transform">
            <Plus size={16} weight="bold" />
          </div>
          Add Another Award
        </button>
      )}
    </div>
  );
}