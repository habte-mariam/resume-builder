import React from "react";

export interface Profile {
  fullName?: string;
  jobTitle?: string;
  email?: string;
  phone?: string;
  phoneNumber?: string;
  altPhone?: string;
  location?: string;
  telegram?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  nationality?: string;
  gender?: string;
  age?: string | number;
  summary?: string;
}

export interface ExperienceItem {
  role?: string;
  title?: string;
  company?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  duration?: string;
  location?: string;
  description?: string;
}

export interface EducationItem {
  school?: string;
  institution?: string;
  degree?: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  gpa?: string | number;
  location?: string;
  description?: string;
}

export interface ProjectItem {
  name?: string;
  title?: string;
  role?: string;
  startDate?: string;
  endDate?: string;
  link?: string;
  githubLink?: string;
  description?: string;
  technologies?: string;
}

export interface AwardItem {
  title?: string;
  issuer?: string;
  date?: string;
  description?: string;
}

export interface PublicationItem {
  name?: string;
  title?: string;
  publisher?: string;
  releaseDate?: string;
  summary?: string;
}

export interface VolunteerItem {
  role?: string;
  organization?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export interface SkillItem {
  name?: string;
  skill?: string;
  level?: string;
  proficiency?: string;
}

export interface LanguageItem {
  name?: string;
  proficiency?: string;
}

export interface InterestItem {
  name?: string;
}

export interface ReferenceItem {
  name?: string;
  title?: string;
  relationship?: string;
  company?: string;
  email?: string;
  phone?: string;
}

export interface ResumeData {
  profile?: Profile;
  experience?: ExperienceItem[];
  education?: EducationItem[];
  skills?: (SkillItem | string)[];
  projects?: ProjectItem[];
  awards?: AwardItem[];
  volunteer?: VolunteerItem[];
  publications?: PublicationItem[];
  references?: ReferenceItem[];
  languages?: (LanguageItem | string)[];
  interests?: (InterestItem | string)[];
}

interface ClassicTemplateProps {
  data?: ResumeData;
}

export default function ClassicTemplate({ data }: ClassicTemplateProps) {
  const {
    profile = {},
    experience = [],
    education = [],
    skills = [],
    projects = [],
    awards = [],
    volunteer = [],
    publications = [],
    references = [],
    languages = [],
    interests = [],
  } = data || {};

  const phoneNumber = profile.phoneNumber || profile.phone;

  return (
    <div className="p-8 bg-white text-slate-900 font-serif w-full max-w-4xl mx-auto border border-slate-200 shadow-sm print:shadow-none print:border-none print:p-0">
      {/* Header Section / የላይኛው የመረጃ ክፍል */}
      <div className="text-center border-b-2 border-slate-900 pb-4 mb-6">
        <h1 className="text-3xl font-bold uppercase tracking-widest text-slate-900">
          {profile.fullName || "Your Full Name"}
        </h1>
        <p className="text-slate-700 italic mt-1 font-medium text-base">
          {profile.jobTitle || "Your Professional Title"}
        </p>

        {/* Contact & Links */}
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-slate-600 mt-3 font-sans">
          {profile.email && <span>{profile.email}</span>}
          {phoneNumber && <span>• {phoneNumber}</span>}
          {profile.altPhone && <span>• Alt: {profile.altPhone}</span>}
          {profile.location && <span>• {profile.location}</span>}
          {profile.telegram && <span>• Telegram: {profile.telegram}</span>}
          {profile.website && <span>• Portfolio: {profile.website}</span>}
          {profile.linkedin && <span>• LinkedIn: {profile.linkedin}</span>}
          {profile.github && <span>• GitHub: {profile.github}</span>}
        </div>

        {/* Demographics */}
        {(profile.nationality || profile.gender || profile.age) && (
          <div className="flex flex-wrap justify-center gap-x-3 text-[11px] text-slate-500 mt-1 font-sans italic">
            {profile.nationality && <span>Nationality: {profile.nationality}</span>}
            {profile.gender && <span>• Gender: {profile.gender}</span>}
            {profile.age && <span>• Age: {profile.age}</span>}
          </div>
        )}
      </div>

      {/* Summary / ማጠቃለያ */}
      {profile.summary && (
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2 text-slate-800 font-sans">
            Professional Summary
          </h2>
          <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line">
            {profile.summary}
          </p>
        </div>
      )}

      {/* Professional Experience / የሥራ ልምድ */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-3 text-slate-800 font-sans">
            Professional Experience
          </h2>
          {experience.map((exp, index) => {
            const role = exp.role || exp.title;
            const dates = [
              exp.startDate,
              exp.current ? "Present" : exp.endDate || exp.duration,
            ]
              .filter(Boolean)
              .join(" - ");

            return (
              <div key={index} className="mb-4">
                <div className="flex justify-between items-baseline font-bold text-sm">
                  <span>
                    {role}{" "}
                    {exp.company && (
                      <span className="font-normal italic">at {exp.company}</span>
                    )}
                  </span>
                  {dates && (
                    <span className="text-xs text-slate-600 font-sans">
                      {dates}
                    </span>
                  )}
                </div>
                {exp.location && (
                  <p className="text-[11px] text-slate-500 italic mb-1">
                    {exp.location}
                  </p>
                )}
                {exp.description && (
                  <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Education / ትምህርት */}
      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-3 text-slate-800 font-sans">
            Education
          </h2>
          {education.map((edu, index) => {
            const schoolName = edu.institution || edu.school;
            const degree = edu.degree || "";
            const isSchoolLevel = [
              "1-8",
              "9-10",
              "11-12",
              "elementary",
              "secondary",
              "preparatory",
            ].some((lvl) => degree.toLowerCase().includes(lvl));

            const dates = [
              edu.startDate,
              edu.current ? "Present" : edu.endDate,
            ]
              .filter(Boolean)
              .join(" - ");

            return (
              <div key={index} className="mb-3">
                <div className="flex justify-between items-baseline font-bold text-sm">
                  <span>
                    {degree}{" "}
                    {edu.fieldOfStudy && !isSchoolLevel
                      ? `in ${edu.fieldOfStudy}`
                      : ""}
                  </span>
                  {dates && (
                    <span className="text-xs text-slate-600 font-sans">
                      {dates}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-700 italic">
                  {[
                    schoolName,
                    edu.gpa ? `CGPA/Score: ${edu.gpa}` : null,
                    edu.location,
                  ]
                    .filter(Boolean)
                    .join(" | ")}
                </p>
                {edu.description && (
                  <p className="text-xs text-slate-600 mt-1">{edu.description}</p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Key Projects / ፕሮጀክቶች */}
      {projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-3 text-slate-800 font-sans">
            Key Projects
          </h2>
          {projects.map((proj, index) => {
            const projectTitle = proj.title || proj.name;
            const dates = [proj.startDate, proj.endDate]
              .filter(Boolean)
              .join(" - ");

            return (
              <div key={index} className="mb-3">
                <div className="flex justify-between items-baseline font-bold text-sm">
                  <span>{projectTitle}</span>
                  <div className="flex gap-2 text-xs font-sans text-slate-600">
                    {dates && <span>{dates}</span>}
                    {proj.link && <span>[Link: {proj.link}]</span>}
                    {proj.githubLink && <span>[GitHub: {proj.githubLink}]</span>}
                  </div>
                </div>
                {proj.role && (
                  <p className="text-[11px] text-slate-500 italic">{proj.role}</p>
                )}
                {proj.description && (
                  <p className="text-xs text-slate-700 leading-relaxed mt-0.5">
                    {proj.description}
                  </p>
                )}
                {proj.technologies && (
                  <p className="text-[11px] text-slate-600 font-sans italic mt-0.5">
                    Technologies: {proj.technologies}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Certifications & Awards */}
      {awards.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-3 text-slate-800 font-sans">
            Certifications & Awards
          </h2>
          {awards.map((award, index) => (
            <div key={index} className="mb-2">
              <div className="flex justify-between items-baseline font-bold text-xs">
                <span>
                  {award.title}{" "}
                  {award.issuer && (
                    <span className="font-normal italic">- {award.issuer}</span>
                  )}
                </span>
                {award.date && (
                  <span className="text-slate-600 font-sans">{award.date}</span>
                )}
              </div>
              {award.description && (
                <p className="text-[11px] text-slate-600">{award.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Publications */}
      {publications.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-3 text-slate-800 font-sans">
            Publications
          </h2>
          {publications.map((pub, index) => (
            <div key={index} className="mb-2">
              <div className="flex justify-between items-baseline font-bold text-xs">
                <span>
                  {pub.name || pub.title}{" "}
                  {pub.publisher && (
                    <span className="font-normal italic">({pub.publisher})</span>
                  )}
                </span>
                {pub.releaseDate && (
                  <span className="text-slate-600 font-sans">
                    {pub.releaseDate}
                  </span>
                )}
              </div>
              {pub.summary && (
                <p className="text-[11px] text-slate-600">{pub.summary}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Volunteer Experience */}
      {volunteer.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-3 text-slate-800 font-sans">
            Volunteer Experience
          </h2>
          {volunteer.map((vol, index) => {
            const dates = [vol.startDate, vol.endDate].filter(Boolean).join(" - ");

            return (
              <div key={index} className="mb-3">
                <div className="flex justify-between items-baseline font-bold text-sm">
                  <span>
                    {vol.role}{" "}
                    {vol.organization && (
                      <span className="font-normal italic">
                        at {vol.organization}
                      </span>
                    )}
                  </span>
                  {dates && (
                    <span className="text-xs text-slate-600 font-sans">
                      {dates}
                    </span>
                  )}
                </div>
                {vol.description && (
                  <p className="text-xs text-slate-700 mt-1">{vol.description}</p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Skills, Languages & Interests Grid */}
      {(skills.length > 0 || languages.length > 0 || interests.length > 0) && (
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2 text-slate-800 font-sans">
                Skills
              </h2>
              <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-slate-700 font-sans">
                {skills.map((skill, index) => {
                  let label = "";
                  if (typeof skill === "object" && skill !== null) {
                    const name = skill.name || skill.skill;
                    const level = skill.level || skill.proficiency;
                    label = name ? `${name}${level ? ` (${level})` : ""}` : "";
                  } else {
                    label = String(skill);
                  }

                  return (
                    <span
                      key={index}
                      className="after:content-[','] last:after:content-['']"
                    >
                      {label}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Languages & Interests Column */}
          <div className="flex flex-col gap-4">
            {languages.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2 text-slate-800 font-sans">
                  Languages
                </h2>
                <div className="text-xs text-slate-700 font-sans flex flex-wrap gap-x-3 gap-y-1">
                  {languages.map((lang, index) => {
                    let label = "";
                    if (typeof lang === "object" && lang !== null) {
                      label = `${lang.name || ""}${
                        lang.proficiency ? ` (${lang.proficiency})` : ""
                      }`;
                    } else {
                      label = String(lang);
                    }

                    return <span key={index}>{label}</span>;
                  })}
                </div>
              </div>
            )}

            {interests.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2 text-slate-800 font-sans">
                  Interests
                </h2>
                <div className="text-xs text-slate-700 font-sans flex flex-wrap gap-x-2">
                  {interests.map((item, index) => {
                    const label =
                      typeof item === "object" && item !== null
                        ? item.name
                        : String(item);

                    return (
                      <span
                        key={index}
                        className="after:content-[','] last:after:content-['']"
                      >
                        {label}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* References / ማስረጃዎች */}
      {references.length > 0 && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-3 text-slate-800 font-sans">
            References
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {references.map((ref, index) => (
              <div key={index} className="text-xs font-sans">
                <p className="font-bold text-slate-800">{ref.name}</p>
                <p className="text-slate-600">
                  {ref.title || ref.relationship}{" "}
                  {ref.company ? `at ${ref.company}` : ""}
                </p>
                {ref.email && <p className="text-slate-500">{ref.email}</p>}
                {ref.phone && <p className="text-slate-500">{ref.phone}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}