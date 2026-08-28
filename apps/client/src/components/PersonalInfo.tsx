import React from "react";
import {
    User, Envelope, Phone, MapPin,
    Globe, GithubLogo, LinkedinLogo,
    Briefcase, IdentificationCard, ImageSquare, Trash,
    TelegramLogo, GenderIntersex, Calendar, Flag, PhoneCall
} from "@phosphor-icons/react";

interface Props {
    data: any;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    onImageChange?: (imageUrl: string) => void;
}

export default function PersonalInfo({ data, onChange, onImageChange }: Props) {
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && onImageChange) {
            const reader = new FileReader();
            reader.onloadend = () => {
                onImageChange(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const inputClass = "w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none transition-all font-medium shadow-sm text-slate-700";
    const labelClass = "text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1 block mb-2";
    const iconClass = "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400";

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 text-left pb-10">
            {/* Header Section */}
            <div className="border-b border-slate-100 pb-5">
                <div className="flex items-center gap-3 mb-2">
                    <IdentificationCard size={32} weight="duotone" className="text-blue-600" />
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Primary Profile</h2>
                </div>
                <p className="text-slate-500 font-medium">This information will appear at the top of your resume.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

                {/* Photo Upload Section */}
                <div className="md:col-span-2 flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 rounded-[2.5rem] bg-slate-50/30 hover:bg-slate-50 hover:border-blue-200 transition-all group relative overflow-hidden">
                    {data.avatarUrl ? (
                        <div className="relative w-36 h-36">
                            <img
                                src={data.avatarUrl}
                                alt="Profile"
                                className="w-full h-full object-cover rounded-4xl shadow-xl ring-4 ring-white"
                            />
                            <button
                                onClick={() => onImageChange?.("")}
                                className="absolute -top-2 -right-2 bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600 transition-transform hover:scale-110 active:scale-95"
                            >
                                <Trash size={16} weight="bold" />
                            </button>
                        </div>
                    ) : (
                        <label className="flex flex-col items-center cursor-pointer w-full py-4">
                            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 group-hover:shadow-blue-100 transition-all duration-300">
                                <ImageSquare size={40} weight="duotone" className="text-blue-500" />
                            </div>
                            <span className="text-sm font-black text-slate-700">Upload Photo</span>
                            <span className="text-xs text-slate-400 mt-1 font-medium">PNG or JPG up to 2MB</span>
                            <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                        </label>
                    )}
                </div>

                {/* Full Name */}
                <div className="md:col-span-2 space-y-2">
                    <label className={labelClass}>Full Name *</label>
                    <div className="relative">
                        <User size={18} className={iconClass} />
                        <input
                            name="fullName"
                            required
                            value={data.fullName || ""}
                            onChange={onChange}
                            className={`${inputClass} font-bold text-lg`}
                            placeholder="e.g. Abebe Bikila"
                        />
                    </div>
                </div>

                {/* Job Title */}
                <div className="space-y-2">
                    <label className={labelClass}>Professional Title</label>
                    <div className="relative">
                        <Briefcase size={18} className={iconClass} />
                        <input
                            name="jobTitle"
                            value={data.jobTitle || ""}
                            onChange={onChange}
                            className={inputClass}
                            placeholder="e.g. Senior Software Engineer"
                        />
                    </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                    <label className={labelClass}>Location</label>
                    <div className="relative">
                        <MapPin size={18} className={iconClass} />
                        <input
                            name="location"
                            value={data.location || ""}
                            onChange={onChange}
                            className={inputClass}
                            placeholder="Addis Ababa, Ethiopia"
                        />
                    </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                    <label className={labelClass}>Email Address *</label>
                    <div className="relative">
                        <Envelope size={18} className={iconClass} />
                        <input
                            name="email"
                            type="email"
                            required
                            value={data.email || ""}
                            onChange={onChange}
                            className={inputClass}
                            placeholder="name@example.com"
                        />
                    </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                    <label className={labelClass}>Phone Number</label>
                    <div className="relative">
                        <Phone size={18} className={iconClass} />
                        <input
                            name="phoneNumber"
                            value={data.phoneNumber || ""}
                            onChange={onChange}
                            className={inputClass}
                            placeholder="+251 9..."
                        />
                    </div>
                </div>

                {/* Alternate Phone */}
                <div className="space-y-2">
                    <label className={labelClass}>Alt. Phone (Optional)</label>
                    <div className="relative">
                        <PhoneCall size={18} className={iconClass} />
                        <input
                            name="altPhone"
                            value={data.altPhone || ""}
                            onChange={onChange}
                            className={inputClass}
                            placeholder="Secondary number"
                        />
                    </div>
                </div>

                {/* Nationality */}
                <div className="space-y-2">
                    <label className={labelClass}>Nationality</label>
                    <div className="relative">
                        <Flag size={18} className={iconClass} />
                        <input
                            name="nationality"
                            value={data.nationality || ""}
                            onChange={onChange}
                            className={inputClass}
                            placeholder="Ethiopian"
                        />
                    </div>
                </div>

                {/* Gender & Age */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className={labelClass}>Gender</label>
                        <div className="relative">
                            <GenderIntersex size={18} className={iconClass} />
                            <select
                                name="gender"
                                value={data.gender || ""}
                                onChange={onChange}
                                className={`${inputClass} appearance-none cursor-pointer`}
                            >
                                <option value="">Select</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className={labelClass}>Age</label>
                        <div className="relative">
                            <Calendar size={18} className={iconClass} />
                            <input
                                name="age"
                                value={data.age || ""}
                                onChange={onChange}
                                className={inputClass}
                                placeholder="Age"
                            />
                        </div>
                    </div>
                </div>

                {/* Online Presence */}
                <div className="md:col-span-2 pt-10 mt-4 border-t border-slate-100">
                    <div className="flex items-center gap-3 mb-8">
                        <Globe size={24} weight="duotone" className="text-slate-400" />
                        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Online Presence</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Telegram */}
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-slate-400 mb-1 ml-1">
                                <TelegramLogo size={16} />
                                <span className="text-[10px] font-black uppercase tracking-wider">Telegram</span>
                            </div>
                            <input
                                name="telegram"
                                value={data.telegram || ""}
                                onChange={onChange}
                                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:bg-white transition-all text-sm font-medium"
                                placeholder="@username"
                            />
                        </div>

                        {/* LinkedIn */}
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-slate-400 mb-1 ml-1">
                                <LinkedinLogo size={16} />
                                <span className="text-[10px] font-black uppercase tracking-wider">LinkedIn</span>
                            </div>
                            <input
                                name="linkedin"
                                value={data.linkedin || ""}
                                onChange={onChange}
                                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:bg-white transition-all text-sm font-medium"
                                placeholder="linkedin.com/in/username"
                            />
                        </div>

                        {/* GitHub */}
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-slate-400 mb-1 ml-1">
                                <GithubLogo size={16} />
                                <span className="text-[10px] font-black uppercase tracking-wider">GitHub</span>
                            </div>
                            <input
                                name="github"
                                value={data.github || ""}
                                onChange={onChange}
                                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:bg-white transition-all text-sm font-medium"
                                placeholder="github.com/username"
                            />
                        </div>

                        {/* Website */}
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-slate-400 mb-1 ml-1">
                                <Globe size={16} />
                                <span className="text-[10px] font-black uppercase tracking-wider">Portfolio</span>
                            </div>
                            <input
                                name="website"
                                value={data.website || ""}
                                onChange={onChange}
                                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 focus:bg-white transition-all text-sm font-medium"
                                placeholder="yourportfolio.com"
                            />
                        </div>
                    </div>
                </div>

                {/* Summary */}
                <div className="md:col-span-2 space-y-2 pt-6">
                    <label className={labelClass}>Professional Summary</label>
                    <textarea
                        name="summary"
                        value={data.summary || ""}
                        onChange={onChange}
                        className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-4xl h-48 outline-none transition-all font-medium resize-none shadow-inner text-slate-700 leading-relaxed"
                        placeholder="Highlight your key achievements and what makes you a great candidate..."
                    />
                </div>
            </div>
        </div>
    );
}