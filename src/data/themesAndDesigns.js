export const STORAGE_KEY = 'athulya-theme-settings';
export const LEGACY_THEME_KEY = 'athulya-theme';

export const DEFAULT_SECTION_LAYOUTS = {
  header: 'default',
  hero: 'default',
  intro: 'default',
  about: 'default',
  skills: 'default',
  technicalArsenal: 'default',
  experience: 'default',
  works: 'default',
  mobileApps: 'default',
  freelance: 'default',
  clients: 'default',
  contact: 'default',
  footer: 'default',
};

export const DEFAULT_SETTINGS = {
  themeId: 'midnight-cyber',
  designId: 'executive-glass',
  layoutId: 'asymmetric-modern',
  fontId: 'preset',
  sectionLayouts: { ...DEFAULT_SECTION_LAYOUTS },
  customAccent: '', // hex override e.g. '#FF4D6D', empty = use theme default
  radiusScale: 'preset', // 'preset' | 'sharp' | 'balanced' | 'rounded' | 'pill'
  blurLevel: 'preset', // 'preset' | 'none' | 'subtle' | 'rich'
  ambientEffects: true,
  fontScale: 'standard', // 'compact' | 'standard' | 'editorial'
  allowVisitorSwitch: false,
  adminSyncedAt: '',
};

/**
 * 10 curated Color Themes (6 Dark, 4 Light) with complete CSS token palettes.
 */
