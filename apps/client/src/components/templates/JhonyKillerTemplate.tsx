import React from 'react';
import {
  Mail, Phone, MapPin, Globe,
  BookOpen, Briefcase,
  User, Star, Heart, Award, FolderGit2,
  FileText, Users, Send
} from 'lucide-react';

// --- TypeScript Interfaces (100% Schema Compliant) ---

export interface ProfileData {
  avatarUrl?: string;
  fullName?: string;
  jobTitle?: string;
  email?: string;
  phoneNumber?: string;
  phone?: string;
  altPhone?: string;
  location?: string;
  telegram?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  summary?: string;
  nationality?: string;
  gender?: string;
  age?: number | string;
}

export interface SkillItem {
  name?: string;
  level?: string;
}

export interface LanguageItem {
  name?: string;
  proficiency?: string;
}

export interface EducationItem {
  school?: string;
  startDate?: string;
  endDate?: string;
  degree?: string;
  fieldOfStudy?: string;
  gpa?: string;
  description?: string;
}

export interface ExperienceItem {
  company?: string;
  startDate?: string;
  endDate?: string;
  duration?: string;
  current?: boolean;
  role?: string;
  location?: string;
  description?: string;
}

export interface ProjectItem {
  name?: string;
  description?: string;
  technologies?: string;
  link?: string;
  githubLink?: string;
}

export interface AwardItem {
  title?: string;
  issuer?: string;
  date?: string;
  description?: string;
}

export interface VolunteerItem {
  organization?: string;
  role?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export interface PublicationItem {
  name?: string;
  publisher?: string;
  releaseDate?: string;
  summary?: string;
}

export interface ReferenceItem {
  name?: string;
  relationship?: string;
  company?: string;
  email?: string;
  phone?: string;
}

export interface InterestItem {
  name?: string;
}

export interface ResumeData {
  profile?: ProfileData;
  skills?: (SkillItem | string)[];
  languages?: LanguageItem[];
  education?: EducationItem[];
  experience?: ExperienceItem[];
  projects?: ProjectItem[];
  awards?: AwardItem[];
  volunteer?: VolunteerItem[];
  publications?: PublicationItem[];
  references?: ReferenceItem[];
  interests?: (InterestItem | string)[];
  // Fallbacks for direct properties
  fullName?: string;
  jobTitle?: string;
  email?: string;
  phoneNumber?: string;
  location?: string;
  summary?: string;
  avatarUrl?: string;
  website?: string;
}

interface ResumeProps {
  data: ResumeData | null | undefined;
}

const JhonyKillerTemplate: React.FC<ResumeProps> = ({ data }) => {
  if (!data) return <div className="p-10 text-center">Loading Resume Data...</div>;

  // Extract nested profile or fallback to root properties
  const profile: ProfileData = data.profile || {
    fullName: data.fullName,
    jobTitle: data.jobTitle,
    email: data.email,
    phoneNumber: data.phoneNumber,
    location: data.location,
    summary: data.summary,
    avatarUrl: data.avatarUrl,
    website: data.website,
  };

  const skills = data.skills || [];
  const education = data.education || [];
  const experience = data.experience || [];
  const languages = data.languages || [];
  const projects = data.projects || [];
  const awards = data.awards || [];
  const volunteer = data.volunteer || [];
  const publications = data.publications || [];
  const references = data.references || [];
  const interests = data.interests || [];

  // Skill/Language level parser
  const getLevelWidth = (level?: string) => {
    if (!level) return '60%';
    const l = level.toLowerCase();
    if (l.includes('expert') || l.includes('native') || l.includes('fluent')) return '100%';
    if (l.includes('advanced') || l.includes('proficient')) return '80%';
    if (l.includes('intermediate') || l.includes('medium')) return '60%';
    if (l.includes('beginner') || l.includes('basic')) return '35%';
    return '60%';
  };

  return (
    <div className="max-w-[210mm] min-h-[297mm] mx-auto bg-white shadow-2xl flex text-[#334155] font-sans overflow-hidden print:shadow-none print:m-0">

      {/* --- SIDEBAR (LEFT) --- */}
      <div className="w-[35%] bg-[#2C3E50] text-white flex flex-col justify-between">
        <div>
          {/* Profile Photo Area */}
          <div className="p-8 flex flex-col items-center">
            <div className="w-36 h-36 rounded-full border-4 border-[#5D6D7E] overflow-hidden bg-gray-300 relative mb-4">
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt={profile.fullName || 'Profile'} className="w-full h-full object-cover" />
              ) : (
                <User className="w-full h-full p-6 text-gray-500" />
              )}
            </div>
          </div>

