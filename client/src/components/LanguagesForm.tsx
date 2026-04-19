import React from "react";
import { Translate, Trash, Plus, ChatCircleText } from "@phosphor-icons/react";

interface Language {
    id?: number;
    name: string;
    proficiency: string;
}

interface Props {
    languages: Language[];
    setLanguages: (langs: Language[]) => void;
}

export default function LanguagesForm({ languages, setLanguages }: Props) {
    const addLanguage = () => {
        setLanguages([...languages, { name: "", proficiency: "Fluent" }]);
    };

    const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const newList = [...languages];
        newList[index] = { ...newList[index], [name]: value };
        setLanguages(newList);
    };

    const removeLanguage = (index: number) => {
        setLanguages(languages.filter((_, i) => i !== index));
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 text-left pb-10">

            {/* Header Section */}
            <div className="border-b border-slate-100 pb-5 flex justify-between items-end">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-orange-50 rounded-xl">
                            <Translate size={28} weight="fill" className="text-orange-500" />
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Languages</h2>
                    </div>
                    <p className="text-slate-500 font-medium text-sm">Highlight your communication skills for global opportunities.</p>
                </div>
                <button
                    onClick={addLanguage}
                    className="flex items-center gap-2 bg-orange-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-orange-600 transition-all active:scale-95 shadow-lg shadow-orange-100"
                >
                    <Plus size={18} weight="bold" /> Add Language
                </button>
            </div>

            {/* Empty State */}
            {languages.length === 0 && (
                <div className="py-16 text-center border-2 border-dashed border-slate-100 rounded-[2.5rem] bg-slate-50/50">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <Translate size={32} weight="thin" className="text-slate-300" />
                    </div>
                    <p className="text-slate-400 font-medium">No languages listed yet.</p>
                </div>
            )}

            {/* Languages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {languages.map((lang, index) => (
                    <div
                        key={index}
                        className="group flex items-center gap-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/5 transition-all animate-in zoom-in-95"
                    >
                        <div className="flex-1 space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] flex items-center gap-2 ml-1">
                                    <ChatCircleText size={14} weight="bold" className="text-orange-400" />
                                    Language
                                </label>
                                <input
                                    name="name"
                                    value={lang.name}
                                    onChange={(e) => handleChange(index, e)}
                                    className="w-full px-4 py-3 bg-slate-50 rounded-xl font-bold text-slate-800 outline-none border-2 border-transparent focus:border-orange-500 focus:bg-white transition-all text-sm"
                                    placeholder="e.g. English"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">
                                    Proficiency Level
                                </label>
                                <div className="relative">
                                    <select
                                        name="proficiency"
                                        value={lang.proficiency}
                                        onChange={(e) => handleChange(index, e)}
                                        className="w-full appearance-none px-4 py-2.5 bg-orange-50/50 border border-orange-100 rounded-xl text-xs font-black text-orange-600 outline-none focus:ring-2 focus:ring-orange-500/20 cursor-pointer transition-all"
                                    >
                                        <option value="Native">Native Speaker</option>
                                        <option value="Fluent">Fluent / Full Professional</option>
                                        <option value="Professional">Professional Working</option>
                                        <option value="Intermediate">Limited Working (Intermediate)</option>
                                        <option value="Elementary">Elementary Proficiency</option>
                                    </select>
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-orange-400">
                                        <Plus size={12} weight="bold" className="rotate-45" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => removeLanguage(index)}
                            className="p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100"
                            title="Remove language"
                        >
                            <Trash size={20} weight="bold" />
                        </button>
                    </div>
                ))}
            </div>

            {/* Hint */}
            {languages.length > 0 && (
                <div className="flex items-center justify-center gap-2 text-slate-400">
                    <div className="h-px w-8 bg-slate-100" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Global Reach</span>
                    <div className="h-px w-8 bg-slate-100" />
                </div>
            )}
        </div>
    );
}