export const THEMES = [
  {
    id: 'midnight-cyber',
    name: 'Midnight Cyber',
    subtitle: 'Deep Navy · Electric Cyan',
    mode: 'dark',
    swatches: ['#4169FF', '#8B5CF6', '#00D4FF', '#080B16'],
    vars: {
      '--bg-primary': '#080B16',
      '--bg-primary-rgb': '8, 11, 22',
      '--bg-secondary': '#101426',
      '--bg-secondary-rgb': '16, 20, 38',
      '--bg-elevated': 'rgba(16, 20, 38, 0.72)',
      '--bg-glass': 'rgba(16, 20, 38, 0.58)',
      '--bg-glass-strong': 'rgba(12, 16, 32, 0.86)',
      '--text-primary': '#F8FAFC',
      '--text-secondary': '#A6B2CC',
      '--text-muted': '#7683A2',
      '--accent-blue': '#4169FF',
      '--accent-blue-rgb': '65, 105, 255',
      '--accent-purple': '#8B5CF6',
      '--accent-purple-rgb': '139, 92, 246',
      '--accent-cyan': '#00D4FF',
      '--accent-cyan-rgb': '0, 212, 255',
      '--border-glass': 'rgba(255, 255, 255, 0.1)',
      '--surface-contrast-rgb': '255, 255, 255',
      '--shadow-card': '0 24px 60px rgba(2, 4, 14, 0.65)',
      '--client-well-bg': 'rgba(255, 255, 255, 0.96)',
      '--marquee-card-bg': 'rgba(16, 20, 38, 0.82)',
      '--marquee-fade-color': '#080B16',
      '--color-lightbox-bg': '#101426',
      '--header-bar-bg': 'rgba(16, 20, 38, 0.56)',
      '--footer-bg': 'rgba(8, 11, 22, 0.85)',
      '--work-chrome-bg': 'rgba(8, 11, 22, 0.72)',
      '--work-viewport-bg': '#0d1224',
      '--badge-edu-color': '#C4B5FD',
      '--badge-avail-color': '#00F5A0',
      '--badge-avail-bg': 'rgba(0, 245, 160, 0.1)',
      '--badge-avail-border': 'rgba(0, 245, 160, 0.3)',
    },
  },
  {
    id: 'arctic-frost',
    name: 'Arctic Frost',
    subtitle: 'Ice White · Royal Indigo',
    mode: 'light',
    swatches: ['#4169FF', '#7C3AED', '#0284C7', '#F4F7FF'],
    vars: {
      '--bg-primary': '#F4F7FF',
      '--bg-primary-rgb': '244, 247, 255',
      '--bg-secondary': '#FFFFFF',
      '--bg-secondary-rgb': '255, 255, 255',
      '--bg-elevated': 'rgba(255, 255, 255, 0.88)',
      '--bg-glass': 'rgba(255, 255, 255, 0.74)',
      '--bg-glass-strong': 'rgba(255, 255, 255, 0.94)',
      '--text-primary': '#0B1022',
      '--text-secondary': '#3E4A6B',
      '--text-muted': '#677494',
      '--accent-blue': '#4169FF',
      '--accent-blue-rgb': '65, 105, 255',
      '--accent-purple': '#7C3AED',
      '--accent-purple-rgb': '124, 58, 237',
      '--accent-cyan': '#0284C7',
      '--accent-cyan-rgb': '2, 132, 199',
      '--border-glass': 'rgba(15, 23, 42, 0.1)',
      '--surface-contrast-rgb': '15, 23, 42',
      '--shadow-card': '0 20px 50px rgba(15, 23, 42, 0.08)',
      '--client-well-bg': '#FFFFFF',
      '--marquee-card-bg': '#FFFFFF',
      '--marquee-fade-color': '#F4F7FF',
      '--color-lightbox-bg': '#FFFFFF',
      '--header-bar-bg': 'rgba(255, 255, 255, 0.78)',
      '--footer-bg': 'rgba(255, 255, 255, 0.82)',
      '--work-chrome-bg': 'rgba(241, 245, 255, 0.9)',
      '--work-viewport-bg': '#e7eefc',
      '--badge-edu-color': '#6D28D9',
      '--badge-avail-color': '#058A5B',
      '--badge-avail-bg': 'rgba(5, 138, 91, 0.1)',
      '--badge-avail-border': 'rgba(5, 138, 91, 0.28)',
    },
  },
  {
    id: 'emerald-matrix',
    name: 'Emerald Matrix',
    subtitle: 'Obsidian · Neon Mint',
    mode: 'dark',
    swatches: ['#10B981', '#06B6D4', '#00F5A0', '#05110E'],
    vars: {
      '--bg-primary': '#05110E',
      '--bg-primary-rgb': '5, 17, 14',
      '--bg-secondary': '#0B1E18',
      '--bg-secondary-rgb': '11, 30, 24',
      '--bg-elevated': 'rgba(11, 30, 24, 0.74)',
      '--bg-glass': 'rgba(11, 30, 24, 0.6)',
      '--bg-glass-strong': 'rgba(8, 22, 18, 0.88)',
      '--text-primary': '#ECFDF5',
      '--text-secondary': '#A7D7C5',
      '--text-muted': '#6BA892',
      '--accent-blue': '#10B981',
      '--accent-blue-rgb': '16, 185, 129',
      '--accent-purple': '#06B6D4',
      '--accent-purple-rgb': '6, 182, 212',
      '--accent-cyan': '#00F5A0',
      '--accent-cyan-rgb': '0, 245, 160',
      '--border-glass': 'rgba(167, 243, 208, 0.12)',
      '--surface-contrast-rgb': '236, 253, 245',
      '--shadow-card': '0 24px 60px rgba(2, 12, 8, 0.68)',
      '--client-well-bg': 'rgba(255, 255, 255, 0.96)',
      '--marquee-card-bg': 'rgba(11, 30, 24, 0.84)',
      '--marquee-fade-color': '#05110E',
      '--color-lightbox-bg': '#0B1E18',
      '--header-bar-bg': 'rgba(11, 30, 24, 0.62)',
      '--footer-bg': 'rgba(5, 17, 14, 0.88)',
      '--work-chrome-bg': 'rgba(5, 17, 14, 0.78)',
      '--work-viewport-bg': '#081813',
      '--badge-edu-color': '#67E8F9',
      '--badge-avail-color': '#00F5A0',
      '--badge-avail-bg': 'rgba(0, 245, 160, 0.12)',
      '--badge-avail-border': 'rgba(0, 245, 160, 0.35)',
    },
  },
  {
    id: 'sunset-ember',
    name: 'Sunset Ember',
    subtitle: 'Volcanic Dark · Amber Blaze',
    mode: 'dark',
    swatches: ['#F97316', '#EC4899', '#FBBF24', '#120A08'],
    vars: {
      '--bg-primary': '#120A08',
      '--bg-primary-rgb': '18, 10, 8',
      '--bg-secondary': '#1E120F',
      '--bg-secondary-rgb': '30, 18, 15',
      '--bg-elevated': 'rgba(30, 18, 15, 0.76)',
      '--bg-glass': 'rgba(30, 18, 15, 0.6)',
      '--bg-glass-strong': 'rgba(24, 14, 11, 0.88)',
      '--text-primary': '#FFF7ED',
      '--text-secondary': '#E2BEB0',
      '--text-muted': '#AD8374',
      '--accent-blue': '#F97316',
      '--accent-blue-rgb': '249, 115, 22',
      '--accent-purple': '#EC4899',
      '--accent-purple-rgb': '236, 72, 153',
      '--accent-cyan': '#FBBF24',
      '--accent-cyan-rgb': '251, 191, 36',
      '--border-glass': 'rgba(254, 215, 170, 0.12)',
      '--surface-contrast-rgb': '255, 247, 237',
      '--shadow-card': '0 24px 60px rgba(12, 4, 2, 0.68)',
      '--client-well-bg': 'rgba(255, 255, 255, 0.96)',
      '--marquee-card-bg': 'rgba(30, 18, 15, 0.84)',
      '--marquee-fade-color': '#120A08',
      '--color-lightbox-bg': '#1E120F',
      '--header-bar-bg': 'rgba(30, 18, 15, 0.62)',
      '--footer-bg': 'rgba(18, 10, 8, 0.9)',
      '--work-chrome-bg': 'rgba(18, 10, 8, 0.78)',
      '--work-viewport-bg': '#170d0a',
      '--badge-edu-color': '#F9A8D4',
      '--badge-avail-color': '#34D399',
      '--badge-avail-bg': 'rgba(52, 211, 153, 0.12)',
      '--badge-avail-border': 'rgba(52, 211, 153, 0.34)',
    },
  },
  {
    id: 'royal-amethyst',
    name: 'Royal Amethyst',
    subtitle: 'Velvet Plum · Orchid Pink',
    mode: 'dark',
    swatches: ['#9333EA', '#EC4899', '#38BDF8', '#0D0717'],
    vars: {
      '--bg-primary': '#0D0717',
      '--bg-primary-rgb': '13, 7, 23',
      '--bg-secondary': '#170E28',
      '--bg-secondary-rgb': '23, 14, 40',
      '--bg-elevated': 'rgba(23, 14, 40, 0.76)',
      '--bg-glass': 'rgba(23, 14, 40, 0.6)',
      '--bg-glass-strong': 'rgba(18, 10, 32, 0.88)',
      '--text-primary': '#FAF5FF',
      '--text-secondary': '#CBB9E6',
      '--text-muted': '#8E78B2',
      '--accent-blue': '#9333EA',
      '--accent-blue-rgb': '147, 51, 234',
      '--accent-purple': '#EC4899',
      '--accent-purple-rgb': '236, 72, 153',
      '--accent-cyan': '#38BDF8',
      '--accent-cyan-rgb': '56, 189, 248',
      '--border-glass': 'rgba(233, 213, 255, 0.12)',
      '--surface-contrast-rgb': '250, 245, 255',
      '--shadow-card': '0 24px 60px rgba(7, 3, 16, 0.7)',
      '--client-well-bg': 'rgba(255, 255, 255, 0.96)',
      '--marquee-card-bg': 'rgba(23, 14, 40, 0.84)',
      '--marquee-fade-color': '#0D0717',
      '--color-lightbox-bg': '#170E28',
      '--header-bar-bg': 'rgba(23, 14, 40, 0.62)',
      '--footer-bg': 'rgba(13, 7, 23, 0.88)',
      '--work-chrome-bg': 'rgba(13, 7, 23, 0.78)',
      '--work-viewport-bg': '#130b22',
      '--badge-edu-color': '#F9A8D4',
      '--badge-avail-color': '#00F5A0',
      '--badge-avail-bg': 'rgba(0, 245, 160, 0.1)',
      '--badge-avail-border': 'rgba(0, 245, 160, 0.3)',
    },
  },
  {
    id: 'crimson-noir',
    name: 'Crimson Noir',
    subtitle: 'Carbon Black · Scarlet Gold',
    mode: 'dark',
    swatches: ['#EF4444', '#F43F5E', '#F59E0B', '#0C0709'],
    vars: {
      '--bg-primary': '#0C0709',
      '--bg-primary-rgb': '12, 7, 9',
      '--bg-secondary': '#180E12',
      '--bg-secondary-rgb': '24, 14, 18',
      '--bg-elevated': 'rgba(24, 14, 18, 0.76)',
      '--bg-glass': 'rgba(24, 14, 18, 0.62)',
      '--bg-glass-strong': 'rgba(19, 10, 14, 0.88)',
      '--text-primary': '#FFF1F2',
      '--text-secondary': '#D9B6BE',
      '--text-muted': '#9D737D',
      '--accent-blue': '#EF4444',
      '--accent-blue-rgb': '239, 68, 68',
      '--accent-purple': '#F43F5E',
      '--accent-purple-rgb': '244, 63, 94',
      '--accent-cyan': '#F59E0B',
      '--accent-cyan-rgb': '245, 158, 11',
      '--border-glass': 'rgba(255, 228, 230, 0.11)',
      '--surface-contrast-rgb': '255, 241, 242',
      '--shadow-card': '0 24px 60px rgba(8, 2, 4, 0.7)',
      '--client-well-bg': 'rgba(255, 255, 255, 0.96)',
      '--marquee-card-bg': 'rgba(24, 14, 18, 0.84)',
      '--marquee-fade-color': '#0C0709',
      '--color-lightbox-bg': '#180E12',
      '--header-bar-bg': 'rgba(24, 14, 18, 0.62)',
      '--footer-bg': 'rgba(12, 7, 9, 0.9)',
      '--work-chrome-bg': 'rgba(12, 7, 9, 0.78)',
      '--work-viewport-bg': '#140b0e',
      '--badge-edu-color': '#FDA4AF',
      '--badge-avail-color': '#34D399',
      '--badge-avail-bg': 'rgba(52, 211, 153, 0.1)',
      '--badge-avail-border': 'rgba(52, 211, 153, 0.3)',
    },
  },
  {
    id: 'oceanic-abyss',
    name: 'Oceanic Abyss',
    subtitle: 'Deep Trench · Aqua Teal',
    mode: 'dark',
    swatches: ['#06B6D4', '#3B82F6', '#2DD4BF', '#041019'],
    vars: {
      '--bg-primary': '#041019',
      '--bg-primary-rgb': '4, 16, 25',
      '--bg-secondary': '#091D2C',
      '--bg-secondary-rgb': '9, 29, 44',
      '--bg-elevated': 'rgba(9, 29, 44, 0.75)',
      '--bg-glass': 'rgba(9, 29, 44, 0.6)',
      '--bg-glass-strong': 'rgba(6, 22, 34, 0.88)',
      '--text-primary': '#F0FDFA',
      '--text-secondary': '#9FD1DF',
      '--text-muted': '#6498A8',
      '--accent-blue': '#3B82F6',
      '--accent-blue-rgb': '59, 130, 246',
      '--accent-purple': '#06B6D4',
      '--accent-purple-rgb': '6, 182, 212',
      '--accent-cyan': '#2DD4BF',
      '--accent-cyan-rgb': '45, 212, 191',
      '--border-glass': 'rgba(204, 251, 241, 0.12)',
      '--surface-contrast-rgb': '240, 253, 250',
      '--shadow-card': '0 24px 60px rgba(2, 9, 15, 0.7)',
      '--client-well-bg': 'rgba(255, 255, 255, 0.96)',
      '--marquee-card-bg': 'rgba(9, 29, 44, 0.84)',
      '--marquee-fade-color': '#041019',
      '--color-lightbox-bg': '#091D2C',
      '--header-bar-bg': 'rgba(9, 29, 44, 0.62)',
      '--footer-bg': 'rgba(4, 16, 25, 0.88)',
      '--work-chrome-bg': 'rgba(4, 16, 25, 0.78)',
      '--work-viewport-bg': '#071622',
      '--badge-edu-color': '#67E8F9',
      '--badge-avail-color': '#2DD4BF',
      '--badge-avail-bg': 'rgba(45, 212, 191, 0.12)',
      '--badge-avail-border': 'rgba(45, 212, 191, 0.34)',
    },
  },
  {
    id: 'solar-champagne',
    name: 'Solar Champagne',
    subtitle: 'Warm Ivory · Terracotta Gold',
    mode: 'light',
    swatches: ['#EA580C', '#D97706', '#B45309', '#FDF8F2'],
    vars: {
      '--bg-primary': '#FDF8F2',
      '--bg-primary-rgb': '253, 248, 242',
      '--bg-secondary': '#FFFFFF',
      '--bg-secondary-rgb': '255, 255, 255',
      '--bg-elevated': 'rgba(255, 255, 255, 0.9)',
      '--bg-glass': 'rgba(255, 252, 247, 0.78)',
      '--bg-glass-strong': 'rgba(255, 255, 255, 0.95)',
      '--text-primary': '#1C1410',
      '--text-secondary': '#574338',
      '--text-muted': '#856B5C',
      '--accent-blue': '#EA580C',
      '--accent-blue-rgb': '234, 88, 12',
      '--accent-purple': '#D97706',
      '--accent-purple-rgb': '217, 119, 6',
      '--accent-cyan': '#B45309',
      '--accent-cyan-rgb': '180, 83, 9',
      '--border-glass': 'rgba(67, 20, 7, 0.11)',
      '--surface-contrast-rgb': '67, 20, 7',
      '--shadow-card': '0 20px 50px rgba(67, 20, 7, 0.08)',
      '--client-well-bg': '#FFFFFF',
      '--marquee-card-bg': '#FFFFFF',
      '--marquee-fade-color': '#FDF8F2',
      '--color-lightbox-bg': '#FFFFFF',
      '--header-bar-bg': 'rgba(255, 255, 255, 0.82)',
      '--footer-bg': 'rgba(255, 252, 247, 0.88)',
      '--work-chrome-bg': 'rgba(253, 242, 232, 0.92)',
      '--work-viewport-bg': '#f6ebe0',
      '--badge-edu-color': '#B45309',
      '--badge-avail-color': '#047857',
      '--badge-avail-bg': 'rgba(4, 120, 87, 0.1)',
      '--badge-avail-border': 'rgba(4, 120, 87, 0.28)',
    },
  },
  {
    id: 'mint-botanical',
    name: 'Mint Botanical',
    subtitle: 'Sage Whisper · Forest Teal',
    mode: 'light',
    swatches: ['#0D9488', '#059669', '#0284C7', '#F2FAF6'],
    vars: {
      '--bg-primary': '#F2FAF6',
      '--bg-primary-rgb': '242, 250, 246',
      '--bg-secondary': '#FFFFFF',
      '--bg-secondary-rgb': '255, 255, 255',
      '--bg-elevated': 'rgba(255, 255, 255, 0.88)',
      '--bg-glass': 'rgba(255, 255, 255, 0.76)',
      '--bg-glass-strong': 'rgba(255, 255, 255, 0.94)',
      '--text-primary': '#0B211A',
      '--text-secondary': '#34584C',
      '--text-muted': '#5E8275',
      '--accent-blue': '#0D9488',
      '--accent-blue-rgb': '13, 148, 136',
      '--accent-purple': '#059669',
      '--accent-purple-rgb': '5, 150, 105',
      '--accent-cyan': '#0F766E',
      '--accent-cyan-rgb': '15, 118, 110',
      '--border-glass': 'rgba(6, 78, 59, 0.11)',
      '--surface-contrast-rgb': '6, 78, 59',
      '--shadow-card': '0 20px 50px rgba(6, 78, 59, 0.08)',
      '--client-well-bg': '#FFFFFF',
      '--marquee-card-bg': '#FFFFFF',
      '--marquee-fade-color': '#F2FAF6',
      '--color-lightbox-bg': '#FFFFFF',
      '--header-bar-bg': 'rgba(255, 255, 255, 0.82)',
      '--footer-bg': 'rgba(255, 255, 255, 0.86)',
      '--work-chrome-bg': 'rgba(236, 250, 244, 0.92)',
      '--work-viewport-bg': '#e2f4ec',
      '--badge-edu-color': '#047857',
      '--badge-avail-color': '#047857',
      '--badge-avail-bg': 'rgba(4, 120, 87, 0.1)',
      '--badge-avail-border': 'rgba(4, 120, 87, 0.28)',
    },
  },
  {
    id: 'rose-quartz',
    name: 'Rose Quartz',
    subtitle: 'Blush Pearl · Berry Plum',
    mode: 'light',
    swatches: ['#E11D48', '#9333EA', '#BE123C', '#FDF3F6'],
    vars: {
      '--bg-primary': '#FDF3F6',
      '--bg-primary-rgb': '253, 243, 246',
      '--bg-secondary': '#FFFFFF',
      '--bg-secondary-rgb': '255, 255, 255',
      '--bg-elevated': 'rgba(255, 255, 255, 0.9)',
      '--bg-glass': 'rgba(255, 250, 252, 0.78)',
      '--bg-glass-strong': 'rgba(255, 255, 255, 0.95)',
      '--text-primary': '#260E18',
      '--text-secondary': '#613849',
      '--text-muted': '#8E6274',
      '--accent-blue': '#E11D48',
      '--accent-blue-rgb': '225, 29, 72',
      '--accent-purple': '#9333EA',
      '--accent-purple-rgb': '147, 51, 234',
      '--accent-cyan': '#BE123C',
      '--accent-cyan-rgb': '190, 18, 60',
      '--border-glass': 'rgba(136, 19, 55, 0.11)',
      '--surface-contrast-rgb': '136, 19, 55',
      '--shadow-card': '0 20px 50px rgba(136, 19, 55, 0.08)',
      '--client-well-bg': '#FFFFFF',
      '--marquee-card-bg': '#FFFFFF',
      '--marquee-fade-color': '#FDF3F6',
      '--color-lightbox-bg': '#FFFFFF',
      '--header-bar-bg': 'rgba(255, 255, 255, 0.82)',
      '--footer-bg': 'rgba(255, 250, 252, 0.88)',
      '--work-chrome-bg': 'rgba(253, 238, 243, 0.92)',
      '--work-viewport-bg': '#f9e6ec',
      '--badge-edu-color': '#7E22CE',
      '--badge-avail-color': '#047857',
      '--badge-avail-bg': 'rgba(4, 120, 87, 0.1)',
      '--badge-avail-border': 'rgba(4, 120, 87, 0.28)',
    },
  },
];

