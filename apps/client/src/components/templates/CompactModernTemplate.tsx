import React from 'react';
import {
  Mail, Phone, MapPin, Globe,
  BookOpen, Briefcase,
  User, Star, Heart, Award, FolderGit2,
  FileText, Users, Send
} from 'lucide-react';

export default function CompactModernTemplate({ data }: { data?: any }) {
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
          {profile.avatarUrl && (
            <div className="p-6">
              <img 
                src={profile.avatarUrl} 
                alt={profile.fullName} 
                className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-blue-400"
              />
            </div>
          )}
          
          {/* Contact Info */}
          <div className="px-6 pb-6 space-y-3 text-sm">
            {profile.email && (
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>{profile.email}</span>
              </div>
            )}
            {profile.phoneNumber && (
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>{profile.phoneNumber}</span>
              </div>
            )}
            {profile.location && (
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>{profile.location}</span>
              </div>
            )}
            {profile.website && (
              <div className="flex items-center gap-2">
                <Globe size={16} />
                <span>{profile.website}</span>
              </div>
            )}
          </div>

          {/* Skills Section */}
          {skills.length > 0 && (
            <div className="px-6 py-4 border-t border-white/20">
              <h3 className="text-xs font-bold uppercase tracking-wider mb-3 text-blue-300">Skills</h3>
              <div className="space-y-2">
                {skills.map((skill: any, idx: number) => (
                  <div key={idx}>
                    <div className="flex justify-between text-xs mb-1">
                      <span>{skill.name}</span>
                      <span className="text-blue-300">{skill.level}</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-1.5">
                      <div 
                        className="bg-blue-400 h-1.5 rounded-full" 
                        style={{ width: getLevelWidth(skill.level) }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages Section */}
          {languages.length > 0 && (
            <div className="px-6 py-4 border-t border-white/20">
              <h3 className="text-xs font-bold uppercase tracking-wider mb-3 text-blue-300">Languages</h3>
              <div className="space-y-2">
                {languages.map((lang: any, idx: number) => (
                  <div key={idx}>
                    <div className="flex justify-between text-xs mb-1">
                      <span>{lang.language}</span>
                      <span className="text-blue-300">{lang.proficiency}</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-1.5">
                      <div 
                        className="bg-blue-400 h-1.5 rounded-full" 
                        style={{ width: getLevelWidth(lang.proficiency) }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interests Section */}
          {interests.length > 0 && (
            <div className="px-6 py-4 border-t border-white/20">
              <h3 className="text-xs font-bold uppercase tracking-wider mb-3 text-blue-300">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest: any, idx: number) => (
                  <span key={idx} className="text-xs bg-blue-500/30 px-2 py-1 rounded">
                    {interest.interest}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MAIN CONTENT (RIGHT) */}
      <div className="flex-1 p-8 flex flex-col">
        {/* Header */}
        <div className="mb-6 pb-4 border-b-2 border-blue-600">
          <h1 className="text-3xl font-bold text-slate-900">{profile.fullName}</h1>
          <p className="text-lg text-blue-600 font-semibold">{profile.jobTitle}</p>
          <p className="text-sm text-slate-600 mt-2">{profile.summary}</p>
        </div>

        {/* Experience Section */}
        {experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Briefcase size={18} className="text-blue-600" /> Experience
            </h2>
            <div className="space-y-3">
              {experience.map((exp: any, idx: number) => (
                <div key={idx} className="pl-4 border-l-2 border-blue-600">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-slate-900">{exp.jobTitle}</h3>
                      <p className="text-sm text-slate-600">{exp.company}</p>
                    </div>
                    <span className="text-xs text-slate-500">
                      {exp.startDate} - {exp.endDate || 'Present'}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="text-sm text-slate-700 mt-2">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education Section */}
        {education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <BookOpen size={18} className="text-blue-600" /> Education
            </h2>
            <div className="space-y-3">
              {education.map((edu: any, idx: number) => (
                <div key={idx} className="pl-4 border-l-2 border-blue-600">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-slate-900">{edu.degree}</h3>
                      <p className="text-sm text-slate-600">{edu.school}</p>
                      <p className="text-xs text-slate-500">{edu.fieldOfStudy}</p>
                    </div>
                    <span className="text-xs text-slate-500">
                      {edu.startDate} - {edu.endDate || 'Present'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects Section */}
        {projects.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <FolderGit2 size={18} className="text-blue-600" /> Projects
            </h2>
            <div className="space-y-3">
              {projects.map((proj: any, idx: number) => (
                <div key={idx} className="pl-4 border-l-2 border-blue-600">
                  <h3 className="font-bold text-slate-900">{proj.name}</h3>
                  {proj.description && (
                    <p className="text-sm text-slate-700 mt-1">{proj.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Awards Section */}
        {awards.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Award size={18} className="text-blue-600" /> Awards
            </h2>
            <div className="space-y-2">
              {awards.map((award: any, idx: number) => (
                <div key={idx} className="text-sm">
                  <span className="font-semibold">{award.title}</span> - {award.issuer}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
