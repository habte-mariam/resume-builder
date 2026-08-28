import React from "react";
import { Heart, Trash, Plus, Sparkle } from "@phosphor-icons/react";

interface Interest {
  id?: number;
  name: string;
}

interface Props {
  interests: Interest[];
  setInterests: (interests: Interest[]) => void;
}

export default function InterestsForm({ interests, setInterests }: Props) {
  const addInterest = () => {
    setInterests([...interests, { name: "" }]);
  };

  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const newList = [...interests];
    newList[index] = { ...newList[index], name: value };
    setInterests(newList);
  };

  const removeInterest = (index: number) => {
    setInterests(interests.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 text-left pb-10">

      {/* Header Section */}
      <div className="border-b border-slate-100 pb-5 flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-pink-50 rounded-xl">
              <Heart size={28} weight="fill" className="text-pink-500" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Interests</h2>
          </div>
          <p className="text-slate-500 font-medium text-sm">Mention hobbies that show your personality or team fit.</p>
        </div>
        <button
          onClick={addInterest}
          className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
        >
          <Plus size={18} weight="bold" /> Add Interest
        </button>
      </div>

      {/* Empty State */}
      {interests.length === 0 && (
        <div className="py-12 text-center border-2 border-dashed border-slate-100 rounded-4xl bg-slate-50/50">
          <Sparkle size={40} weight="thin" className="mx-auto text-slate-300 mb-3" />
          <p className="text-slate-400 text-sm font-medium">No interests added. Share what you love!</p>
        </div>
      )}

      {/* Interests Chips Grid */}
      <div className="flex flex-wrap gap-4">
        {interests.map((interest, index) => (
          <div
            key={index}
            className="group flex items-center gap-3 bg-white pl-5 pr-3 py-3 rounded-2xl border border-slate-200 shadow-sm hover:border-pink-300 hover:shadow-md hover:shadow-pink-500/5 transition-all animate-in zoom-in-95"
          >
            <Sparkle size={16} weight="fill" className="text-pink-400 group-hover:rotate-12 transition-transform" />
            <input
              autoFocus={!interest.name}
              value={interest.name}
              onChange={(e) => handleChange(index, e)}
              className="font-bold text-slate-700 outline-none bg-transparent min-w-30 w-auto placeholder:text-slate-300 placeholder:font-medium"
              placeholder="e.g. Open Source"
            />
            <button
              onClick={() => removeInterest(index)}
              className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
              title="Remove"
            >
              <Trash size={18} weight="bold" />
            </button>
          </div>
        ))}
      </div>

      {/* Suggested Tip */}
      {interests.length > 0 && (
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center pt-4">
          Tip: Include interests that highlight soft skills like "Team Sports" or "Volunteering"
        </p>
      )}
    </div>
  );
}