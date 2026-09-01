import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
} from '@react-pdf/renderer';

/* =========================================================
   FONTS
   ========================================================= */

Font.register({
  family: 'Ethiopic',
  src: 'https://cdn.jsdelivr.net/gh/googlefonts/noto-fonts@master/hinted/ttf/NotoSansEthiopic/NotoSansEthiopic-Regular.ttf',
});

Font.register({
  family: 'Times-Roman',
  src: 'https://fonts.gstatic.com/s/tinos/v19/buE4pooMIs_p6zUuc_Z2.ttf',
});

Font.register({
  family: 'Times-Bold',
  src: 'https://fonts.gstatic.com/s/tinos/v19/buE4pooMIs_p6zUuc_Z2.ttf',
});

/* =========================================================
   TYPES & HELPER FUNCTIONS
   ========================================================= */

interface Profile {
  fullName?: string;
  jobTitle?: string;
  avatarUrl?: string;
  summary?: string;
  gender?: string;
  age?: string | number;
  nationality?: string;
  email?: string;
  phoneNumber?: string;
  altPhone?: string;
  location?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  telegram?: string;
}

interface Skill {
  category?: string;
  name?: string;
}

interface Language {
  name?: string;
  proficiency?: string;
}

interface Interest {
  name?: string;
}

interface Experience {
  role?: string;
  company?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  description?: string;
}

interface Education {
  institution?: string;
  degree?: string;
  fieldOfStudy?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  description?: string;
}

interface Project {
  title?: string;
  role?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  technologies?: string;
  link?: string;
}

interface Reference {
  name?: string;
  title?: string;
  company?: string;
  email?: string;
  phone?: string;
}

interface ResumeData {
  profile?: Profile;
  skills?: Skill[];
  languages?: Language[];
  interests?: Interest[];
  experience?: Experience[];
  education?: Education[];
  projects?: Project[];
  references?: Reference[];
}

const safeText = (value: unknown): string => {
  if (value === null || value === undefined) return '';
  return String(value);
};

/* =========================================================
   STYLES
   ========================================================= */

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    fontFamily: 'Times-Roman',
  },

  /* ================= LEFT SIDEBAR ================= */

  leftColumn: {
    width: '38%',
    backgroundColor: '#1E293B',
    color: '#FFFFFF',
    padding: 20,
    paddingTop: 35,
    minHeight: '100%',
    borderRight: '5pt solid #3B82F6',
  },

  sectionCard: {
    backgroundColor: '#334155',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },

  avatarContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  avatar: {
    width: 100,
    height: 120,
    borderRadius: 4,
    border: '2pt solid #3B82F6',
    objectFit: 'cover',
  },

  leftTitle: {
    fontSize: 11,
    fontFamily: 'Times-Bold',
    color: '#3B82F6',
    marginBottom: 7,
    textTransform: 'uppercase',
    borderBottom: '1pt solid #475569',
    paddingBottom: 3,
  },

  leftText: {
    fontSize: 8.5,
    marginBottom: 4,
    lineHeight: 1.4,
    color: '#E2E8F0',
  },

  categoryLabel: {
    fontSize: 8.5,
    fontFamily: 'Times-Bold',
    color: '#60A5FA',
    marginBottom: 4,
    textTransform: 'uppercase',
  },

  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  skillBadge: {
    backgroundColor: '#3B82F6',
    paddingVertical: 3,
    paddingHorizontal: 5,
    borderRadius: 4,
    marginRight: 4,
    marginBottom: 4,
  },

  skillText: {
    color: '#FFFFFF',
    fontSize: 7.5,
    fontFamily: 'Times-Roman',
  },

  /* ================= RIGHT COLUMN ================= */

  rightColumn: {
    width: '62%',
    padding: 25,
  },

  header: {
    marginBottom: 18,
    padding: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderLeft: '8pt solid #1E293B',
  },

  name: {
    fontSize: 22,
    fontFamily: 'Times-Bold',
    color: '#0F172A',
    textTransform: 'uppercase',
  },

  jobTitle: {
    fontSize: 12,
    fontFamily: 'Times-Bold',
    color: '#3B82F6',
    marginTop: 3,
  },

  contactInfo: {
    marginTop: 9,
    fontSize: 8,
    color: '#64748B',
    lineHeight: 1.5,
  },

  contactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 3,
  },

  contactItem: {
    marginRight: 8,
  },

  rightSectionTitle: {
    fontSize: 11,
    fontFamily: 'Times-Bold',
    color: '#FFFFFF',
    backgroundColor: '#1E293B',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    marginBottom: 9,
    marginTop: 13,
    textTransform: 'uppercase',
  },

  itemContainer: {
    marginBottom: 11,
    paddingLeft: 8,
    borderLeft: '2pt solid #E2E8F0',
  },

  itemHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  itemHeaderTitle: {
    flex: 1,
    paddingRight: 8,
  },

  itemTitle: {
    fontSize: 9.5,
    fontFamily: 'Times-Bold',
    color: '#1E293B',
  },

  itemDate: {
    fontSize: 7.5,
    color: '#64748B',
    fontFamily: 'Times-Bold',
    maxWidth: 100,
    textAlign: 'right',
  },

  itemSubtitle: {
    fontSize: 8.5,
    color: '#3B82F6',
    marginTop: 2,
    marginBottom: 3,
  },

  itemDesc: {
    fontSize: 8,
    color: '#475569',
    lineHeight: 1.4,
  },

  techText: {
    fontSize: 7.5,
    color: '#3B82F6',
    marginTop: 3,
  },

  referenceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  refCard: {
    width: '48%',
    padding: 7,
    marginRight: 5,
    marginBottom: 6,
    backgroundColor: '#F1F5F9',
    borderRadius: 5,
  },

  refName: {
    fontSize: 8.5,
    fontFamily: 'Times-Bold',
    color: '#1E293B',
  },

  refInfo: {
    fontSize: 7,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 1.3,
  },

  divider: {
    marginTop: 6,
    marginBottom: 6,
    borderTop: '1pt solid #475569',
  },
});