/**
 * 10 standard professional Theme Structure Designs transforming header framing,
 * surface architecture, section dividers, card elevation, and button geometry.
 */
export const DESIGNS = [
  {
    id: 'executive-glass',
    name: 'Executive Glass',
    badge: 'Default',
    description: 'Floating pill header, frosted 24px glass cards, soft ambient glow',
    previewStyle: { radius: '12px', border: '1px solid rgba(255,255,255,0.2)', shadow: '0 8px 20px rgba(0,0,0,0.22)' },
  },
  {
    id: 'corporate-slate',
    name: 'Corporate Slate',
    badge: 'Enterprise',
    description: 'Full-width top nav bar, crisp 12px solid cards, clean 1px borders',
    previewStyle: { radius: '6px', border: '1px solid var(--border-glass)', shadow: '0 4px 12px rgba(0,0,0,0.12)' },
  },
  {
    id: 'swiss-minimal',
    name: 'Swiss Minimalist',
    badge: 'Precision',
    description: 'Clean 2px corners, hairline section dividers, flat high-contrast surfaces',
    previewStyle: { radius: '2px', border: '1px solid var(--border-glass)', shadow: 'none' },
  },
  {
    id: 'editorial-magazine',
    name: 'Editorial Magazine',
    badge: 'Publication',
    description: 'Structured 10px frames, rounded-rect portrait, refined accent rules',
    previewStyle: { radius: '5px', border: '1px solid rgba(var(--accent-cyan-rgb),0.32)', shadow: '0 6px 16px rgba(0,0,0,0.12)' },
  },
  {
    id: 'modern-saas',
    name: 'Modern SaaS',
    badge: 'Product',
    description: '16px product cards, subtle top specular border, crisp 10px buttons',
    previewStyle: { radius: '8px', border: '1px solid rgba(var(--accent-blue-rgb),0.35)', shadow: '0 10px 24px rgba(var(--accent-blue-rgb),0.16)' },
  },
  {
    id: 'nordic-clean',
    name: 'Nordic Airy',
    badge: 'Calm',
    description: 'Generous open whitespace, soft 20px hairline cards, understated elevation',
    previewStyle: { radius: '10px', border: '1px solid var(--border-glass)', shadow: '0 4px 18px rgba(0,0,0,0.06)' },
  },
  {
    id: 'atelier-luxury',
    name: 'Atelier Prestige',
    badge: 'Executive',
    description: 'Sleek 4px gallery frames, subtle metallic rims, sharp rectangular CTAs',
    previewStyle: { radius: '2px', border: '1px solid rgba(var(--accent-cyan-rgb),0.45)', shadow: '0 14px 30px rgba(0,0,0,0.22)' },
  },
  {
    id: 'bento-studio',
    name: 'Bento Studio',
    badge: 'Modular',
    description: 'Apple-style 28px modular bento containers, deep layered shadows, pill CTAs',
    previewStyle: { radius: '16px', border: '1px solid rgba(255,255,255,0.18)', shadow: '0 12px 28px rgba(0,0,0,0.2)' },
  },
  {
    id: 'architectural-grid',
    name: 'Architectural Grid',
    badge: '0px',
    description: 'Sharp 0px corners, left accent-bar highlights, visible structural gridlines',
    previewStyle: { radius: '0px', border: '1.5px solid var(--accent-blue)', shadow: 'none' },
  },
  {
    id: 'elevated-card',
    name: 'Elevated Card Pro',
    badge: 'Agency',
    description: 'Sculpted 18px cards with specular rim highlights and multi-stop depth',
    previewStyle: { radius: '9px', border: '1px solid rgba(255,255,255,0.16)', shadow: 'inset 0 1px 0 rgba(255,255,255,0.22), 0 12px 24px rgba(0,0,0,0.25)' },
  },
];

