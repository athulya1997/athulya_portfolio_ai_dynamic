export const DEFAULT_SECTION_HEADINGS = {
  introBadge: '*HIRE ME!',
  introServicesKicker: 'CORE SERVICES',
  introContactKicker: 'DIRECT CONTACT',
  introFeaturedLabel: 'Featured Build',
  skillsKicker: 'TECH ARSENAL',
  skillsTitle: 'Skills',
  arsenalKicker: 'TOOLS & TECHNOLOGIES',
  arsenalTitle: 'Technical Arsenal',
  arsenalSubtitle:
    'The tools and technologies I use to bring ideas to life.\nAlways exploring, always learning.',
  experienceKicker: 'CAREER & ACADEMICS',
  experienceTitle: 'Experience',
  worksKicker: 'SELECTED PORTFOLIO',
  worksTitle: 'Latest Works',
  mobileAppsKicker: 'Mobile App',
  mobileAppsTitle: 'Mobile App Development',
  freelanceKicker: 'AGENCY COLLABORATIONS',
  freelanceTitle: 'Freelance Work',
  clientsKicker: "Clients We've Worked With",
  clientsTitle: 'Clients',
  contactSubtitle:
    "Let's Connect — Ready to build high-performance websites, custom web applications, and seamless digital experiences.",
};

export function parseSectionHeadings(raw) {
  if (!raw) return { ...DEFAULT_SECTION_HEADINGS };
  let parsed = raw;
  if (typeof raw === 'string') {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return { ...DEFAULT_SECTION_HEADINGS };
    }
  }
  if (!parsed || typeof parsed !== 'object') {
    return { ...DEFAULT_SECTION_HEADINGS };
  }
  const result = { ...DEFAULT_SECTION_HEADINGS };
  Object.keys(DEFAULT_SECTION_HEADINGS).forEach((key) => {
    if (parsed[key] !== undefined && parsed[key] !== null && String(parsed[key]).trim() !== '') {
      result[key] = String(parsed[key]);
    }
  });
  return result;
}