/* =========================================================
   RESUME PDF COMPONENT
   ========================================================= */

export const MyResumePDF = ({ data }: { data?: ResumeData }) => {
  const p = data?.profile || {};

  const skills = Array.isArray(data?.skills) ? data.skills : [];
  const languages = Array.isArray(data?.languages) ? data.languages : [];
  const interests = Array.isArray(data?.interests) ? data.interests : [];
  const experience = Array.isArray(data?.experience) ? data.experience : [];
  const education = Array.isArray(data?.education) ? data.education : [];
  const projects = Array.isArray(data?.projects) ? data.projects : [];
  const references = Array.isArray(data?.references) ? data.references : [];

  /* =====================================================
     GROUP SKILLS BY CATEGORY
     ===================================================== */

  const groupedSkills = skills.reduce(
    (acc: Record<string, string[]>, skill: Skill) => {
      const category = safeText(skill?.category).trim() || 'General';

      if (!acc[category]) {
        acc[category] = [];
      }

      if (skill?.name) {
        acc[category].push(safeText(skill.name));
      }

      return acc;
    },
    {}
  );

  return (
    <Document
      title={`${safeText(p.fullName) || 'Resume'} - CV`}
      author={safeText(p.fullName)}
    >
      <Page size="A4" style={styles.page}>
        {/* =================================================
            LEFT SIDEBAR
           ================================================= */}

        <View style={styles.leftColumn}>
          {/* PHOTO */}
          <View style={styles.avatarContainer}>
            {p.avatarUrl ? (
              <Image src={p.avatarUrl} style={styles.avatar} />
            ) : (
              <View
                style={[
                  styles.avatar,
                  {
                    backgroundColor: '#334155',
                  },
                ]}
              />
            )}
          </View>

          {/* PROFILE */}
          {(p.summary || p.gender || p.age || p.nationality) && (
            <View style={styles.sectionCard}>
              <Text style={styles.leftTitle}>Profile</Text>

              {p.summary && (
                <Text style={[styles.leftText, { marginBottom: 8 }]}>
                  {safeText(p.summary)}
                </Text>
              )}

              {(p.gender || p.age || p.nationality) && (
                <View style={styles.divider} />
              )}

              {p.gender && (
                <Text style={styles.leftText}>
                  • Gender: {safeText(p.gender)}
                </Text>
              )}

              {p.age && (
                <Text style={styles.leftText}>• Age: {safeText(p.age)}</Text>
              )}

              {p.nationality && (
                <Text style={styles.leftText}>
                  • Nationality: {safeText(p.nationality)}
                </Text>
              )}
            </View>
          )}

          {/* SKILLS */}
          {Object.keys(groupedSkills).length > 0 && (
            <View style={styles.sectionCard}>
              <Text style={styles.leftTitle}>Skills & Competencies</Text>

              {Object.entries(groupedSkills).map(([category, names]) => (
                <View key={category} style={{ marginBottom: 8 }}>
                  <Text style={styles.categoryLabel}>{category}</Text>
                  <View style={styles.skillsRow}>
                    {names.map((name: string, index: number) => (
                      <View
                        key={`${category}-${index}`}
                        style={styles.skillBadge}
                      >
                        <Text style={styles.skillText}>{name}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* LANGUAGES */}
          {languages.length > 0 && (
            <View style={styles.sectionCard}>
              <Text style={styles.leftTitle}>Languages</Text>

              {languages.map((language: Language, index: number) => (
                <Text key={index} style={styles.leftText}>
                  • {safeText(language?.name)}
                  {language?.proficiency
                    ? ` - ${safeText(language.proficiency)}`
                    : ''}
                </Text>
              ))}
            </View>
          )}

          {/* INTERESTS */}
          {interests.length > 0 && (
            <View style={styles.sectionCard}>
              <Text style={styles.leftTitle}>Interests</Text>

              <Text style={styles.leftText}>
                {interests
                  .map((interest: Interest) => safeText(interest?.name))
                  .filter(Boolean)
                  .join(', ')}
              </Text>
            </View>
          )}
        </View>

        {/* =================================================
            RIGHT MAIN CONTENT
           ================================================= */}

        <View style={styles.rightColumn}>
          {/* HEADER */}
          <View style={styles.header}>
            {p.fullName && (
              <Text style={styles.name}>{safeText(p.fullName)}</Text>
            )}

            {p.jobTitle && (
              <Text style={styles.jobTitle}>{safeText(p.jobTitle)}</Text>
            )}

            <View style={styles.contactInfo}>
              {/* CONTACT */}
              <View style={styles.contactRow}>
                {p.email && (
                  <Text style={styles.contactItem}>{safeText(p.email)}</Text>
                )}

                {p.phoneNumber && (
                  <Text style={styles.contactItem}>
                    • {safeText(p.phoneNumber)}
                  </Text>
                )}

                {p.altPhone && (
                  <Text style={styles.contactItem}>
                    • Alt: {safeText(p.altPhone)}
                  </Text>
                )}

                {p.location && (
                  <Text style={styles.contactItem}>
                    • {safeText(p.location)}
                  </Text>
                )}
              </View>

              {/* SOCIAL / PORTFOLIO */}
              {(p.website || p.linkedin || p.github || p.telegram) && (
                <View style={styles.contactRow}>
                  {p.website && (
                    <Text style={styles.contactItem}>
                      Portfolio: {safeText(p.website)}
                    </Text>
                  )}

                  {p.linkedin && (
                    <Text style={styles.contactItem}>
                      • LinkedIn: {safeText(p.linkedin)}
                    </Text>
                  )}

                  {p.github && (
                    <Text style={styles.contactItem}>
                      • GitHub: {safeText(p.github)}
                    </Text>
                  )}

                  {p.telegram && (
                    <Text style={styles.contactItem}>
                      • Telegram: {safeText(p.telegram)}
                    </Text>
                  )}
                </View>
              )}
            </View>
          </View>

          {/* =================================================
              EXPERIENCE
             ================================================= */}

          {experience.length > 0 && (
            <View>
              <Text style={styles.rightSectionTitle}>
                Professional Experience
              </Text>

              {experience.map((exp: Experience, index: number) => (
                <View key={index} style={styles.itemContainer}>
                  <View style={styles.itemHeader}>
                    <View style={styles.itemHeaderTitle}>
                      <Text style={styles.itemTitle}>
                        {safeText(exp?.role)}
                      </Text>
                    </View>

                    <Text style={styles.itemDate}>
                      {safeText(exp?.startDate)}{' '}
                      - {exp?.current ? 'Present' : safeText(exp?.endDate)}
                    </Text>
                  </View>

                  {(exp?.company || exp?.location) && (
                    <Text style={styles.itemSubtitle}>
                      {safeText(exp?.company)}
                      {exp?.location ? ` | ${safeText(exp.location)}` : ''}
                    </Text>
                  )}

                  {exp?.description && (
                    <Text style={styles.itemDesc}>
                      {safeText(exp.description)}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* =================================================
              EDUCATION
             ================================================= */}

          {education.length > 0 && (
            <View>
              <Text style={styles.rightSectionTitle}>Education</Text>

              {education.map((edu: Education, index: number) => {
                const degree = safeText(edu?.degree);
                const schoolLevels = [
                  '1-8',
                  '9-10',
                  '11-12',
                  'Elementary',
                  'Secondary',
                  'Preparatory School',
                ];

                const isSchoolLevel = schoolLevels.some((level) =>
                  degree.toLowerCase().includes(level.toLowerCase())
                );

                return (
                  <View key={index} style={styles.itemContainer}>
                    <View style={styles.itemHeader}>
                      <View style={styles.itemHeaderTitle}>
                        <Text style={styles.itemTitle}>
                          {safeText(edu?.institution)}
                        </Text>
                      </View>

                      <Text style={styles.itemDate}>
                        {safeText(edu?.startDate)}{' '}
                        - {edu?.current ? 'Present' : safeText(edu?.endDate)}
                      </Text>
                    </View>

                    {degree && (
                      <Text style={styles.itemSubtitle}>
                        {degree}
                        {edu?.fieldOfStudy && !isSchoolLevel
                          ? ` in ${safeText(edu.fieldOfStudy)}`
                          : ''}
                        {edu?.location ? ` | ${safeText(edu.location)}` : ''}
                      </Text>
                    )}

                    {edu?.description && (
                      <Text style={styles.itemDesc}>
                        {safeText(edu.description)}
                      </Text>
                    )}
                  </View>
                );
              })}
            </View>
          )}

          {/* =================================================
              PROJECTS
             ================================================= */}

          {projects.length > 0 && (
            <View>
              <Text style={styles.rightSectionTitle}>Projects</Text>

              {projects.map((proj: Project, index: number) => (
                <View key={index} style={styles.itemContainer}>
                  <View style={styles.itemHeader}>
                    <View style={styles.itemHeaderTitle}>
                      <Text style={styles.itemTitle}>
                        {safeText(proj?.title)}
                      </Text>
                    </View>

                    {(proj?.startDate || proj?.endDate) && (
                      <Text style={styles.itemDate}>
                        {safeText(proj?.startDate)}{' '}
                        {proj?.endDate ? `- ${safeText(proj.endDate)}` : ''}
                      </Text>
                    )}
                  </View>

                  {proj?.role && (
                    <Text style={styles.itemSubtitle}>
                      {safeText(proj.role)}
                    </Text>
                  )}

                  {proj?.description && (
                    <Text style={styles.itemDesc}>
                      {safeText(proj.description)}
                    </Text>
                  )}

                  {proj?.technologies && (
                    <Text style={styles.techText}>
                      Technologies: {safeText(proj.technologies)}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* =================================================
              REFERENCES
             ================================================= */}

          {references.length > 0 && (
            <View>
              <Text style={styles.rightSectionTitle}>References</Text>

              <View style={styles.referenceGrid}>
                {references.map((ref: Reference, index: number) => (
                  <View key={index} style={styles.refCard}>
                    <Text style={styles.refName}>{safeText(ref?.name)}</Text>
                    {ref?.title && (
                      <Text style={styles.refInfo}>{safeText(ref.title)}</Text>
                    )}
                    {ref?.company && (
                      <Text style={styles.refInfo}>{safeText(ref.company)}</Text>
                    )}
                    {ref?.email && (
                      <Text style={styles.refInfo}>{safeText(ref.email)}</Text>
                    )}
                    {ref?.phone && (
                      <Text style={styles.refInfo}>{safeText(ref.phone)}</Text>
                    )}
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
};

export default MyResumePDF;