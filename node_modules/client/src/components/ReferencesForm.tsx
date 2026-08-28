import React from "react";
import { Users, Envelope, Phone, Briefcase, Trash, Plus, IdentificationBadge } from "@phosphor-icons/react";

interface Reference {
  id?: number;
  name: string;
  relationship: string;
  company: string;
  email: string;
  phone: string;
}

interface Props {
  references: Reference[];
  setReferences: (refs: Reference[]) => void;
}

export default function ReferencesForm({ references, setReferences }: Props) {
  const addReference = () => {
    setReferences([...references, { name: "", relationship: "", company: "", email: "", phone: "" }]);
  };

  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newList = [...references];
    newList[index] = { ...newList[index], [name]: value };
    setReferences(newList);
  };

  const removeReference = (index: number) => {
    setReferences(references.filter((_, i) => i !== index));
  };

  const labelClass = "text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1.5 flex items-center gap-2 ml-1";
  const inputClass = "w-full font-bold text-slate-800 outline-none border-b-2 border-slate-50 focus:border-purple-500 bg-transparent py-2 transition-all placeholder:text-slate-300 placeholder:font-medium text-sm";

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 text-left pb-10">
      
      {/* Header Section */}
      <div className="border-b border-slate-100 pb-5 flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-50 rounded-xl">
              <Users size={28} weight="fill" className="text-purple-600" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">References</h2>
          </div>
          <p className="text-slate-500 font-medium text-sm">Professional contacts who can verify your skills and work ethic.</p>
        </div>
        <button 
          onClick={addReference} 
          className="flex items-center gap-2 bg-purple-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-purple-700 transition-all active:scale-95 shadow-lg shadow-purple-100"
        >
          <Plus size={18} weight="bold" /> Add Reference
        </button>
      </div>

      {/* Empty State */}
      {references.length === 0 && (
        <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-[3rem] bg-slate-50/50">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
            <Users size={32} weight="thin" className="text-slate-300" />
          </div>
          <p className="text-slate-400 font-medium">No references added yet. Professional trust matters!</p>
        </div>
      )}

      {/* References Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {references.map((ref, index) => (
          <div 
            key={index} 
            className="group relative bg-white p-7 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-purple-500/5 transition-all animate-in zoom-in-95"
          >
            <button
              onClick={() => removeReference(index)}
              className="absolute top-5 right-5 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100"
              title="Remove reference"
            >
              <Trash size={20} weight="bold" />
            </button>

            <div className="space-y-6">
              {/* Reference Name */}
              <div className="space-y-1">
                <label className={labelClass}>Full Name *</label>
                <input 
                  name="name" 
                  value={ref.name} 
                  onChange={(e) => handleChange(index, e)} 
                  className={`${inputClass} text-base`} 
                  placeholder="e.g. John Doe" 
                />
              </div>

              {/* Relationship & Company */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className={labelClass}>
                    <IdentificationBadge size={14} weight="bold" className="text-purple-400" /> Relationship
                  </label>
                  <input 
                    name="relationship" 
                    value={ref.relationship} 
                    onChange={(e) => handleChange(index, e)} 
                    className={inputClass} 
                    placeholder="e.g. Supervisor" 
                  />
                </div>
                <div className="space-y-1">
                  <label className={labelClass}>
                    <Briefcase size={14} weight="bold" className="text-purple-400" /> Company
                  </label>
                  <input 
                    name="company" 
                    value={ref.company} 
                    onChange={(e) => handleChange(index, e)} 
                    className={inputClass} 
                    placeholder="e.g. Tech Corp" 
                  />
                </div>
              </div>

              {/* Contact Info Section */}
              <div className="grid grid-cols-1 gap-4 bg-slate-50/80 p-4 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    <Envelope size={16} weight="bold" className="text-blue-500" />
                  </div>
                  <input 
                    name="email" 
                    value={ref.email} 
                    onChange={(e) => handleChange(index, e)} 
                    className="w-full bg-transparent text-sm font-semibold text-slate-700 outline-none placeholder:text-slate-300" 
                    placeholder="email@example.com" 
                  />
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    <Phone size={16} weight="bold" className="text-emerald-500" />
                  </div>
                  <input 
                    name="phone" 
                    value={ref.phone} 
                    onChange={(e) => handleChange(index, e)} 
                    className="w-full bg-transparent text-sm font-semibold text-slate-700 outline-none placeholder:text-slate-300" 
                    placeholder="+251 9..." 
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Tip */}
      {references.length > 0 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
            Make sure to inform your references before listing them
          </span>
        </div>
      )}
    </div>
  );
}