/**
 * 10 structural Layout presets controlling grid columns, alignment, ordering, and spacing.
 */
export const LAYOUTS = [
  {
    id: 'asymmetric-modern',
    name: 'Asymmetric Modern',
    badge: 'Default',
    description: 'Standard 1.15/0.85 hero split, alternating timeline, 12-col bento works',
  },
  {
    id: 'reversed-mirror',
    name: 'Mirrored Split',
    badge: 'Flipped',
    description: 'Avatar & visuals anchored left, intro/bio/contact columns mirrored right',
  },
  {
    id: 'centered-spotlight',
    name: 'Centered Spotlight',
    badge: 'Symmetry',
    description: 'Centered hero stage & typography, symmetrical 3-col skills & works grids',
  },
  {
    id: 'compact-bento',
    name: 'Compact Bento',
    badge: 'Dense',
    description: 'Tighter 1120px width, compact section rhythm, 4-col skills & 3-col works',
  },
  {
    id: 'wide-editorial',
    name: 'Wide Editorial',
    badge: '1380px',
    description: 'Expanded canvas, left-aligned headers, 2-col large works & left timeline',
  },
  {
    id: 'magazine-masonry',
    name: 'Magazine Bar',
    badge: 'Full Nav',
    description: 'Edge-to-edge top navbar, 3-col skills, 8/4 asymmetric works showcase',
  },
  {
    id: 'sidebar-timeline',
    name: 'Left-Rail Flow',
    badge: 'Structured',
    description: 'Left-aligned vertical career rail, horizontal skill cards, 2-col works',
  },
  {
    id: 'showcase-gallery',
    name: 'Gallery Focus',
    badge: 'Portfolio',
    description: 'Large 2-col featured project frames, 4-col freelance showcase, 3-col clients',
  },
  {
    id: 'minimal-stack',
    name: 'Single Stack',
    badge: 'Focused',
    description: '960px single-column editorial reading flow across hero, about & works',
  },
  {
    id: 'dashboard-grid',
    name: 'Matrix Grid',
    badge: '2-Col Exp',
    description: 'Side-by-side 2-col timeline grid, 4-col skills matrix, 3-col uniform bento',
  },
];

