import React from "react";
import {
    GraduationCap, Calendar, Trash, Plus,
    BookOpen, Certificate, ChartBar, Info
} from "@phosphor-icons/react";

// 1. Logic & Interface Preservation
interface Education {
    id: number;
    profileId?: number;
    school: string;
    degree: string;
    fieldOfStudy: string;
    startDate: string;
    endDate: string;
    gpa: string;
    description: string;
}

interface Props {
    educationList: Education[];
    setEducation: (education: Education[]) => void;
}

export const EducationForm: React.FC<Props> = ({ educationList, setEducation }) => {

    const addEducation = () => {
        const newEdu: Education = {
            id: Date.now(),
            school: "",
            degree: "",
            fieldOfStudy: "",
            startDate: "",
            endDate: "",
            gpa: "",
            description: "",
        };
        setEducation([...educationList, newEdu]);
    };

    const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const newList = [...educationList];
        newList[index] = { ...newList[index], [name]: value };
        setEducation(newList);
    };

    const removeEducation = (index: number) => {
        setEducation(educationList.filter((_, i) => i !== index));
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
                        <GraduationCap size={28} weight="fill" className="text-blue-600" />
                        Education
                    </h3>
                    <p className="text-slate-500 text-sm mt-1">Add your academic qualifications and educational background.</p>
                </div>
            </div>

            {/* Empty State */}
            {educationList.length === 0 ? (
                <div className="border-2 border-dashed border-slate-200 rounded-4xl p-12 text-center bg-slate-50/50">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-300">
                        <GraduationCap size={32} weight="duotone" />
                    </div>
                    <h4 className="text-slate-900 font-bold">No education added yet</h4>
                    <p className="text-slate-500 text-sm mt-1 mb-6">Highlight your credentials to boost your profile strength.</p>
                    <button
                        onClick={addEducation}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
                    >
                        <Plus size={18} weight="bold" /> Add Your Education
                    </button>
                </div>
            ) : (
                <div className="space-y-6">
                    {educationList.map((edu, index) => (
                        <div
                            key={edu.id}
                            className="group relative bg-white border border-slate-100 rounded-4xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all animate-in zoom-in-95 duration-300"
                        >
                            {/* Floating Trash Button */}
                            <button
                                onClick={() => removeEducation(index)}
                                className="absolute top-4 right-4 p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100 z-10"
                                title="Remove Entry"
                            >
                                <Trash size={20} weight="bold" />
                            </button>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* School Name */}
                                <div className="md:col-span-2 relative">
                                    <label className={labelClass}>School / University</label>
                                    <BookOpen size={18} className={iconClass} />
                                    <input
                                        name="school"
                                        value={edu.school}
                                        onChange={(e) => handleChange(index, e)}
                                        className={inputClass}
                                        placeholder="e.g. Addis Ababa University"
                                        autoComplete="off"
                                    />
                                </div>

                                {/* Degree */}
                                <div className="relative">
                                    <label className={labelClass}>Degree</label>
                                    <Certificate size={18} className={iconClass} />
                                    <input
                                        name="degree"
                                        value={edu.degree}
                                        onChange={(e) => handleChange(index, e)}
                                        className={inputClass}
                                        placeholder="e.g. Bachelor of Science"
                                    />
                                </div>

                                {/* Field of Study */}
                                <div className="relative">
                                    <label className={labelClass}>Field of Study</label>
                                    <Info size={18} className={iconClass} />
                                    <input
                                        name="fieldOfStudy"
                                        value={edu.fieldOfStudy}
                                        onChange={(e) => handleChange(index, e)}
                                        className={inputClass}
                                        placeholder="e.g. Computer Science"
                                    />
                                </div>

                                {/* Start Date */}
                                <div className="relative">
                                    <label className={labelClass}>Start Date</label>
                                    <Calendar size={18} className={iconClass} />
                                    <input
                                        name="startDate"
                                        value={edu.startDate}
                                        onChange={(e) => handleChange(index, e)}
                                        className={inputClass}
                                        placeholder="e.g. Sep 2018"
                                    />
                                </div>

                                {/* End Date */}
                                <div className="relative">
                                    <label className={labelClass}>End Date / Expected</label>
                                    <Calendar size={18} className={iconClass} />
                                    <input
                                        name="endDate"
                                        value={edu.endDate}
                                        onChange={(e) => handleChange(index, e)}
                                        className={inputClass}
                                        placeholder="e.g. July 2022"
                                    />
                                </div>

                                {/* GPA */}
                                <div className="md:col-span-2 relative">
                                    <label className={labelClass}>GPA / Result</label>
                                    <ChartBar size={18} className={iconClass} />
                                    <input
                                        name="gpa"
                                        value={edu.gpa}
                                        onChange={(e) => handleChange(index, e)}
                                        className={inputClass}
                                        placeholder="e.g. 3.8 / 4.0 or Distinction"
                                    />
                                </div>

                                {/* Description */}
                                <div className="md:col-span-2 space-y-2">
                                    <label className={labelClass}>Key Achievements / Coursework</label>
                                    <textarea
                                        name="description"
                                        value={edu.description}
                                        onChange={(e) => handleChange(index, e)}
                                        className={`${inputClass} pl-4 min-h-30 py-3 resize-none`}
                                        placeholder="e.g. Specialized in Distributed Systems. Graduated with Honors."
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Full-width Add Button */}
            {educationList.length > 0 && (
                <button
                    onClick={addEducation}
                    className="w-full py-4 border-2 border-dashed border-blue-100 rounded-3xl bg-blue-50/30 text-blue-600 font-black flex items-center justify-center gap-2 hover:bg-blue-50 hover:border-blue-200 transition-all active:scale-[0.99] group"
                >
                    <div className="bg-blue-600 text-white p-1 rounded-lg group-hover:scale-110 transition-transform">
                        <Plus size={16} weight="bold" />
                    </div>
                    Add Another Education Entry
                </button>
            )}
        </div>
    );
};