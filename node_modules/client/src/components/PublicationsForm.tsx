import React from "react";
import { Book, Globe, Calendar, Trash, Plus, Quotes, Notepad } from "@phosphor-icons/react";

interface Publication {
    id?: number;
    name: string;
    publisher: string;
    releaseDate: string;
    url: string;
    summary: string;
}

interface Props {
    publications: Publication[];
    setPublications: (pubs: Publication[]) => void;
}

export default function PublicationsForm({ publications, setPublications }: Props) {
    const addPublication = () => {
        setPublications([
            ...publications,
            { name: "", publisher: "", releaseDate: "", url: "", summary: "" }
        ]);
    };

    const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const newList = [...publications];
        newList[index] = { ...newList[index], [name]: value };
        setPublications(newList);
    };

    const removePublication = (index: number) => {
        setPublications(publications.filter((_, i) => i !== index));
    };

    const inputBaseClass = "w-full py-4 bg-slate-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl outline-none transition-all font-medium text-slate-700 placeholder:text-slate-300";
    const labelBaseClass = "text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2 flex items-center gap-2 ml-1";

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 text-left pb-10">

            {/* Header Section */}
            <div className="border-b border-slate-100 pb-5 flex justify-between items-end">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-emerald-50 rounded-xl">
                            <Book size={28} weight="fill" className="text-emerald-600" />
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Publications</h2>
                    </div>
                    <p className="text-slate-500 font-medium text-sm">Research papers, technical articles, or books you've authored.</p>
                </div>
                <button
                    onClick={addPublication}
                    className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-emerald-700 transition-all active:scale-95 shadow-lg shadow-emerald-100"
                >
                    <Plus size={18} weight="bold" /> Add Publication
                </button>
            </div>

            {/* Empty State */}
            {publications.length === 0 && (
                <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-[3rem] bg-slate-50/40">
                    <Notepad size={48} weight="thin" className="mx-auto text-slate-300 mb-4" />
                    <p className="text-slate-400 font-medium">No publications listed yet. Share your knowledge!</p>
                </div>
            )}

            {/* Publications Grid */}
            <div className="grid grid-cols-1 gap-8">
                {publications.map((pub, index) => (
                    <div
                        key={index}
                        className="group relative bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-emerald-500/5 transition-all animate-in zoom-in-95"
                    >
                        <button
                            onClick={() => removePublication(index)}
                            className="absolute -top-3 -right-3 p-2.5 bg-white text-slate-300 rounded-full shadow-md border border-slate-100 hover:text-red-500 hover:border-red-100 transition-all z-10"
                            title="Remove publication"
                        >
                            <Trash size={20} weight="bold" />
                        </button>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                            {/* Title */}
                            <div className="md:col-span-2 space-y-1">
                                <label className={labelBaseClass}>Publication Name / Title *</label>
                                <div className="relative">
                                    <Quotes size={20} weight="bold" className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400/50" />
                                    <input
                                        name="name"
                                        value={pub.name}
                                        onChange={(e) => handleChange(index, e)}
                                        className={`${inputBaseClass} pl-12 text-lg font-bold`}
                                        placeholder="e.g. Modern Web Architecture"
                                    />
                                </div>
                            </div>

                            {/* Publisher */}
                            <div className="space-y-1">
                                <label className={labelBaseClass}>Publisher / Journal</label>
                                <input
                                    name="publisher"
                                    value={pub.publisher}
                                    onChange={(e) => handleChange(index, e)}
                                    className={`${inputBaseClass} px-5`}
                                    placeholder="e.g. IEEE, Medium, or Personal Blog"
                                />
                            </div>

                            {/* Release Date */}
                            <div className="space-y-1">
                                <label className={labelBaseClass}>Release Date</label>
                                <div className="relative">
                                    <Calendar size={18} weight="bold" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        name="releaseDate"
                                        value={pub.releaseDate}
                                        onChange={(e) => handleChange(index, e)}
                                        className={`${inputBaseClass} pl-12 pr-5`}
                                        placeholder="e.g. June 2026"
                                    />
                                </div>
                            </div>

                            {/* URL */}
                            <div className="md:col-span-2 space-y-1">
                                <label className={labelBaseClass}>
                                    <Globe size={14} weight="bold" className="text-blue-500" /> Publication URL
                                </label>
                                <div className="relative">
                                    <Globe size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        name="url"
                                        value={pub.url}
                                        onChange={(e) => handleChange(index, e)}
                                        className={`${inputBaseClass} pl-12 pr-5 text-sm`}
                                        placeholder="https://doi.org/... or https://medium.com/..."
                                    />
                                </div>
                            </div>

                            {/* Summary */}
                            <div className="md:col-span-2 space-y-1">
                                <label className={labelBaseClass}>Summary</label>
                                <textarea
                                    name="summary"
                                    value={pub.summary}
                                    onChange={(e) => handleChange(index, e)}
                                    className={`${inputBaseClass} px-5 h-28 resize-none leading-relaxed shadow-inner`}
                                    placeholder="Describe the key takeaways or the impact of your work..."
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer Tip */}
            {publications.length > 0 && (
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] text-center pt-4">
                    Research & Thought Leadership
                </p>
            )}
        </div>
    );
}