          {/* Contact Section */}
          <div className="px-6 mb-6">
            <h2 className="bg-[#5D6D7E] py-1.5 px-4 text-center text-xs font-bold uppercase tracking-widest mb-3 skew-x-[-10deg]">
              Contact
            </h2>
            <div className="space-y-2.5 text-[10px]">
              {profile.fullName && (
                <div className="flex items-center gap-2.5">
                  <User size={13} className="text-[#AED6F1] shrink-0" />
                  <span className="truncate">{profile.fullName}</span>
                </div>
              )}
              {(profile.phoneNumber || profile.phone) && (
                <div className="flex items-center gap-2.5">
                  <Phone size={13} className="text-[#AED6F1] shrink-0" />
                  <span>{profile.phoneNumber || profile.phone}</span>
                </div>
              )}
              {profile.altPhone && (
                <div className="flex items-center gap-2.5">
                  <Phone size={13} className="text-[#AED6F1] shrink-0" />
                  <span>Alt: {profile.altPhone}</span>
                </div>
              )}
              {profile.email && (
                <div className="flex items-center gap-2.5">
                  <Mail size={13} className="text-[#AED6F1] shrink-0" />
                  <span className="break-all">{profile.email}</span>
                </div>
              )}
              {profile.location && (
                <div className="flex items-center gap-2.5">
                  <MapPin size={13} className="text-[#AED6F1] shrink-0" />
                  <span>{profile.location}</span>
                </div>
              )}
              {profile.telegram && (
                <div className="flex items-center gap-2.5">
                  <Send size={13} className="text-[#AED6F1] shrink-0" />
                  <span>{profile.telegram}</span>
                </div>
              )}
              {profile.website && (
                <div className="flex items-center gap-2.5">
                  <Globe size={13} className="text-[#AED6F1] shrink-0" />
                  <span className="truncate">{profile.website}</span>
                </div>
              )}
            </div>
          </div>

