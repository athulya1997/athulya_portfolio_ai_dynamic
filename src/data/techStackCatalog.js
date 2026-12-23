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
  if (normalized.includes('html')) return { label, icon: 'fa-brands fa-html5', color: '#F97316' };
  if (normalized.includes('css') && !normalized.includes('tailwind')) {
    return { label, icon: 'fa-brands fa-css3-alt', color: '#38BDF8' };
  }
  if (normalized.includes('tailwind')) return { label, icon: 'fa-solid fa-wind', color: '#38BDF8' };
  if (normalized.includes('bootstrap')) return { label, icon: 'fa-brands fa-bootstrap', color: '#8B5CF6' };
  if (normalized.includes('redux')) return { label, icon: 'fa-solid fa-atom', color: '#A855F7' };
  if (normalized.includes('responsive')) return { label, icon: 'fa-solid fa-mobile-screen-button', color: '#38BDF8' };
  if (normalized.includes('express')) return { label, icon: 'fa-solid fa-route', color: '#94A3B8' };
  if (normalized.includes('rest') || normalized.includes('api')) {
    return { label, icon: 'fa-solid fa-plug', color: '#38BDF8' };
  }
  if (normalized.includes('jwt') || normalized.includes('oauth') || normalized.includes('auth')) {
    return { label, icon: 'fa-solid fa-shield-halved', color: '#10B981' };
  }
  if (normalized.includes('stripe')) return { label, icon: 'fa-brands fa-stripe-s', color: '#635BFF' };
  if (normalized.includes('razorpay')) return { label, icon: 'fa-solid fa-credit-card', color: '#38BDF8' };
  if (normalized.includes('firebase') || normalized.includes('firestore')) {
    return { label, icon: 'fa-solid fa-fire', color: '#F59E0B' };
  }
  if (normalized.includes('aws')) return { label, icon: 'fa-brands fa-aws', color: '#F59E0B' };
  if (normalized.includes('vercel') || normalized.includes('render')) {
    return { label, icon: 'fa-solid fa-triangle-exclamation', color: '#E2E8F0' };
  }
  if (normalized.includes('figma')) return { label, icon: 'fa-brands fa-figma', color: '#F472B6' };
  if (normalized.includes('npm')) return { label, icon: 'fa-brands fa-npm', color: '#EF4444' };
  if (normalized.includes('postman')) return { label, icon: 'fa-solid fa-paper-plane', color: '#F97316' };
  if (normalized.includes('cloudinary')) return { label, icon: 'fa-solid fa-cloud-arrow-up', color: '#38BDF8' };
  if (normalized.includes('mvc') || normalized.includes('architecture') || normalized.includes('repository') || normalized.includes('oop')) {
    return { label, icon: 'fa-solid fa-cubes', color: '#A78BFA' };
  }
  if (normalized.includes('crud')) return { label, icon: 'fa-solid fa-arrows-rotate', color: '#22D3EE' };
  if (normalized.includes('leetcode')) return { label, icon: 'fa-solid fa-code-branch', color: '#F59E0B' };
  if (normalized.includes('sql') || normalized.includes('mongo') || normalized.includes('db')) {
    return { label, icon: 'fa-solid fa-database', color: '#00D4FF' };
  }

  return { label, icon: 'fa-solid fa-code', color: 'var(--accent-cyan)' };
}