/**
 * 10 standard professional Fonts selectable by Admin.
 */
export const FONTS = [
  {
    id: 'inter',
    name: 'Inter',
    category: 'UI & SaaS',
    description: 'Crisp, neutral, high-legibility modern interface standard',
    display: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    heading: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  {
    id: 'poppins',
    name: 'Poppins',
    category: 'Geometric',
    description: 'Friendly, balanced geometric sans-serif for creative portfolios',
    display: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
    heading: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
    body: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  {
    id: 'roboto',
    name: 'Roboto',
    category: 'Corporate',
    description: 'Clean Google Material standard with crisp structured rhythm',
    display: "'Roboto', -apple-system, BlinkMacSystemFont, sans-serif",
    heading: "'Roboto', -apple-system, BlinkMacSystemFont, sans-serif",
    body: "'Roboto', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  {
    id: 'montserrat',
    name: 'Montserrat',
    category: 'Agency',
    description: 'Bold, confident contemporary sans with wide visual presence',
    display: "'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif",
    heading: "'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif",
    body: "'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  {
    id: 'open-sans',
    name: 'Open Sans',
    category: 'Humanist',
    description: 'Open, neutral corporate readability across all screen sizes',
    display: "'Open Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    heading: "'Open Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    body: "'Open Sans', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  {
    id: 'lato',
    name: 'Lato',
    category: 'Executive',
    description: 'Warm semi-rounded precision trusted in business web apps',
    display: "'Lato', -apple-system, BlinkMacSystemFont, sans-serif",
    heading: "'Lato', -apple-system, BlinkMacSystemFont, sans-serif",
    body: "'Lato', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  {
    id: 'dm-sans',
    name: 'DM Sans',
    category: 'Product',
    description: 'Minimalist low-contrast geometric sans for modern digital products',
    display: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    heading: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    body: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  {
    id: 'jakarta',
    name: 'Plus Jakarta Sans',
    category: 'Developer',
    description: 'Sharp contemporary tech sans tailored for modern web studios',
    display: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    heading: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    body: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  {
    id: 'playfair',
    name: 'Playfair + Source Sans',
    category: 'Editorial',
    description: 'Classic high-contrast serif headings paired with clean Source Sans',
    display: "'Playfair Display', Georgia, serif",
    heading: "'Playfair Display', Georgia, serif",
    body: "'Source Sans 3', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  {
    id: 'ibm-plex',
    name: 'IBM Plex Sans',
    category: 'Enterprise',
    description: 'Precision corporate engineering sans-serif with technical clarity',
    display: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    heading: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    body: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif",
  },
];

/**
 * Per-section layout controls for all 11 portfolio sections (Admin Side).
 */
export const SECTION_LAYOUT_CONFIG = [
  {
    key: 'header',
    label: 'Header Navigation',
    icon: 'fa-solid fa-window-maximize',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'floating-pill', label: 'Floating Pill' },
      { id: 'full-width', label: 'Full-Width Bar' },
      { id: 'centered-nav', label: 'Centered Nav' },
      { id: 'compact', label: 'Compact Slim' },
    ],
  },
  {
    key: 'hero',
    label: 'Hero Section',
    icon: 'fa-solid fa-star',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'split-right', label: 'Avatar Right' },
      { id: 'split-left', label: 'Avatar Left' },
      { id: 'centered', label: 'Centered' },
      { id: 'stacked', label: 'Single Stack' },
    ],
  },
  {
    key: 'intro',
    label: 'Intro Strip',
    icon: 'fa-solid fa-grip',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'bento-3col', label: '3-Col Bento' },
      { id: 'reversed-3col', label: 'Reversed 3-Col' },
      { id: 'split-2col', label: '2-Col + Banner' },
      { id: 'stacked-1col', label: 'Stacked Row' },
    ],
  },
  {
    key: 'about',
    label: 'About Me',
    icon: 'fa-solid fa-user',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'split-right', label: 'Photo Right' },
      { id: 'split-left', label: 'Photo Left' },
      { id: 'centered-stack', label: 'Centered' },
      { id: 'compact-2col', label: '50 / 50 Split' },
    ],
  },
  {
    key: 'skills',
    label: 'Skills Grid',
    icon: 'fa-solid fa-code',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'grid-5col', label: '5-Column' },
      { id: 'grid-4col', label: '4-Column' },
      { id: 'grid-3col', label: '3-Column' },
      { id: 'rows-2col', label: '2-Col Rows' },
    ],
  },
  {
    key: 'technicalArsenal',
    label: 'Technical Arsenal',
    icon: 'fa-solid fa-boxes-stacked',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'grid-3col', label: '3-Column' },
      { id: 'grid-2col', label: '2-Column' },
      { id: 'grid-4col', label: '4-Column' },
      { id: 'stack-1col', label: '1-Col Stack' },
    ],
  },
  {
    key: 'experience',
    label: 'Experience Timeline',
    icon: 'fa-solid fa-briefcase',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'zigzag', label: 'Center Zigzag' },
      { id: 'left-rail', label: 'Left Rail' },
      { id: 'right-rail', label: 'Right Rail' },
      { id: 'matrix-2col', label: '2-Col Grid' },
    ],
  },
  {
    key: 'works',
    label: 'Latest Works',
    icon: 'fa-solid fa-layer-group',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'bento-12col', label: 'Bento Grid' },
      { id: 'grid-3col', label: '3-Col Equal' },
      { id: 'grid-2col', label: '2-Col Gallery' },
      { id: 'editorial-8-4', label: '8 / 4 Split' },
      { id: 'stack-1col', label: '1-Col Stack' },
    ],
  },
  {
    key: 'mobileApps',
    label: 'Mobile App Dev',
    icon: 'fa-solid fa-mobile-screen-button',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'grid-3col', label: '3-Column' },
      { id: 'grid-2col', label: '2-Column' },
      { id: 'grid-4col', label: '4-Column' },
      { id: 'stack-1col', label: '1-Col Stack' },
    ],
  },
  {
    key: 'freelance',
    label: 'Freelance Work',
    icon: 'fa-solid fa-rocket',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'grid-3col', label: '3-Col Showcase' },
      { id: 'grid-2col', label: '2-Col Large' },
      { id: 'grid-4col', label: '4-Col Compact' },
      { id: 'showcase-first', label: 'Showcase Top' },
    ],
  },
  {
    key: 'clients',
    label: 'Clients Grid',
    icon: 'fa-solid fa-handshake',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'grid-6col', label: '6-Column' },
      { id: 'grid-4col', label: '4-Column' },
      { id: 'grid-3col', label: '3-Column' },
      { id: 'grid-2col', label: '2-Column' },
    ],
  },
  {
    key: 'contact',
    label: 'Contact Section',
    icon: 'fa-solid fa-envelope',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'split-right', label: 'Card Right' },
      { id: 'split-left', label: 'Card Left' },
      { id: 'centered', label: 'Centered' },
      { id: 'equal-2col', label: '50 / 50 Split' },
    ],
  },
  {
    key: 'footer',
    label: 'Footer Bar',
    icon: 'fa-solid fa-shoe-prints',
    options: [
      { id: 'default', label: 'Auto' },
      { id: 'standard', label: 'Standard Split' },
      { id: 'centered', label: 'Centered Stack' },
      { id: 'reversed', label: 'Reversed Row' },
      { id: 'compact', label: 'Compact Slim' },
    ],
  },
];

