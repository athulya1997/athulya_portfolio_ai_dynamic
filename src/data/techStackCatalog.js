export const DEFAULT_ABOUT_STACK = ['Core PHP', 'WordPress', 'React', 'Laravel'];

export const DEFAULT_HERO_TECH_CHIPS = ['React', 'Laravel', 'WordPress', 'Django', 'JS'];

export const DEFAULT_ABOUT_FLOAT_ICONS = ['Code', 'PHP', 'Server'];

export const PRESET_ABOUT_ICONS = [
  { label: 'Code', icon: 'fa-solid fa-code', color: 'var(--accent-cyan)' },
  { label: 'PHP', icon: 'fa-brands fa-php', color: 'var(--accent-purple)' },
  { label: 'Server', icon: 'fa-solid fa-server', color: 'var(--accent-blue)' },
  { label: 'Database', icon: 'fa-solid fa-database', color: '#00D4FF' },
  { label: 'Terminal', icon: 'fa-solid fa-terminal', color: '#10B981' },
  { label: 'React', icon: 'fa-brands fa-react', color: '#00D4FF' },
  { label: 'Laravel', icon: 'fa-brands fa-laravel', color: '#FF4D4D' },
  { label: 'WordPress', icon: 'fa-brands fa-wordpress', color: '#4169FF' },
  { label: 'Flutter', icon: 'fa-brands fa-flutter', color: '#38BDF8' },
  { label: 'Angular', icon: 'fa-brands fa-angular', color: '#DD0031' },
  { label: 'Git', icon: 'fa-brands fa-git-alt', color: '#F05032' },
  { label: 'GitHub', icon: 'fa-brands fa-github', color: '#A78BFA' },
  { label: 'Claude', icon: 'fa-solid fa-wand-magic-sparkles', color: '#D97757' },
  { label: 'JS', icon: 'fa-brands fa-js', color: '#F7DF1E' },
  { label: 'Python', icon: 'fa-brands fa-python', color: '#8B5CF6' },
  { label: 'Node.js', icon: 'fa-brands fa-node-js', color: '#22C55E' },
  { label: 'Docker', icon: 'fa-brands fa-docker', color: '#0EA5E9' },
  { label: 'Cloud', icon: 'fa-solid fa-cloud', color: '#38BDF8' },
  { label: 'Laptop', icon: 'fa-solid fa-laptop-code', color: '#4169FF' },
  { label: 'Rocket', icon: 'fa-solid fa-rocket', color: '#F97316' },
];

export const PRESET_LANGUAGES = [
  { label: 'Core PHP', icon: 'fa-brands fa-php', color: '#8892BF' },
  { label: 'WordPress', icon: 'fa-brands fa-wordpress', color: '#4169FF' },
  { label: 'React', icon: 'fa-brands fa-react', color: '#00D4FF' },
  { label: 'Laravel', icon: 'fa-brands fa-laravel', color: '#FF4D4D' },
  { label: 'Django', icon: 'fa-brands fa-python', color: '#8B5CF6' },
  { label: 'JS', icon: 'fa-brands fa-js', color: '#F7DF1E' },
  { label: 'Flutter', icon: 'fa-brands fa-flutter', color: '#38BDF8' },
  { label: 'Angular', icon: 'fa-brands fa-angular', color: '#DD0031' },
  { label: 'Git', icon: 'fa-brands fa-git-alt', color: '#F05032' },
  { label: 'GitHub', icon: 'fa-brands fa-github', color: '#A78BFA' },
  { label: 'Claude', icon: 'fa-solid fa-wand-magic-sparkles', color: '#D97757' },
  { label: 'Node.js', icon: 'fa-brands fa-node-js', color: '#22C55E' },
  { label: 'Python', icon: 'fa-brands fa-python', color: '#3B82F6' },
  { label: 'Vue.js', icon: 'fa-brands fa-vuejs', color: '#10B981' },
  { label: 'MySQL', icon: 'fa-solid fa-database', color: '#00D4FF' },
  { label: 'Shopify', icon: 'fa-brands fa-shopify', color: '#84CC16' },
  { label: 'HTML5', icon: 'fa-brands fa-html5', color: '#F97316' },
  { label: 'CSS3', icon: 'fa-brands fa-css3-alt', color: '#38BDF8' },
  { label: 'Docker', icon: 'fa-brands fa-docker', color: '#0EA5E9' },
  { label: 'Antigravity', icon: 'fa-solid fa-rocket', color: '#8B5CF6' },
];

