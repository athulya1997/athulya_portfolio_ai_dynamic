import {
  DEFAULT_ABOUT_FLOAT_ICONS,
  DEFAULT_ABOUT_STACK,
  DEFAULT_HERO_TECH_CHIPS,
  parseTechList,
} from '../data/techStackCatalog';
import { parseSectionHeadings } from '../data/sectionHeadings';

const TAG_VARIANTS = ['primary', 'secondary', 'yellow', 'green', 'purple'];

function inferExperienceKind(exp) {
  if (exp.kind === 'education' || exp.kind === 'work') {
    return exp.kind;
  }
  const text = `${exp.title || ''} ${exp.organization || ''}`.toLowerCase();
  if (/msc|bachelor|bca|mca|university|college|degree|diploma|school/.test(text)) {
    return 'education';
  }
  return 'work';
}

/**
 * Normalizes /api/portfolio.php JSON payload into the shape expected by portfolio components,
 * preserving static fallback values for any omitted fields.
 */
export function mapDbPayloadToPortfolio(json, fallback) {
  if (!json || !json.ok) {
    return fallback;
  }

  const p = json.profile || {};
  const fb = fallback.profile;

  const aboutParagraphs = p.about_description
    ? String(p.about_description)
        .split(/\r?\n\s*\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean)
    : fb.aboutParagraphs;

  const serviceTags = p.service_tags
    ? String(p.service_tags)
        .split(',')
        .map((label) => label.trim())
        .filter(Boolean)
        .map((label, idx) => ({
          label,
          variant: TAG_VARIANTS[idx % TAG_VARIANTS.length],
        }))
    : fallback.serviceTags;

  const location = p.location || fb.location;

  return {
    ...fallback,
    profile: {
      ...fb,
      siteTitle: p.site_title || fb.siteTitle,
      headerLogo: p.brand_logo_header || fb.headerLogo,
      footerLogo: p.brand_logo_footer || fb.footerLogo,
      mobileMenuLogo: p.brand_logo_header || fb.mobileMenuLogo,
      heroTitle: p.hero_title || fb.heroTitle,
      heroSubtitleRoles:
        p.hero_subtitle_roles !== undefined && p.hero_subtitle_roles !== null
          ? p.hero_subtitle_roles
          : fb.heroSubtitleRoles,
      heroName: p.hero_name || fb.heroName,
      heroBio: p.hero_bio || fb.heroBio,
      heroAvatar: p.hero_image || fb.heroAvatar,
      yearsExperience: p.years_experience || fb.yearsExperience,
      projectsDoneValue: p.projects_done_value || fb.projectsDoneValue,
      projectsDoneLabel: p.projects_done_label || fb.projectsDoneLabel,
      clientsCountValue: p.clients_count_value || fb.clientsCountValue,
      clientsCountLabel: p.clients_count_label || fb.clientsCountLabel,
      customBuildValue: p.custom_build_value || fb.customBuildValue,
      customBuildLabel: p.custom_build_label || fb.customBuildLabel,
      bannerFlowerImage: p.banner_badge_image || fb.bannerFlowerImage,
      aboutTagline: p.about_tagline || fb.aboutTagline,
      aboutTitle: p.about_title || fb.aboutTitle,
      aboutParagraphs,
      aboutPortrait: p.about_image || fb.aboutPortrait,
      cvUrl: p.cv_file !== undefined && p.cv_file !== '' ? p.cv_file : fb.cvUrl,
      contactTagline: p.contact_tagline || fb.contactTagline,
      contactHeading: p.contact_heading || fb.contactHeading,
      contactWorkspaceImage: p.contact_image || fb.contactWorkspaceImage,
      location,
      locationWithDash: location.startsWith('-') ? location : `- ${location}`,
      email: p.email || fb.email,
      phone: p.phone || fb.phone,
      whatsappUrl: p.whatsapp_url ?? fb.whatsappUrl,
      linkedinUrl: p.linkedin_url ?? fb.linkedinUrl,
      githubUrl: p.github_url ?? fb.githubUrl,
      behanceUrl: p.behance_url ?? fb.behanceUrl,
      footerCopyright: p.footer_copyright || fb.footerCopyright,
      aboutStackTags: parseTechList(p.about_stack_tags, fb.aboutStackTags || DEFAULT_ABOUT_STACK),
      heroTechChips: parseTechList(p.hero_tech_chips, fb.heroTechChips || DEFAULT_HERO_TECH_CHIPS),
      aboutFloatIcons: parseTechList(
        p.about_float_icons,
        fb.aboutFloatIcons || DEFAULT_ABOUT_FLOAT_ICONS
      ),
      sectionHeadings: parseSectionHeadings(p.section_headings),
    },
    serviceTags,
    skills: Array.isArray(json.skills)
      ? json.skills.map((s) => ({
          id: Number(s.id),
          name: s.name,
          percentage: Number(s.percentage),
          icon: s.icon_path || '/assets/images/skills/javascript.png',
        }))
      : fallback.skills,
    technicalArsenal: Array.isArray(json.technicalArsenal)
      ? json.technicalArsenal.map((box) => ({
          id: Number(box.id),
          title: box.title,
          icon: box.icon || 'fa-solid fa-layer-group',
          items: parseTechList(box.items, []),
        }))
      : fallback.technicalArsenal,
    experiences: Array.isArray(json.experiences)
      ? json.experiences.map((exp) => ({
          id: Number(exp.id),
          kind: inferExperienceKind(exp),
          period: exp.period,
          title: exp.title,
          organization: exp.organization,
          description: exp.description || '',
        }))
      : fallback.experiences,
    works: Array.isArray(json.works)
      ? json.works.map((w) => ({
          id: Number(w.id),
          title: w.title,
          category: w.category || 'Web Development',
          description: w.description || '',
          highlights: w.highlights || '',
          techStack: w.tech_stack || '',
          image: w.image_path,
          projectUrl: w.project_url || '',
          sourceCodeUrl: w.source_code_url || '',
          adminUrl: w.admin_url || '',
        }))
      : fallback.works,
    mobileApps: Array.isArray(json.mobileApps)
      ? json.mobileApps.map((app) => ({
          id: Number(app.id),
          name: app.name,
          platform: app.platform || 'Flutter',
          description: app.description || '',
          highlights: app.highlights || '',
          techStack: app.tech_stack || '',
          image: app.image_path,
          sourceCodeUrl: app.source_code_url || '',
          liveUrl: app.live_url || '',
          adminUrl: app.admin_url || '',
        }))
      : fallback.mobileApps || [],
    freelanceCarousel: Array.isArray(json.freelanceCarousel)
      ? json.freelanceCarousel.map((f) => ({
          id: Number(f.id),
          title: f.title,
          subtitle: f.subtitle || '',
          description: f.description || '',
          highlights: f.highlights || '',
          techStack: f.tech_stack || '',
          image: f.image_path,
          projectUrl: f.project_url || '',
          sourceCodeUrl: f.source_code_url || '',
          adminUrl: f.admin_url || '',
          darkBgWhite: Boolean(Number(f.dark_bg_white)),
        }))
      : fallback.freelanceCarousel,
    freelanceShowcase: Array.isArray(json.freelanceShowcase)
      ? json.freelanceShowcase.map((f) => ({
          id: Number(f.id),
          title: f.title,
          subtitle: f.subtitle || '',
          description: f.description || '',
          highlights: f.highlights || '',
          techStack: f.tech_stack || '',
          image: f.image_path,
          projectUrl: f.project_url || '',
          sourceCodeUrl: f.source_code_url || '',
          adminUrl: f.admin_url || '',
        }))
      : fallback.freelanceShowcase,
    clients: Array.isArray(json.clients)
      ? json.clients.map((c) => ({
          id: Number(c.id),
          name: c.name,
          logo: c.logo_path,
          websiteUrl: c.website_url || '',
        }))
      : fallback.clients,
  };
}