export function normalizeSectionLayouts(raw) {
  let obj = raw;
  if (typeof obj === 'string') {
    try {
      obj = JSON.parse(obj);
    } catch {
      obj = {};
    }
  }
  if (!obj || typeof obj !== 'object') obj = {};
  const result = { ...DEFAULT_SECTION_LAYOUTS };
  SECTION_LAYOUT_CONFIG.forEach((sec) => {
    const val = obj[sec.key];
    if (typeof val === 'string' && sec.options.some((o) => o.id === val)) {
      result[sec.key] = val;
    }
  });
  return result;
}

export const CUSTOM_ACCENT_PRESETS = [
  { label: 'Theme Default', value: '' },
  { label: 'Electric Blue', value: '#4169FF' },
  { label: 'Neon Cyan', value: '#00D4FF' },
  { label: 'Vivid Violet', value: '#8B5CF6' },
  { label: 'Emerald', value: '#10B981' },
  { label: 'Blaze Orange', value: '#F97316' },
  { label: 'Rose Pink', value: '#EC4899' },
  { label: 'Amber Gold', value: '#F59E0B' },
  { label: 'Crimson', value: '#EF4444' },
];

export function hexToRgbTuple(hex) {
  if (!hex || typeof hex !== 'string') return null;
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

export function getThemeById(themeId) {
  return THEMES.find((t) => t.id === themeId) || THEMES[0];
}

export function getDesignById(designId) {
  return DESIGNS.find((d) => d.id === designId) || DESIGNS[0];
}

export function getLayoutById(layoutId) {
  return LAYOUTS.find((l) => l.id === layoutId) || LAYOUTS[0];
}

export function getFontById(fontId) {
  return FONTS.find((f) => f.id === fontId) || null;
}

export function loadUserMode() {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(LEGACY_THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return null;
}

export function saveUserMode(mode) {
  if (typeof window === 'undefined') return;
  try {
    if (mode === 'light' || mode === 'dark') {
      window.localStorage.setItem(LEGACY_THEME_KEY, mode);
    }
  } catch {
    // ignore storage errors
  }
}

export function loadThemeSettings() {
  if (typeof window === 'undefined') return { ...DEFAULT_SETTINGS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
        themeId: getThemeById(parsed.themeId).id,
        designId: getDesignById(parsed.designId).id,
        layoutId: getLayoutById(parsed.layoutId).id,
        fontId: parsed.fontId === 'preset' ? 'preset' : getFontById(parsed.fontId)?.id || 'preset',
        sectionLayouts: normalizeSectionLayouts(parsed.sectionLayouts),
      };
    }
  } catch {
    // ignore storage errors
  }
  return { ...DEFAULT_SETTINGS };
}