          {/* Skills Section */}
          {skills.length > 0 && (
            <div className="px-6 mb-6">
              <h2 className="bg-[#5D6D7E] py-1.5 px-4 text-center text-xs font-bold uppercase tracking-widest mb-3 skew-x-[-10deg]">
                Skills
              </h2>
              <div className="space-y-2.5">
                {skills.map((skill, i) => {
                  const skillName = typeof skill === 'object' ? skill.name : skill;
                  const skillLevel = typeof skill === 'object' ? skill.level : '';
                  return (
                    <div key={i} className="text-[10px]">
                      <div className="flex justify-between mb-1 uppercase tracking-tight">
                        <span>{skillName}</span>
                      </div>
                      <div className="h-1.5 w-full bg-[#1A252F] rounded-full">
                        <div
                          className="h-full bg-[#AED6F1] rounded-full"
                          style={{ width: getLevelWidth(skillLevel) }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Language Section */}
          {languages.length > 0 && (
            <div className="px-6 mb-6">
              <h2 className="bg-[#5D6D7E] py-1.5 px-4 text-center text-xs font-bold uppercase tracking-widest mb-3 skew-x-[-10deg]">
                Languages
              </h2>
              <div className="space-y-2.5">
                {languages.map((lang, i) => (
                  <div key={i} className="text-[10px]">
                    <div className="flex justify-between mb-1">
                      <span className="uppercase">{lang.name}</span>
                      {lang.proficiency && <span className="text-[9px] text-[#AED6F1]">{lang.proficiency}</span>}
                    </div>
                    <div className="h-1.5 w-full bg-[#1A252F] rounded-full">
                      <div
                        className="h-full bg-white rounded-full"
                        style={{ width: getLevelWidth(lang.proficiency) }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interests Section */}
          {interests.length > 0 && (
            <div className="px-6 mb-6">
              <h2 className="bg-[#5D6D7E] py-1.5 px-4 text-center text-xs font-bold uppercase tracking-widest mb-3 skew-x-[-10deg]">
                Interests
              </h2>
              <div className="flex flex-wrap gap-1.5 text-[10px] text-gray-200">
                {interests.map((item, i) => (
                  <span key={i} className="bg-[#1A252F] px-2 py-0.5 rounded text-[9px]">
                    {typeof item === 'object' ? item.name : item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Hobbies / Icons Bottom Area */}
        <div className="px-6 pb-6">
          <div className="flex justify-around items-center pt-2 border-t border-[#5D6D7E]">
            <Heart size={16} className="text-white opacity-80" />
            <Globe size={16} className="text-white opacity-80" />
            <BookOpen size={16} className="text-white opacity-80" />
            <Star size={16} className="text-white opacity-80" />
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT (RIGHT) --- */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Header Title Area */}
          <div className="bg-[#2C3E50] p-10 text-white flex flex-col justify-center min-h-35">
            <h1 className="text-4xl font-black uppercase tracking-tighter mb-1">
              {profile.fullName || 'Your Name'}
            </h1>
            <h3 className="text-xl font-light tracking-[6px] text-[#AED6F1] uppercase">
              {profile.jobTitle || 'Professional Title'}
            </h3>
          </div>

          {/* Dynamic Sections Container */}
          <div className="p-8 space-y-6">

            {/* Profile Summary */}
            {profile.summary && (
              <section>
                <div className="flex items-center mb-3 overflow-hidden">
                  <div className="bg-[#AED6F1] text-[#2C3E50] p-1.5 pr-10 rounded-r-full flex items-center gap-2.5 w-full relative">
                    <User size={18} />
                    <span className="font-bold uppercase tracking-widest text-xs">Profile</span>
                    <div className="absolute -right-5 top-0 bottom-0 w-16 bg-white skew-x-[-30deg]" />
                  </div>
                </div>
                <p className="text-[11px] leading-relaxed text-justify px-2 italic text-slate-700 whitespace-pre-line">
                  {profile.summary}
                </p>
              </section>
            )}

            {/* Experience Section */}
            {experience.length > 0 && (
              <section>
                <div className="flex items-center mb-3 overflow-hidden">
                  <div className="bg-[#AED6F1] text-[#2C3E50] p-1.5 pr-10 rounded-r-full flex items-center gap-2.5 w-full relative">
                    <Briefcase size={18} />
                    <span className="font-bold uppercase tracking-widest text-xs">Experience</span>
                    <div className="absolute -right-5 top-0 bottom-0 w-16 bg-white skew-x-[-30deg]" />
                  </div>
                </div>
                <div className="space-y-3 px-2 text-[11px]">
                  {experience.map((exp, i) => (
                    <div key={i}>
                      <div className="flex justify-between font-bold text-[#2C3E50] mb-0.5">
                        <span>{exp.role} {exp.company && <span className="font-normal italic">at {exp.company}</span>}</span>
                        <span className="text-[#5D6D7E] text-[10px]">
                          {exp.startDate} - {exp.current ? 'Present' : exp.endDate || exp.duration}
                        </span>
                      </div>
                      {exp.location && <div className="text-[10px] text-gray-500 italic mb-1">{exp.location}</div>}
                      {exp.description && <p className="text-gray-600 leading-snug whitespace-pre-line">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education Section */}
            {education.length > 0 && (
              <section>
                <div className="flex items-center mb-3 overflow-hidden">
                  <div className="bg-[#AED6F1] text-[#2C3E50] p-1.5 pr-10 rounded-r-full flex items-center gap-2.5 w-full relative">
                    <BookOpen size={18} />
                    <span className="font-bold uppercase tracking-widest text-xs">Education</span>
                    <div className="absolute -right-5 top-0 bottom-0 w-16 bg-white skew-x-[-30deg]" />
                  </div>
                </div>
                <div className="space-y-3 px-2 text-[11px]">
                  {education.map((edu, i) => (
                    <div key={i}>
                      <div className="flex justify-between font-bold text-[#2C3E50] mb-0.5">
                        <span>{edu.school}</span>
                        <span className="text-[#5D6D7E] text-[10px]">{edu.startDate} - {edu.endDate}</span>
                      </div>
                      <div className="text-[#3498DB] font-semibold mb-0.5 uppercase text-[10px]">
                        {edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`} {edu.gpa && `| CGPA: ${edu.gpa}`}
                      </div>
                      {edu.description && <p className="text-gray-600 leading-snug">{edu.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects Section */}
            {projects.length > 0 && (
              <section>
                <div className="flex items-center mb-3 overflow-hidden">
                  <div className="bg-[#AED6F1] text-[#2C3E50] p-1.5 pr-10 rounded-r-full flex items-center gap-2.5 w-full relative">
                    <FolderGit2 size={18} />
                    <span className="font-bold uppercase tracking-widest text-xs">Key Projects</span>
                    <div className="absolute -right-5 top-0 bottom-0 w-16 bg-white skew-x-[-30deg]" />
                  </div>
                </div>
                <div className="space-y-3 px-2 text-[11px]">
                  {projects.map((proj, i) => (
                    <div key={i}>
                      <div className="flex justify-between font-bold text-[#2C3E50]">
                        <span>{proj.name}</span>
                        <div className="flex gap-2 text-[10px] text-[#3498DB]">
                          {proj.link && <a href={proj.link} target="_blank" rel="noreferrer">Live</a>}
                          {proj.githubLink && <a href={proj.githubLink} target="_blank" rel="noreferrer">GitHub</a>}
                        </div>
                      </div>
                      {proj.description && <p className="text-gray-600 leading-snug mt-0.5">{proj.description}</p>}
                      {proj.technologies && (
                        <p className="text-[10px] text-[#5D6D7E] italic mt-0.5">Tech: {proj.technologies}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Awards Section */}
            {awards.length > 0 && (
              <section>
                <div className="flex items-center mb-3 overflow-hidden">
                  <div className="bg-[#AED6F1] text-[#2C3E50] p-1.5 pr-10 rounded-r-full flex items-center gap-2.5 w-full relative">
                    <Award size={18} />
                    <span className="font-bold uppercase tracking-widest text-xs">Awards & Certifications</span>
                    <div className="absolute -right-5 top-0 bottom-0 w-16 bg-white skew-x-[-30deg]" />
                  </div>
                </div>
                <div className="space-y-2 px-2 text-[11px]">
                  {awards.map((award, i) => (
                    <div key={i}>
                      <div className="flex justify-between font-semibold text-[#2C3E50]">
                        <span>{award.title} {award.issuer && <span className="font-normal italic"> - {award.issuer}</span>}</span>
                        {award.date && <span className="text-[#5D6D7E] text-[10px]">{award.date}</span>}
                      </div>
                      {award.description && <p className="text-gray-600 text-[10px]">{award.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Volunteer Section */}
            {volunteer.length > 0 && (
              <section>
                <div className="flex items-center mb-3 overflow-hidden">
                  <div className="bg-[#AED6F1] text-[#2C3E50] p-1.5 pr-10 rounded-r-full flex items-center gap-2.5 w-full relative">
                    <Users size={18} />
                    <span className="font-bold uppercase tracking-widest text-xs">Volunteer Work</span>
                    <div className="absolute -right-5 top-0 bottom-0 w-16 bg-white skew-x-[-30deg]" />
                  </div>
                </div>
                <div className="space-y-2.5 px-2 text-[11px]">
                  {volunteer.map((vol, i) => (
                    <div key={i}>
                      <div className="flex justify-between font-bold text-[#2C3E50]">
                        <span>{vol.role} <span className="font-normal italic">at {vol.organization}</span></span>
                        <span className="text-[#5D6D7E] text-[10px]">{vol.startDate} - {vol.endDate}</span>
                      </div>
                      {vol.description && <p className="text-gray-600 leading-snug">{vol.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Publications Section */}
            {publications.length > 0 && (
              <section>
                <div className="flex items-center mb-3 overflow-hidden">
                  <div className="bg-[#AED6F1] text-[#2C3E50] p-1.5 pr-10 rounded-r-full flex items-center gap-2.5 w-full relative">
                    <FileText size={18} />
                    <span className="font-bold uppercase tracking-widest text-xs">Publications</span>
                    <div className="absolute -right-5 top-0 bottom-0 w-16 bg-white skew-x-[-30deg]" />
                  </div>
                </div>
                <div className="space-y-2 px-2 text-[11px]">
                  {publications.map((pub, i) => (
                    <div key={i}>
                      <div className="flex justify-between font-semibold text-[#2C3E50]">
                        <span>{pub.name} {pub.publisher && <span className="font-normal italic">({pub.publisher})</span>}</span>
                        {pub.releaseDate && <span className="text-[#5D6D7E] text-[10px]">{pub.releaseDate}</span>}
                      </div>
                      {pub.summary && <p className="text-gray-600 text-[10px]">{pub.summary}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* References Section */}
            {references.length > 0 && (
              <section>
                <div className="flex items-center mb-3 overflow-hidden">
                  <div className="bg-[#AED6F1] text-[#2C3E50] p-1.5 pr-10 rounded-r-full flex items-center gap-2.5 w-full relative">
                    <Users size={18} />
                    <span className="font-bold uppercase tracking-widest text-xs">References</span>
                    <div className="absolute -right-5 top-0 bottom-0 w-16 bg-white skew-x-[-30deg]" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 px-2 text-[10px]">
                  {references.map((ref, i) => (
                    <div key={i} className="bg-slate-50 p-2 rounded border border-slate-100">
                      <p className="font-bold text-[#2C3E50]">{ref.name}</p>
                      <p className="text-gray-600">{ref.relationship} {ref.company && `at ${ref.company}`}</p>
                      {ref.email && <p className="text-gray-500">{ref.email}</p>}
                      {ref.phone && <p className="text-gray-500">{ref.phone}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>
        </div>

        {/* Footer Link */}
        <div className="bg-[#AED6F1] py-2 text-center text-[#2C3E50] text-[9px] font-bold tracking-widest uppercase mt-4">
          {profile.website ? profile.website.replace(/(^\w+:|^)\/\//, '') : 'MY-RESUME-APP'}
        </div>
      </div>
    </div>
  );
};

export default JhonyKillerTemplate;