export function parseTechList(raw, fallbackList) {
  if (Array.isArray(raw)) {
    const clean = raw.map((s) => String(s).trim()).filter(Boolean);
    return clean.length > 0 ? clean : [...fallbackList];
  }
  if (typeof raw === 'string' && raw.trim() !== '') {
    const clean = raw
      .split(/[,·|\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    return clean.length > 0 ? clean : [...fallbackList];
  }
  return [...fallbackList];
}

export function getTechMeta(label) {
  const raw = String(label || '').trim();
  if (/^fa[sbrl]?\s+fa-/i.test(raw) || raw.startsWith('fa-')) {
    const cls = raw.includes(' ') ? raw : `fa-solid ${raw}`;
    return { label: raw, icon: cls, color: 'var(--accent-cyan)' };
  }
  const normalized = raw.toLowerCase();
  const aboutExact = PRESET_ABOUT_ICONS.find((item) => item.label.toLowerCase() === normalized);
  if (aboutExact) return aboutExact;
  const exact = PRESET_LANGUAGES.find((item) => item.label.toLowerCase() === normalized);
  if (exact) return exact;

  if (normalized === 'code') return { label, icon: 'fa-solid fa-code', color: 'var(--accent-cyan)' };
  if (normalized === 'server') return { label, icon: 'fa-solid fa-server', color: 'var(--accent-blue)' };
  if (normalized.includes('terminal')) return { label, icon: 'fa-solid fa-terminal', color: '#10B981' };
  if (normalized.includes('cloud')) return { label, icon: 'fa-solid fa-cloud', color: '#38BDF8' };
  if (normalized.includes('laptop')) return { label, icon: 'fa-solid fa-laptop-code', color: '#4169FF' };
  if (normalized.includes('rocket')) return { label, icon: 'fa-solid fa-rocket', color: '#F97316' };
  if (normalized.includes('php')) return { label, icon: 'fa-brands fa-php', color: '#8892BF' };
  if (normalized.includes('react')) return { label, icon: 'fa-brands fa-react', color: '#00D4FF' };
  if (normalized.includes('wordpress') || normalized === 'wp') {
    return { label, icon: 'fa-brands fa-wordpress', color: '#4169FF' };
  }
  if (normalized.includes('laravel')) return { label, icon: 'fa-brands fa-laravel', color: '#FF4D4D' };
  if (normalized.includes('flutter')) return { label, icon: 'fa-brands fa-flutter', color: '#38BDF8' };
  if (normalized.includes('angular')) return { label, icon: 'fa-brands fa-angular', color: '#DD0031' };
  if (normalized.includes('github')) return { label, icon: 'fa-brands fa-github', color: '#A78BFA' };
  if (normalized.includes('git')) return { label, icon: 'fa-brands fa-git-alt', color: '#F05032' };
  if (normalized.includes('claude') || normalized.includes('ai')) {
    return { label, icon: 'fa-solid fa-wand-magic-sparkles', color: '#D97757' };
  }
  if (normalized.includes('django') || normalized.includes('python')) {
    return { label, icon: 'fa-brands fa-python', color: '#8B5CF6' };
  }
  if (normalized.includes('javascript') || normalized === 'js' || normalized.includes('typescript')) {
    return { label, icon: 'fa-brands fa-js', color: '#F7DF1E' };
  }
  if (normalized.includes('node')) return { label, icon: 'fa-brands fa-node-js', color: '#22C55E' };
  if (normalized.includes('vue')) return { label, icon: 'fa-brands fa-vuejs', color: '#10B981' };
  if (normalized.includes('sql') || normalized.includes('mongo') || normalized.includes('db')) {
    return { label, icon: 'fa-solid fa-database', color: '#00D4FF' };
  }

  return { label, icon: 'fa-solid fa-code', color: 'var(--accent-cyan)' };
}