export function saveThemeSettings(settings) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage errors
  }
}

const RADIUS_OVERRIDES = {
  sharp: { xl: '4px', lg: '4px', md: '2px' },
  balanced: { xl: '16px', lg: '12px', md: '10px' },
  rounded: { xl: '28px', lg: '22px', md: '16px' },
  pill: { xl: '38px', lg: '30px', md: '22px' },
};

const BLUR_OVERRIDES = {
  none: '0px',
  subtle: '8px',
  rich: '26px',
};

const FONT_SCALE_OVERRIDES = {
  compact: '15px',
  standard: '16px',
  editorial: '17px',
};

export function mapDbAppearanceToSettings(row) {
  if (!row || typeof row !== 'object') return null;
  return {
    themeId: getThemeById(row.theme_id).id,
    designId: getDesignById(row.design_id).id,
    layoutId: getLayoutById(row.layout_id).id,
    fontId: row.font_id === 'preset' ? 'preset' : getFontById(row.font_id)?.id || 'preset',
    sectionLayouts: normalizeSectionLayouts(row.section_layouts),
    customAccent: typeof row.custom_accent === 'string' ? row.custom_accent : '',
    radiusScale: row.radius_scale || 'preset',
    blurLevel: row.blur_level || 'preset',
    ambientEffects: row.ambient_effects === undefined ? true : Boolean(Number(row.ambient_effects)),
    fontScale: row.font_scale || 'standard',
    allowVisitorSwitch: false,
    adminSyncedAt: row.updated_at ? String(row.updated_at) : '',
  };
}

const LIGHT_SURFACE_FALLBACK = {
  '--bg-primary': '#F5F7FC',
  '--bg-primary-rgb': '245, 247, 252',
  '--bg-secondary': '#FFFFFF',
  '--bg-secondary-rgb': '255, 255, 255',
  '--bg-elevated': 'rgba(255, 255, 255, 0.88)',
  '--bg-glass': 'rgba(255, 255, 255, 0.76)',
  '--bg-glass-strong': 'rgba(255, 255, 255, 0.94)',
  '--text-primary': '#0B1022',
  '--text-secondary': '#3E4A6B',
  '--text-muted': '#677494',
  '--border-glass': 'rgba(15, 23, 42, 0.1)',
  '--surface-contrast-rgb': '15, 23, 42',
  '--shadow-card': '0 20px 50px rgba(15, 23, 42, 0.08)',
  '--client-well-bg': '#FFFFFF',
  '--marquee-card-bg': '#FFFFFF',
  '--marquee-fade-color': '#F5F7FC',
  '--color-lightbox-bg': '#FFFFFF',
  '--header-bar-bg': 'rgba(255, 255, 255, 0.82)',
  '--footer-bg': 'rgba(255, 255, 255, 0.86)',
  '--work-chrome-bg': 'rgba(241, 245, 255, 0.92)',
  '--work-viewport-bg': '#e7eefc',
  '--badge-edu-color': '#6D28D9',
  '--badge-avail-color': '#058A5B',
  '--badge-avail-bg': 'rgba(5, 138, 91, 0.1)',
  '--badge-avail-border': 'rgba(5, 138, 91, 0.28)',
};

