import {
  Mail, Phone, MapPin, Globe,
  BookOpen, Briefcase,
  User, Star, Heart, Award, FolderGit2,
  FileText, Users, Send
} from 'lucide-react';

export default function ModernTemplate({ data }: { data?: any }) {
  if (!data) return <div className="p-10 text-center">Loading Resume Data...</div>;

  const profile = data.profile || {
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

  const getLevelWidth = (level: string) => {
    if (!level) return '60%';
    const l = level.toLowerCase();
    if (l.includes('expert') || l.includes('native') || l.includes('fluent')) return '100%';
    if (l.includes('advanced') || l.includes('proficient')) return '80%';
    if (l.includes('intermediate') || l.includes('medium')) return '60%';
    if (l.includes('beginner') || l.includes('basic')) return '35%';
    return '60%';
  };

  return (
    <div className="w-full max-w-[210mm] min-h-[297mm] mx-auto bg-white shadow-2xl flex flex-col md:flex-row text-[#334155] font-sans overflow-hidden print:shadow-none print:m-0">
      
      {/* SIDEBAR (LEFT) */}
      <div className="w-full md:w-[35%] bg-[#1E293B] text-white flex flex-col justify-between shrink-0">
        <div>
          {/* Profile Photo Area */}
          <div className="p-6 flex flex-col items-center">
            <div className="w-28 h-28 rounded-full border-4 border-[#3B82F6] overflow-hidden bg-slate-700 relative mb-2 shadow-lg">
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt={profile.fullName || 'Profile'} className="w-full h-full object-cover" />
              ) : (
                <User className="w-full h-full p-5 text-slate-400" />
              )}
            </div>
          </div>

          {/* Contact Section */}
          <div className="px-6 mb-5">
            <h2 className="bg-[#3B82F6] py-1 px-3 text-center text-xs font-bold uppercase tracking-widest mb-3 rounded-md shadow-sm">
              Contact
            </h2>
            <div className="space-y-2 text-[11px] text-slate-200">
              {profile.fullName && (
                <div className="flex items-center gap-2">
                  <User size={13} className="text-[#60A5FA] shrink-0" />
                  <span className="truncate">{profile.fullName}</span>
                </div>
              )}
              {(profile.phoneNumber || profile.phone) && (
                <div className="flex items-center gap-2">
                  <Phone size={13} className="text-[#60A5FA] shrink-0" />
                  <span>{profile.phoneNumber || profile.phone}</span>
                </div>
              )}
              {profile.altPhone && (
                <div className="flex items-center gap-2">
                  <Phone size={13} className="text-[#60A5FA] shrink-0" />
                  <span>Alt: {profile.altPhone}</span>
                </div>
              )}
              {profile.email && (
                <div className="flex items-center gap-2">
                  <Mail size={13} className="text-[#60A5FA] shrink-0" />
                  <span className="break-all">{profile.email}</span>
                </div>
              )}
              {profile.location && (
                <div className="flex items-center gap-2">
                  <MapPin size={13} className="text-[#60A5FA] shrink-0" />
                  <span>{profile.location}</span>
                </div>
              )}
              {profile.telegram && (
                <div className="flex items-center gap-2">
                  <Send size={13} className="text-[#60A5FA] shrink-0" />
                  <span>{profile.telegram}</span>
                </div>
              )}
              {profile.website && (
                <div className="flex items-center gap-2">
                  <Globe size={13} className="text-[#60A5FA] shrink-0" />
                  <span className="truncate">{profile.website}</span>
                </div>
              )}
            </div>

            {/* Personal Demographics */}
            {(profile.nationality || profile.gender || profile.age) && (
              <div className="mt-3 pt-2 border-t border-slate-700 text-[10px] text-slate-300 space-y-1 italic">
                {profile.gender && <div>Gender: {profile.gender}</div>}
                {profile.age && <div>Age: {profile.age}</div>}
                {profile.nationality && <div>Nationality: {profile.nationality}</div>}
              </div>
            )}
          </div>

          {/* Skills Section */}
          {skills.length > 0 && (
            <div className="px-6 mb-5">
              <h2 className="bg-[#3B82F6] py-1 px-3 text-center text-xs font-bold uppercase tracking-widest mb-3 rounded-md shadow-sm">
                Skills & Competencies
              </h2>
              <div className="space-y-2">
                {skills.map((skill: any, i: number) => {
                  const skillName = typeof skill === 'object' ? skill.name : skill;
                  const skillLevel = typeof skill === 'object' ? skill.level : '';
                  return (
                    <div key={i} className="text-[10px]">
                      <div className="flex justify-between mb-1 uppercase tracking-tight text-slate-200 font-medium">
                        <span>{skillName}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#60A5FA] rounded-full transition-all duration-300"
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
            <div className="px-6 mb-5">
              <h2 className="bg-[#3B82F6] py-1 px-3 text-center text-xs font-bold uppercase tracking-widest mb-3 rounded-md shadow-sm">
                Languages
              </h2>
              <div className="space-y-2">
                {languages.map((lang: any, i: number) => (
                  <div key={i} className="text-[10px]">
                    <div className="flex justify-between mb-1 text-slate-200">
                      <span className="uppercase">{lang.name}</span>
                      {lang.proficiency && <span className="text-[9px] text-[#60A5FA]">{lang.proficiency}</span>}
                    </div>
                    <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-slate-100 rounded-full transition-all duration-300"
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
            <div className="px-6 mb-5">
              <h2 className="bg-[#3B82F6] py-1 px-3 text-center text-xs font-bold uppercase tracking-widest mb-3 rounded-md shadow-sm">
                Interests
              </h2>
              <div className="flex flex-wrap gap-1.5 text-[10px] text-slate-200">
                {interests.map((item: any, i: number) => (
                  <span key={i} className="bg-slate-700 px-2 py-0.5 rounded text-[9px]">
                    {typeof item === 'object' ? item.name : item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Icons */}
        <div className="px-6 pb-6 pt-2">
          <div className="flex justify-around items-center border-t border-slate-700 pt-3">
            <Heart size={15} className="text-slate-400" />
            <Globe size={15} className="text-slate-400" />
            <BookOpen size={15} className="text-slate-400" />
            <Star size={15} className="text-slate-400" />
          </div>
        </div>
      </div>

      {/* MAIN CONTENT (RIGHT) */}
      <div className="flex-1 flex flex-col justify-between bg-white">
        <div>
          {/* Header Title Area */}
          <div className="bg-slate-900 p-8 text-white flex flex-col justify-center min-h-30 border-l-8 border-[#3B82F6]\">
            <h1 className="text-3xl font-black uppercase tracking-tight mb-1 text-white">
              {profile.fullName || 'Your Full Name'}
            </h1>
            <h3 className="text-sm font-bold tracking-[3px] text-[#60A5FA] uppercase">
              {profile.jobTitle || 'Professional Title'}
            </h3>
          </div>

          {/* Dynamic Sections Container */}
          <div className="p-6 space-y-5">

            {/* Profile Summary */}
            {profile.summary && (
              <section>
                <div className="flex items-center mb-2">
                  <div className="bg-[#3B82F6] text-white p-1 px-3 rounded-md flex items-center gap-2 font-bold uppercase tracking-wider text-xs shadow-sm">
                    <User size={14} />
                    <span>Profile</span>
                  </div>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-700 whitespace-pre-line px-1">
                  {profile.summary}
                </p>
              </section>
            )}

            {/* Experience Section */}
            {experience.length > 0 && (
              <section>
                <div className="flex items-center mb-2">
                  <div className="bg-[#3B82F6] text-white p-1 px-3 rounded-md flex items-center gap-2 font-bold uppercase tracking-wider text-xs shadow-sm">
                    <Briefcase size={14} />
                    <span>Professional Experience</span>
                  </div>
                </div>
                <div className="space-y-3 px-1 text-[11px]">
                  {experience.map((exp: any, i: number) => (
                    <div key={i} className="border-l-2 border-slate-200 pl-3">
                      <div className="flex justify-between font-bold text-slate-900 mb-0.5">
                        <span>{exp.role} {exp.company && <span className="font-normal text-slate-600 italic">at {exp.company}</span>}</span>
                        <span className="text-slate-500 text-[10px] font-mono">
                          {exp.startDate} - {exp.current ? 'Present' : exp.endDate || exp.duration}
                        </span>
                      </div>
                      {exp.location && <div className="text-[10px] text-slate-400 italic mb-1">{exp.location}</div>}
                      {exp.description && <p className="text-slate-600 leading-snug whitespace-pre-line">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education Section */}
            {education.length > 0 && (
              <section>
                <div className="flex items-center mb-2">
                  <div className="bg-[#3B82F6] text-white p-1 px-3 rounded-md flex items-center gap-2 font-bold uppercase tracking-wider text-xs shadow-sm">
                    <BookOpen size={14} />
                    <span>Education</span>
                  </div>
                </div>
                <div className="space-y-3 px-1 text-[11px]">
                  {education.map((edu: any, i: number) => (
                    <div key={i} className="border-l-2 border-slate-200 pl-3">
                      <div className="flex justify-between font-bold text-slate-900 mb-0.5">
                        <span>{edu.school}</span>
                        <span className="text-slate-500 text-[10px] font-mono">{edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}</span>
                      </div>
                      <div className="text-[#2563EB] font-semibold text-[10px] mb-0.5">
                        {edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`} {edu.gpa && `| CGPA: ${edu.gpa}`}
                      </div>
                      {edu.description && <p className="text-slate-600 leading-snug mt-0.5">{edu.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Key Projects */}
            {projects.length > 0 && (
              <section>
                <div className="flex items-center mb-2">
                  <div className="bg-[#3B82F6] text-white p-1 px-3 rounded-md flex items-center gap-2 font-bold uppercase tracking-wider text-xs shadow-sm">
                    <FolderGit2 size={14} />
                    <span>Key Projects</span>
                  </div>
                </div>
                <div className="space-y-3 px-1 text-[11px]">
                  {projects.map((proj: any, i: number) => (
                    <div key={i} className="border-l-2 border-slate-200 pl-3">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>{proj.name}</span>
                        <div className="flex gap-2 text-[10px] text-[#2563EB]">
                          {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" className="underline">Live</a>}
                          {proj.githubLink && <a href={proj.githubLink} target="_blank" rel="noreferrer" className="underline">GitHub</a>}
                        </div>
                      </div>
                      {proj.description && <p className="text-slate-600 leading-snug mt-0.5">{proj.description}</p>}
                      {proj.technologies && (
                        <p className="text-[10px] text-slate-500 italic mt-0.5">Tech: {proj.technologies}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Awards & Certifications */}
            {awards.length > 0 && (
              <section>
                <div className="flex items-center mb-2">
                  <div className="bg-[#3B82F6] text-white p-1 px-3 rounded-md flex items-center gap-2 font-bold uppercase tracking-wider text-xs shadow-sm">
                    <Award size={14} />
                    <span>Awards & Certifications</span>
                  </div>
                </div>
                <div className="space-y-2 px-1 text-[11px]">
                  {awards.map((award: any, i: number) => (
                    <div key={i} className="border-l-2 border-slate-200 pl-3">
                      <div className="flex justify-between font-semibold text-slate-900">
                        <span>{award.title} {award.issuer && <span className="font-normal text-slate-600 italic"> - {award.issuer}</span>}</span>
                        {award.date && <span className="text-slate-500 text-[10px] font-mono">{award.date}</span>}
                      </div>
                      {award.description && <p className="text-slate-600 text-[10px]">{award.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Volunteer Experience */}
            {volunteer.length > 0 && (
              <section>
                <div className="flex items-center mb-2">
                  <div className="bg-[#3B82F6] text-white p-1 px-3 rounded-md flex items-center gap-2 font-bold uppercase tracking-wider text-xs shadow-sm">
                    <Users size={14} />
                    <span>Volunteer Experience</span>
                  </div>
                </div>
                <div className="space-y-2.5 px-1 text-[11px]">
                  {volunteer.map((vol: any, i: number) => (
                    <div key={i} className="border-l-2 border-slate-200 pl-3">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>{vol.role} <span className="font-normal text-slate-600 italic">at {vol.organization}</span></span>
                        <span className="text-slate-500 text-[10px] font-mono">{vol.startDate} {vol.endDate ? `- ${vol.endDate}` : ''}</span>
                      </div>
                      {vol.description && <p className="text-slate-600 leading-snug mt-0.5">{vol.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Publications */}
            {publications.length > 0 && (
              <section>
                <div className="flex items-center mb-2">
                  <div className="bg-[#3B82F6] text-white p-1 px-3 rounded-md flex items-center gap-2 font-bold uppercase tracking-wider text-xs shadow-sm">
                    <FileText size={14} />
                    <span>Publications</span>
                  </div>
                </div>
                <div className="space-y-2 px-1 text-[11px]">
                  {publications.map((pub: any, i: number) => (
                    <div key={i} className="border-l-2 border-slate-200 pl-3">
                      <div className="flex justify-between font-semibold text-slate-900">
                        <span>{pub.name} {pub.publisher && <span className="font-normal text-slate-600 italic">({pub.publisher})</span>}</span>
                        {pub.releaseDate && <span className="text-slate-500 text-[10px] font-mono">{pub.releaseDate}</span>}
                      </div>
                      {pub.summary && <p className="text-slate-600 text-[10px]">{pub.summary}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* References */}
            {references.length > 0 && (
              <section>
                <div className="flex items-center mb-2">
                  <div className="bg-[#3B82F6] text-white p-1 px-3 rounded-md flex items-center gap-2 font-bold uppercase tracking-wider text-xs shadow-sm">
                    <Users size={14} />
                    <span>References</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 px-1 text-[10px]">
                  {references.map((ref: any, i: number) => (
                    <div key={i} className="bg-slate-50 p-2.5 rounded-md border border-slate-200">
                      <p className="font-bold text-slate-900">{ref.name}</p>
                      <p className="text-slate-600">{ref.relationship} {ref.company && `at ${ref.company}`}</p>
                      {ref.email && <p className="text-slate-500">{ref.email}</p>}
                      {ref.phone && <p className="text-slate-500">{ref.phone}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>
        </div>

        {/* Footer Link */}
        <div className="bg-slate-100 py-2 border-t border-slate-200 text-center text-slate-600 text-[9px] font-bold tracking-widest uppercase mt-4">
          {profile.website ? profile.website.replace(/(^\w+:|^)\/\//, '') : 'MY-RESUME-APP'}
        </div>
      </div>
    </div>
  );
}