const DARK_SURFACE_FALLBACK = {
  '--bg-primary': '#080B16',
  '--bg-primary-rgb': '8, 11, 22',
  '--bg-secondary': '#101426',
  '--bg-secondary-rgb': '16, 20, 38',
  '--bg-elevated': 'rgba(16, 20, 38, 0.74)',
  '--bg-glass': 'rgba(16, 20, 38, 0.6)',
  '--bg-glass-strong': 'rgba(12, 16, 32, 0.88)',
  '--text-primary': '#F8FAFC',
  '--text-secondary': '#A6B2CC',
  '--text-muted': '#7683A2',
  '--border-glass': 'rgba(255, 255, 255, 0.1)',
  '--surface-contrast-rgb': '255, 255, 255',
  '--shadow-card': '0 24px 60px rgba(2, 4, 14, 0.65)',
  '--client-well-bg': 'rgba(255, 255, 255, 0.96)',
  '--marquee-card-bg': 'rgba(16, 20, 38, 0.82)',
  '--marquee-fade-color': '#080B16',
  '--color-lightbox-bg': '#101426',
  '--header-bar-bg': 'rgba(16, 20, 38, 0.58)',
  '--footer-bg': 'rgba(8, 11, 22, 0.86)',
  '--work-chrome-bg': 'rgba(8, 11, 22, 0.74)',
  '--work-viewport-bg': '#0d1224',
  '--badge-edu-color': '#C4B5FD',
  '--badge-avail-color': '#00F5A0',
  '--badge-avail-bg': 'rgba(0, 245, 160, 0.1)',
  '--badge-avail-border': 'rgba(0, 245, 160, 0.3)',
};

export function applyThemeSettingsToDom(settings, modeOverride = null) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const theme = getThemeById(settings.themeId);
  const design = getDesignById(settings.designId);
  const layout = getLayoutById(settings.layoutId);
  const effectiveMode = modeOverride === 'light' || modeOverride === 'dark' ? modeOverride : theme.mode;

  root.setAttribute('data-theme', effectiveMode); // preserves dark/light selectors for user toggle
  root.setAttribute('data-palette', theme.id);
  root.setAttribute('data-design', design.id);
  root.setAttribute('data-layout', layout.id);
  root.setAttribute('data-mode', effectiveMode);
  root.setAttribute('data-ambient', settings.ambientEffects === false ? 'off' : 'on');
  root.style.colorScheme = effectiveMode;

  const sectionLayouts = normalizeSectionLayouts(settings.sectionLayouts);
  Object.entries(sectionLayouts).forEach(([secKey, secVal]) => {
    if (secVal && secVal !== 'default') {
      root.setAttribute(`data-layout-${secKey}`, secVal);
    } else {
      root.removeAttribute(`data-layout-${secKey}`);
    }
  });

  // Apply base theme variables
  Object.entries(theme.vars).forEach(([key, val]) => {
    root.style.setProperty(key, val);
  });

  // If user toggled Dark/Light opposite of the theme's native mode, adapt surfaces while keeping accents
  if (effectiveMode !== theme.mode) {
    const surfaceMap = effectiveMode === 'light' ? LIGHT_SURFACE_FALLBACK : DARK_SURFACE_FALLBACK;
    Object.entries(surfaceMap).forEach(([key, val]) => {
      root.style.setProperty(key, val);
    });
    if (effectiveMode === 'light') {
      root.style.setProperty('--accent-cyan', theme.vars['--accent-blue']);
      root.style.setProperty('--accent-cyan-rgb', theme.vars['--accent-blue-rgb']);
    }
  }

  // Derived gradient & glow variables
  const accentRgb = hexToRgbTuple(settings.customAccent);
  if (settings.customAccent && accentRgb) {
    root.style.setProperty('--accent-blue', settings.customAccent);
    root.style.setProperty('--accent-blue-rgb', accentRgb);
    root.style.setProperty('--accent-cyan', settings.customAccent);
    root.style.setProperty('--accent-cyan-rgb', accentRgb);
    root.style.setProperty(
      '--gradient-brand',
      `linear-gradient(135deg, ${settings.customAccent} 0%, ${theme.vars['--accent-purple']} 58%, ${settings.customAccent} 100%)`
    );
  } else {
    root.style.setProperty(
      '--gradient-brand',
      `linear-gradient(135deg, ${theme.vars['--accent-blue']} 0%, ${theme.vars['--accent-purple']} 52%, ${theme.vars['--accent-cyan']} 100%)`
    );
  }

  const blueRgb = accentRgb || theme.vars['--accent-blue-rgb'];
  const purpleRgb = theme.vars['--accent-purple-rgb'];
  const cyanRgb = accentRgb || theme.vars['--accent-cyan-rgb'];

  root.style.setProperty(
    '--gradient-subtle',
    `linear-gradient(135deg, rgba(${blueRgb}, 0.16), rgba(${purpleRgb}, 0.16), rgba(${cyanRgb}, 0.14))`
  );
  root.style.setProperty('--border-glow', `rgba(${cyanRgb}, 0.4)`);
  root.style.setProperty('--shadow-glow', `0 12px 34px rgba(${blueRgb}, 0.3)`);

  // Optional dynamic radius override
  if (settings.radiusScale && settings.radiusScale !== 'preset' && RADIUS_OVERRIDES[settings.radiusScale]) {
    const r = RADIUS_OVERRIDES[settings.radiusScale];
    root.style.setProperty('--radius-xl', r.xl);
    root.style.setProperty('--radius-lg', r.lg);
    root.style.setProperty('--radius-md', r.md);
  } else {
    root.style.removeProperty('--radius-xl');
    root.style.removeProperty('--radius-lg');
    root.style.removeProperty('--radius-md');
  }

  // Optional dynamic blur override
  if (settings.blurLevel && settings.blurLevel !== 'preset' && BLUR_OVERRIDES[settings.blurLevel] !== undefined) {
    root.style.setProperty('--glass-blur', BLUR_OVERRIDES[settings.blurLevel]);
  } else {
    root.style.removeProperty('--glass-blur');
  }

  // Optional font scale
  if (settings.fontScale && FONT_SCALE_OVERRIDES[settings.fontScale]) {
    root.style.setProperty('--base-font-size', FONT_SCALE_OVERRIDES[settings.fontScale]);
  } else {
    root.style.removeProperty('--base-font-size');
  }

  // Optional Admin-selected professional font override
  const selectedFont = settings.fontId && settings.fontId !== 'preset' ? getFontById(settings.fontId) : null;
  if (selectedFont) {
    root.style.setProperty('--font-display', selectedFont.display);
    root.style.setProperty('--font-heading', selectedFont.heading);
    root.style.setProperty('--font-body', selectedFont.body);
  } else {
    root.style.removeProperty('--font-display');
    root.style.removeProperty('--font-heading');
    root.style.removeProperty('--font-body');
  }
}
