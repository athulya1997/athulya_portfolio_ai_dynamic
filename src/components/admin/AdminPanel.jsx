import React, { useCallback, useEffect, useState } from 'react';
import '../../styles/admin.css';
import {
  CUSTOM_ACCENT_PRESETS,
  DEFAULT_SECTION_LAYOUTS,
  DESIGNS,
  FONTS,
  LAYOUTS,
  SECTION_LAYOUT_CONFIG,
  THEMES,
  getDesignById,
  getFontById,
  getLayoutById,
  getThemeById,
  mapDbAppearanceToSettings,
  normalizeSectionLayouts,
} from '../../data/themesAndDesigns';

import {
  DEFAULT_ABOUT_FLOAT_ICONS,
  DEFAULT_ABOUT_STACK,
  DEFAULT_HERO_TECH_CHIPS,
  PRESET_ABOUT_ICONS,
  PRESET_LANGUAGES,
  getTechMeta,
  parseTechList,
} from '../../data/techStackCatalog';
import { DEFAULT_SECTION_HEADINGS, parseSectionHeadings } from '../../data/sectionHeadings';

const TABS = [
  { id: 'appearance', label: 'Theme & Layout', icon: 'fa-solid fa-palette' },
  { id: 'languages', label: 'Languages & Tech', icon: 'fa-solid fa-microchip' },
  { id: 'profile', label: 'Profile & CV', icon: 'fa-solid fa-id-card' },
  { id: 'headings', label: 'Headings & Text', icon: 'fa-solid fa-heading' },
  { id: 'skills', label: 'Skills', icon: 'fa-solid fa-code' },
  { id: 'technical_arsenal', label: 'Technical Arsenal', icon: 'fa-solid fa-boxes-stacked' },
  { id: 'experiences', label: 'Experience', icon: 'fa-solid fa-briefcase' },
  { id: 'latest_works', label: 'Latest Works', icon: 'fa-solid fa-layer-group' },
  { id: 'mobile_apps', label: 'Mobile Apps', icon: 'fa-solid fa-mobile-screen-button' },
  { id: 'freelance_works', label: 'Freelance', icon: 'fa-solid fa-rocket' },
  { id: 'clients', label: 'Clients', icon: 'fa-solid fa-handshake' },
  { id: 'messages', label: 'Messages', icon: 'fa-solid fa-inbox' },
  { id: 'account', label: 'Password', icon: 'fa-solid fa-key' },
];

const EMPTY_FORMS = {
  skills: { id: '', name: '', percentage: 85, icon_path: '', sort_order: '', is_active: 1 },
  technical_arsenal: {
    id: '',
    title: '',
    icon: 'fa-solid fa-layer-group',
    items: '',
    sort_order: '',
    is_active: 1,
  },
  experiences: {
    id: '',
    kind: 'work',
    period: '',
    title: '',
    organization: '',
    description: '',
    sort_order: '',
    is_active: 1,
  },
  latest_works: {
    id: '',
    title: '',
    category: 'Web Development',
    description: '',
    highlights: '',
    tech_stack: '',
    image_path: '',
    project_url: '',
    source_code_url: '',
    admin_url: '',
    sort_order: '',
    is_active: 1,
  },
  mobile_apps: {
    id: '',
    name: '',
    platform: 'Flutter',
    description: '',
    highlights: '',
    tech_stack: '',
    image_path: '',
    source_code_url: '',
    live_url: '',
    admin_url: '',
    sort_order: '',
    is_active: 1,
  },
  freelance_works: {
    id: '',
    title: '',
    subtitle: '',
    description: '',
    highlights: '',
    tech_stack: '',
    image_path: '',
    layout_type: 'carousel',
    dark_bg_white: 1,
    project_url: '',
    source_code_url: '',
    admin_url: '',
    sort_order: '',
    is_active: 1,
  },
  clients: { id: '', name: '', logo_path: '', website_url: '', sort_order: '', is_active: 1 },
};

const RESOURCE_STATE_KEY = {
  skills: 'skills',
  technical_arsenal: 'technicalArsenal',
  experiences: 'experiences',
  latest_works: 'works',
  mobile_apps: 'mobileApps',
  freelance_works: 'freelanceWorks',
  clients: 'clients',
};

function getAdminRowProps(tab, item) {
  if (tab === 'skills') {
    return {
      img: item.icon_path,
      title: `${item.name} (${item.percentage}%)`,
      meta: `Order: ${item.sort_order}`,
    };
  }
  if (tab === 'technical_arsenal') {
    const count = parseTechList(item.items, []).length;
    return {
      title: item.title,
      meta: `${count} items · Icon: ${item.icon || 'fa-solid fa-layer-group'} · Order: ${item.sort_order}`,
    };
  }
  if (tab === 'experiences') {
    return {
      title: item.title,
      meta: `${item.period} · ${item.organization} · ${item.kind || 'work'} · Order: ${item.sort_order}`,
    };
  }
  if (tab === 'latest_works') {
    return {
      img: item.image_path,
      title: item.title,
      meta: `${item.category} · Order: ${item.sort_order}${
        item.project_url ? ` · ${item.project_url}` : ''
      }${item.source_code_url ? ` · ${item.source_code_url}` : ''}${
        item.admin_url ? ` · Admin: ${item.admin_url}` : ''
      }`,
    };
  }
  if (tab === 'mobile_apps') {
    return {
      img: item.image_path,
      title: item.name,
      meta: `${item.platform || 'Flutter'} · Order: ${item.sort_order}${
        item.source_code_url ? ` · ${item.source_code_url}` : ''
      }${item.admin_url ? ` · Admin: ${item.admin_url}` : ''}`,
    };
  }
  if (tab === 'freelance_works') {
    return {
      img: item.image_path,
      title: item.title,
      meta: `${item.layout_type} · Order: ${item.sort_order}${
        Number(item.dark_bg_white) ? ' · White Bg' : ''
      }${item.project_url ? ` · ${item.project_url}` : ''}`,
    };
  }
  return {
    img: item.logo_path,
    title: item.name,
    meta: `Order: ${item.sort_order}`,
  };
}

async function postJsonOrForm(url, body) {
  const isForm = body instanceof FormData;
  const res = await fetch(url, {
    method: 'POST',
    credentials: 'same-origin',
    headers: isForm ? undefined : { 'Content-Type': 'application/json' },
    body: isForm ? body : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.ok === false) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

export default function AdminPanel({
  activeTheme,
  themeSettings,
  onUpdateThemeSettings,
  onResetThemeSettings,
  onOpenStudio,
  onBackToSite,
  onDataChanged,
}) {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [user, setUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('latest_works');
  const [loadingData, setLoadingData] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ type: '', text: '' });
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [profileForm, setProfileForm] = useState({});
  const [profileFiles, setProfileFiles] = useState({});
  const [dashboard, setDashboard] = useState({
    skills: [],
    technicalArsenal: [],
    experiences: [],
    works: [],
    mobileApps: [],
    freelanceWorks: [],
    clients: [],
    messages: [],
  });

  const [crudForm, setCrudForm] = useState(EMPTY_FORMS.latest_works);
  const [crudFile, setCrudFile] = useState(null);
  const [dragIndex, setDragIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [themeModeFilter, setThemeModeFilter] = useState('all');
  const [sectionResetNotice, setSectionResetNotice] = useState('');
  const [customAboutLang, setCustomAboutLang] = useState('');
  const [customHeroLang, setCustomHeroLang] = useState('');
  const [customAboutIcon, setCustomAboutIcon] = useState('');
  const [newHeroSubRole, setNewHeroSubRole] = useState('');
  const [newArsenalItem, setNewArsenalItem] = useState('');
  const [newProjectTech, setNewProjectTech] = useState('');
  const [pwForm, setPwForm] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });

  const notify = useCallback((type, text) => {
    setToast({ type, text, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast.text || toast.type === 'error') return undefined;
    const timer = window.setTimeout(() => {
      setToast({ type: '', text: '' });
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const isValidHttpUrl = (val) => {
    const trimmed = String(val || '').trim();
    if (!trimmed) return true;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || '').trim());

  const loadDashboard = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetch('/api/admin/dashboard.php', { credentials: 'same-origin' });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.message || 'Unable to load dashboard');
      }
      setUser(data.user);
      setProfileForm(data.profile || {});
      setDashboard({
        skills: data.skills || [],
        technicalArsenal: data.technicalArsenal || [],
        experiences: data.experiences || [],
        works: data.works || [],
        mobileApps: data.mobileApps || [],
        freelanceWorks: data.freelanceWorks || [],
        clients: data.clients || [],
        messages: data.messages || [],
      });
      if (data.appearance && onUpdateThemeSettings) {
        const mapped = mapDbAppearanceToSettings(data.appearance);
        if (mapped) {
          onUpdateThemeSettings(mapped);
        }
      }
    } catch (err) {
      notify('error', err.message || 'Failed to load database records.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth.php', { credentials: 'same-origin' })
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        if (data.authenticated && data.user) {
          setUser(data.user);
          loadDashboard();
        }
      })
      .catch(() => {
        // PHP backend offline
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });
    return () => {
      active = false;
    };
  }, [loadDashboard]);

  const switchTab = (tabId) => {
    setActiveTab(tabId);
    setToast({ type: '', text: '' });
    setCrudFile(null);
    setDragIndex(null);
    setDragOverIndex(null);
    if (EMPTY_FORMS[tabId]) {
      setCrudForm({ ...EMPTY_FORMS[tabId] });
    }
  };

  const handleReorder = async (fromIndex, toIndex) => {
    const stateKey = RESOURCE_STATE_KEY[activeTab];
    if (!stateKey || fromIndex === null || toIndex === null || fromIndex === toIndex) {
      return;
    }

    const currentList = dashboard[stateKey] || [];
    if (
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= currentList.length ||
      toIndex >= currentList.length
    ) {
      return;
    }

    const nextList = [...currentList];
    const [moved] = nextList.splice(fromIndex, 1);
    nextList.splice(toIndex, 0, moved);

    const updatedWithOrder = nextList.map((item, idx) => ({
      ...item,
      sort_order: idx + 1,
    }));

    setDashboard((prev) => ({ ...prev, [stateKey]: updatedWithOrder }));

    try {
      const res = await postJsonOrForm('/api/admin/crud.php', {
        resource: activeTab,
        action: 'reorder',
        ordered_ids: updatedWithOrder.map((item) => item.id),
      });
      if (onDataChanged) onDataChanged();
      notify('success', res.message || 'Display order updated.');
    } catch (err) {
      await loadDashboard();
      notify('error', err.message || 'Failed to save display order.');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginForm.username.trim()) {
      setLoginError('Validation error: Please enter your admin username.');
      return;
    }
    if (!loginForm.password) {
      setLoginError('Validation error: Please enter your password.');
      return;
    }
    setLoggingIn(true);
    setLoginError('');
    try {
      const data = await postJsonOrForm('/api/admin/auth.php', {
        action: 'login',
        username: loginForm.username.trim(),
        password: loginForm.password,
      });
      setUser(data.user);
      setLoginForm((prev) => ({ ...prev, password: '' }));
      notify('success', 'Signed in successfully.');
      await loadDashboard();
    } catch (err) {
      setLoginError(
        err.message || 'Could not sign in. Ensure Apache/PHP and MySQL (athulya_portfolio) are running.'
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await postJsonOrForm('/api/admin/auth.php', { action: 'logout' });
    } catch {
      // ignore
    }
    setUser(null);
    notify('info', 'Signed out successfully.');
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();

    if (activeTab === 'languages') {
      if (aboutStackList.length === 0) {
        notify('error', 'Validation error: Select at least one About stack language.');
        return;
      }
      if (heroChipsList.length === 0) {
        notify('error', 'Validation error: Select at least one Hero floating chip.');
        return;
      }
      if (aboutIconsList.length === 0) {
        notify('error', 'Validation error: Select at least one About portrait floating icon.');
        return;
      }
    } else if (activeTab === 'headings') {
      if (!String(profileForm.hero_title || '').trim()) {
        notify('error', 'Validation error: Hero Main Heading cannot be empty.');
        return;
      }
      if (!String(profileForm.about_title || '').trim()) {
        notify('error', 'Validation error: About Section Heading cannot be empty.');
        return;
      }
      if (!String(profileForm.contact_heading || '').trim()) {
        notify('error', 'Validation error: Contact Heading cannot be empty.');
        return;
      }
      const requiredKeys = [
        ['skillsTitle', 'Skills Heading'],
        ['arsenalTitle', 'Technical Arsenal Heading'],
        ['experienceTitle', 'Experience Heading'],
        ['worksTitle', 'Latest Works Heading'],
        ['mobileAppsTitle', 'Mobile Apps Heading'],
        ['freelanceTitle', 'Freelance Work Heading'],
        ['clientsTitle', 'Clients Heading'],
      ];
      for (const [key, label] of requiredKeys) {
        if (!String(sectionHeadingsObj[key] || '').trim()) {
          notify('error', `Validation error: ${label} cannot be empty.`);
          return;
        }
      }
    } else {
      if (!String(profileForm.site_title || '').trim()) {
        notify('error', 'Validation error: Site Title is required.');
        return;
      }
      if (!String(profileForm.hero_title || '').trim() || !String(profileForm.hero_name || '').trim()) {
        notify('error', 'Validation error: Hero Heading and Hero Name are required.');
        return;
      }
      if (!isValidEmail(profileForm.email)) {
        notify('error', 'Validation error: Please enter a valid email address.');
        return;
      }
      if (!String(profileForm.phone || '').trim()) {
        notify('error', 'Validation error: Phone number is required.');
        return;
      }
      if (
        !isValidHttpUrl(profileForm.whatsapp_url) ||
        !isValidHttpUrl(profileForm.linkedin_url) ||
        !isValidHttpUrl(profileForm.github_url)
      ) {
        notify('error', 'Validation error: Social URLs must start with http:// or https://.');
        return;
      }
    }

    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(profileForm).forEach(([k, v]) => {
        if (v !== null && v !== undefined && k !== 'updated_at' && k !== 'id') {
          fd.append(k, String(v));
        }
      });
      Object.entries(profileFiles).forEach(([field, file]) => {
        if (file) fd.append(field, file);
      });
      const res = await postJsonOrForm('/api/admin/profile.php', fd);
      setProfileFiles({});
      await loadDashboard();
      if (onDataChanged) onDataChanged();
      notify(
        'success',
        activeTab === 'languages'
          ? 'Languages & tech stack saved successfully.'
          : res.message || 'Profile updated successfully.'
      );
    } catch (err) {
      notify('error', err.message || 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const validateCrudForm = () => {
    if (activeTab === 'skills') {
      if (!String(crudForm.name || '').trim()) {
        return 'Validation error: Skill Name is required.';
      }
      const pct = Number(crudForm.percentage);
      if (crudForm.percentage === '' || Number.isNaN(pct) || pct < 0 || pct > 100) {
        return 'Validation error: Skill Percentage must be between 0 and 100.';
      }
      if (!String(crudForm.icon_path || '').trim() && !crudFile) {
        return 'Validation error: Please provide an Icon Path or upload a skill icon.';
      }
    } else if (activeTab === 'technical_arsenal') {
      if (!String(crudForm.title || '').trim()) {
        return 'Validation error: Category Box Title is required (e.g. Frontend, Backend).';
      }
      const combinedItems = [
        ...parseTechList(crudForm.items, []),
        ...parseTechList(newArsenalItem, []),
      ];
      if (combinedItems.length === 0) {
        return 'Validation error: Please add at least one technology or concept item using the + button.';
      }
    } else if (activeTab === 'experiences') {
      if (!String(crudForm.period || '').trim()) {
        return 'Validation error: Period is required (e.g. 2026 - PRESENT).';
      }
      if (!String(crudForm.title || '').trim()) {
        return 'Validation error: Role / Degree Title is required.';
      }
      if (!String(crudForm.organization || '').trim()) {
        return 'Validation error: Company / University is required.';
      }
    } else if (activeTab === 'latest_works') {
      if (!String(crudForm.title || '').trim()) {
        return 'Validation error: Project Title is required.';
      }
      if (!String(crudForm.image_path || '').trim() && !crudFile) {
        return 'Validation error: Please provide an Image Path or upload a screenshot.';
      }
      if (!isValidHttpUrl(crudForm.project_url)) {
        return 'Validation error: Live Preview URL must start with http:// or https://.';
      }
      if (!isValidHttpUrl(crudForm.source_code_url)) {
        return 'Validation error: Source Code URL must start with http:// or https://.';
      }
      if (!isValidHttpUrl(crudForm.admin_url)) {
        return 'Validation error: Admin Portal URL must start with http:// or https://.';
      }
      if (!isValidHttpUrl(crudForm.admin_url)) {
        return 'Validation error: Admin Portal URL must start with http:// or https://.';
      }
    } else if (activeTab === 'mobile_apps') {
      if (!String(crudForm.name || '').trim()) {
        return 'Validation error: Mobile App Name is required.';
      }
      if (!String(crudForm.image_path || '').trim() && !crudFile) {
        return 'Validation error: Please provide an App Image Path or upload an image.';
      }
      if (!isValidHttpUrl(crudForm.source_code_url)) {
        return 'Validation error: Source Code Link must start with http:// or https://.';
      }
      if (!isValidHttpUrl(crudForm.live_url)) {
        return 'Validation error: Live / Demo URL must start with http:// or https://.';
      }
      if (!isValidHttpUrl(crudForm.admin_url)) {
        return 'Validation error: Admin Portal URL must start with http:// or https://.';
      }
    } else if (activeTab === 'freelance_works') {
      if (!String(crudForm.title || '').trim()) {
        return 'Validation error: Title is required.';
      }
      if (!String(crudForm.image_path || '').trim() && !crudFile) {
        return 'Validation error: Please provide an Image Path or upload an image.';
      }
      if (!isValidHttpUrl(crudForm.project_url)) {
        return 'Validation error: Live Preview URL must start with http:// or https://.';
      }
      if (!isValidHttpUrl(crudForm.source_code_url)) {
        return 'Validation error: Source Code URL must start with http:// or https://.';
      }
      if (!isValidHttpUrl(crudForm.admin_url)) {
        return 'Validation error: Admin Portal URL must start with http:// or https://.';
      }
    } else if (activeTab === 'clients') {
      if (!String(crudForm.name || '').trim()) {
        return 'Validation error: Client Name is required.';
      }
      if (!String(crudForm.logo_path || '').trim() && !crudFile) {
        return 'Validation error: Please provide a Logo Path or upload a logo image.';
      }
      if (!isValidHttpUrl(crudForm.website_url)) {
        return 'Validation error: Website URL must start with http:// or https://.';
      }
    }
    return '';
  };

  const handleSaveCrud = async (e) => {
    e.preventDefault();
    const validationErr = validateCrudForm();
    if (validationErr) {
      notify('error', validationErr);
      return;
    }

    const isUpdate = Boolean(crudForm.id);
    const itemLabel = crudForm.title || crudForm.name || 'Item';

    setSaving(true);
    try {
      const formToSave = { ...crudForm };
      if (activeTab === 'technical_arsenal' && String(newArsenalItem || '').trim()) {
        const currentItems = parseTechList(formToSave.items, []);
        const pendingItems = parseTechList(newArsenalItem, []);
        pendingItems.forEach((p) => {
          if (!currentItems.some((c) => c.toLowerCase() === p.toLowerCase())) {
            currentItems.push(p);
          }
        });
        formToSave.items = currentItems.join(', ');
      }
      if (
        ['latest_works', 'mobile_apps', 'freelance_works'].includes(activeTab) &&
        String(newProjectTech || '').trim()
      ) {
        const currentTech = parseTechList(formToSave.tech_stack, []);
        parseTechList(newProjectTech, []).forEach((p) => {
          if (!currentTech.some((c) => c.toLowerCase() === p.toLowerCase())) {
            currentTech.push(p);
          }
        });
        formToSave.tech_stack = currentTech.join(', ');
      }
      const fd = new FormData();
      fd.append('resource', activeTab);
      fd.append('action', 'save');
      Object.entries(formToSave).forEach(([k, v]) => {
        if (v !== null && v !== undefined) {
          fd.append(k, String(v));
        }
      });
      if (crudFile) {
        fd.append('image_file', crudFile);
      }
      const res = await postJsonOrForm('/api/admin/crud.php', fd);
      setCrudForm({ ...EMPTY_FORMS[activeTab] });
      setNewArsenalItem('');
      setNewProjectTech('');
      setCrudFile(null);
      await loadDashboard();
      if (onDataChanged) onDataChanged();
      notify(
        'success',
        res.message || `${isUpdate ? 'Updated' : 'Added'} "${itemLabel}" successfully.`
      );
    } catch (err) {
      notify('error', err.message || 'Failed to save item.');
    } finally {
      setSaving(false);
    }
  };

  const requestDeleteConfirm = (resource, id, label) => {
    setPendingDelete({
      resource,
      id,
      label: label || 'this item',
    });
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      const res = await postJsonOrForm('/api/admin/crud.php', {
        resource: pendingDelete.resource,
        action: 'delete',
        id: pendingDelete.id,
      });
      const deletedLabel = pendingDelete.label;
      if (crudForm.id && Number(crudForm.id) === Number(pendingDelete.id)) {
        setCrudForm({ ...EMPTY_FORMS[activeTab] });
        setCrudFile(null);
      }
      setPendingDelete(null);
      await loadDashboard();
      if (onDataChanged) onDataChanged();
      notify('success', res.message || `Deleted "${deletedLabel}" successfully.`);
    } catch (err) {
      notify('error', err.message || 'Failed to delete item.');
    } finally {
      setDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    const label = pendingDelete?.label;
    setPendingDelete(null);
    notify('info', label ? `Delete cancelled for "${label}".` : 'Delete cancelled.');
  };

  const handleCrudAction = async (resource, action, id, extra = {}) => {
    if (action === 'delete') {
      requestDeleteConfirm(resource, id, extra.label);
      return;
    }
    try {
      const res = await postJsonOrForm('/api/admin/crud.php', {
        resource,
        action,
        id,
        ...extra,
      });
      await loadDashboard();
      if (onDataChanged) onDataChanged();
      notify('success', res.message);
    } catch (err) {
      notify('error', err.message);
    }
  };

  const handleEditItem = (item) => {
    setCrudFile(null);
    setNewArsenalItem('');
    setNewProjectTech('');
    if (activeTab === 'skills') {
      setCrudForm({
        id: item.id,
        name: item.name || '',
        percentage: item.percentage ?? 80,
        icon_path: item.icon_path || '',
        sort_order: item.sort_order ?? 0,
        is_active: Number(item.is_active ?? 1),
      });
    } else if (activeTab === 'technical_arsenal') {
      setCrudForm({
        id: item.id,
        title: item.title || '',
        icon: item.icon || 'fa-solid fa-layer-group',
        items: item.items || '',
        sort_order: item.sort_order ?? 0,
        is_active: Number(item.is_active ?? 1),
      });
    } else if (activeTab === 'experiences') {
      setCrudForm({
        id: item.id,
        kind: item.kind || 'work',
        period: item.period || '',
        title: item.title || '',
        organization: item.organization || '',
        description: item.description || '',
        sort_order: item.sort_order ?? 0,
        is_active: Number(item.is_active ?? 1),
      });
    } else if (activeTab === 'latest_works') {
      setCrudForm({
        id: item.id,
        title: item.title || '',
        category: item.category || 'Web Development',
        description: item.description || '',
        highlights: item.highlights || '',
        tech_stack: item.tech_stack || '',
        image_path: item.image_path || '',
        project_url: item.project_url || '',
        source_code_url: item.source_code_url || '',
        admin_url: item.admin_url || '',
        sort_order: item.sort_order ?? 0,
        is_active: Number(item.is_active ?? 1),
      });
    } else if (activeTab === 'mobile_apps') {
      setCrudForm({
        id: item.id,
        name: item.name || '',
        platform: item.platform || 'Flutter',
        description: item.description || '',
        highlights: item.highlights || '',
        tech_stack: item.tech_stack || '',
        image_path: item.image_path || '',
        source_code_url: item.source_code_url || '',
        live_url: item.live_url || '',
        admin_url: item.admin_url || '',
        sort_order: item.sort_order ?? 0,
        is_active: Number(item.is_active ?? 1),
      });
    } else if (activeTab === 'freelance_works') {
      setCrudForm({
        id: item.id,
        title: item.title || '',
        subtitle: item.subtitle || '',
        description: item.description || '',
        highlights: item.highlights || '',
        tech_stack: item.tech_stack || '',
        image_path: item.image_path || '',
        layout_type: item.layout_type || 'carousel',
        dark_bg_white: Number(item.dark_bg_white ?? 0),
        project_url: item.project_url || '',
        source_code_url: item.source_code_url || '',
        admin_url: item.admin_url || '',
        sort_order: item.sort_order ?? 0,
        is_active: Number(item.is_active ?? 1),
      });
    } else if (activeTab === 'clients') {
      setCrudForm({
        id: item.id,
        name: item.name || '',
        logo_path: item.logo_path || '',
        website_url: item.website_url || '',
        sort_order: item.sort_order ?? 0,
        is_active: Number(item.is_active ?? 1),
      });
    }
    const label = item.title || item.name || 'Item';
    notify('info', `Editing "${label}". Update fields and click Update Item.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (!pwForm.current_password) {
      notify('error', 'Validation error: Current Password is required.');
      return;
    }
    if (pwForm.new_password.length < 6) {
      notify('error', 'Validation error: New Password must be at least 6 characters.');
      return;
    }
    if (pwForm.new_password !== pwForm.confirm_password) {
      notify('error', 'Validation error: New password and confirmation do not match.');
      return;
    }
    if (pwForm.new_password === pwForm.current_password) {
      notify('error', 'Validation error: New password must be different from current password.');
      return;
    }
    setSaving(true);
    try {
      const res = await postJsonOrForm('/api/admin/auth.php', {
        action: 'change_password',
        current_password: pwForm.current_password,
        new_password: pwForm.new_password,
      });
      setPwForm({ current_password: '', new_password: '', confirm_password: '' });
      notify('success', res.message || 'Password updated successfully.');
    } catch (err) {
      notify('error', err.message || 'Failed to update password.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAppearance = async (e) => {
    if (e) e.preventDefault();
    if (!themeSettings) return;
    if (
      themeSettings.customAccent &&
      !/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(themeSettings.customAccent.trim())
    ) {
      notify('error', 'Validation error: Custom accent color must be a valid hex code (e.g. #4169FF).');
      return;
    }
    setSaving(true);
    try {
      const res = await postJsonOrForm('/api/admin/appearance.php', {
        theme_id: themeSettings.themeId,
        design_id: themeSettings.designId,
        layout_id: themeSettings.layoutId || 'asymmetric-modern',
        font_id: themeSettings.fontId || 'preset',
        section_layouts: normalizeSectionLayouts(themeSettings.sectionLayouts),
        custom_accent: themeSettings.customAccent || '',
        radius_scale: themeSettings.radiusScale || 'preset',
        blur_level: themeSettings.blurLevel || 'preset',
        ambient_effects: themeSettings.ambientEffects === false ? 0 : 1,
        font_scale: themeSettings.fontScale || 'standard',
        allow_visitor_switch: 0,
      });
      if (res.appearance && onUpdateThemeSettings) {
        const mapped = mapDbAppearanceToSettings(res.appearance);
        if (mapped) onUpdateThemeSettings(mapped);
      }
      if (onDataChanged) onDataChanged();
      notify('success', res.message || 'Site theme & design published.');
    } catch (err) {
      notify('error', err.message || 'Failed to publish theme & design.');
    } finally {
      setSaving(false);
    }
  };

  const handleRandomizeAdminAppearance = () => {
    if (!onUpdateThemeSettings || !themeSettings) return;
    const randomTheme = THEMES[Math.floor(Math.random() * THEMES.length)];
    const randomDesign = DESIGNS[Math.floor(Math.random() * DESIGNS.length)];
    const randomLayout = LAYOUTS[Math.floor(Math.random() * LAYOUTS.length)];
    onUpdateThemeSettings({
      ...themeSettings,
      themeId: randomTheme.id,
      designId: randomDesign.id,
      layoutId: randomLayout.id,
      customAccent: '',
    });
  };

  const handleResetAdminAppearance = () => {
    if (onResetThemeSettings) {
      onResetThemeSettings();
    }
    notify('success', 'Reset successful! Default theme, design, layout & font restored.');
  };

  const handleResetSectionLayouts = () => {
    if (!onUpdateThemeSettings || !themeSettings) return;
    onUpdateThemeSettings({
      ...themeSettings,
      sectionLayouts: { ...DEFAULT_SECTION_LAYOUTS },
    });
    setSectionResetNotice('Reset successful!');
    notify('success', `All ${SECTION_LAYOUT_CONFIG.length} section layouts reset to Auto successfully.`);
    window.setTimeout(() => setSectionResetNotice(''), 3500);
  };

  const aboutStackList = parseTechList(profileForm.about_stack_tags, DEFAULT_ABOUT_STACK);
  const heroChipsList = parseTechList(profileForm.hero_tech_chips, DEFAULT_HERO_TECH_CHIPS);
  const aboutIconsList = parseTechList(
    profileForm.about_float_icons,
    DEFAULT_ABOUT_FLOAT_ICONS
  );

  const toggleProfileTechItem = (field, fallbackList, label) => {
    const current = parseTechList(profileForm[field], fallbackList);
    const exists = current.some((item) => item.toLowerCase() === label.toLowerCase());
    const next = exists
      ? current.filter((item) => item.toLowerCase() !== label.toLowerCase())
      : [...current, label];
    setProfileForm({ ...profileForm, [field]: next.join(', ') });
  };

  const addCustomProfileTechItem = (field, fallbackList, inputVal, clearInput) => {
    const clean = String(inputVal || '').trim();
    if (!clean) {
      notify('error', 'Validation error: Please enter a name before clicking Add.');
      return;
    }
    const current = parseTechList(profileForm[field], fallbackList);
    if (current.some((item) => item.toLowerCase() === clean.toLowerCase())) {
      notify('error', `Validation error: "${clean}" is already selected.`);
      return;
    }
    setProfileForm({ ...profileForm, [field]: [...current, clean].join(', ') });
    clearInput('');
    notify('success', `Added "${clean}". Click Save Languages to publish.`);
  };

  const resetLanguagesToDefault = () => {
    setProfileForm({
      ...profileForm,
      about_stack_tags: DEFAULT_ABOUT_STACK.join(', '),
      hero_tech_chips: DEFAULT_HERO_TECH_CHIPS.join(', '),
      about_float_icons: DEFAULT_ABOUT_FLOAT_ICONS.join(', '),
    });
    notify('success', 'Reset successful! Default languages & icons restored (click Save to publish).');
  };

  const heroSubRolesList = String(
    profileForm.hero_subtitle_roles !== undefined && profileForm.hero_subtitle_roles !== null
      ? profileForm.hero_subtitle_roles
      : 'Full Stack Developer | Mobile App Devs'
  )
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

  const toggleHeroSubRole = (roleLabel) => {
    const exists = heroSubRolesList.some(
      (item) => item.toLowerCase() === roleLabel.toLowerCase()
    );
    const next = exists
      ? heroSubRolesList.filter((item) => item.toLowerCase() !== roleLabel.toLowerCase())
      : [...heroSubRolesList, roleLabel];
    setProfileForm({ ...profileForm, hero_subtitle_roles: next.join(' | ') });
  };

  const addHeroSubRole = () => {
    const clean = String(newHeroSubRole || '').trim();
    if (!clean) {
      notify('error', 'Validation error: Please enter a role title before clicking Add Role.');
      return;
    }
    if (heroSubRolesList.some((item) => item.toLowerCase() === clean.toLowerCase())) {
      notify('error', `Validation error: "${clean}" is already added.`);
      return;
    }
    setProfileForm({
      ...profileForm,
      hero_subtitle_roles: [...heroSubRolesList, clean].join(' | '),
    });
    setNewHeroSubRole('');
    notify('success', `Added "${clean}". Click Save Profile to publish.`);
  };

  const arsenalItemsList = parseTechList(crudForm.items, []);
  const projectTechList = parseTechList(crudForm.tech_stack, []);

  const addChipToFormField = (fieldKey, rawInput, clearInput) => {
    const incoming = parseTechList(rawInput, []);
    if (incoming.length === 0) {
      notify('error', 'Validation error: Please enter an item before clicking +.');
      return;
    }
    const currentList = parseTechList(crudForm[fieldKey], []);
    const next = [...currentList];
    const added = [];
    incoming.forEach((entry) => {
      if (!next.some((existing) => existing.toLowerCase() === entry.toLowerCase())) {
        next.push(entry);
        added.push(entry);
      }
    });
    if (added.length === 0) {
      notify('error', `Validation error: "${incoming[0]}" is already added.`);
      return;
    }
    setCrudForm({ ...crudForm, [fieldKey]: next.join(', ') });
    clearInput('');
    notify('success', `Added ${added.join(', ')} (${next.length} total). Click Save to persist.`);
  };

  const removeChipFromFormField = (fieldKey, itemToRemove) => {
    const next = parseTechList(crudForm[fieldKey], []).filter(
      (item) => item.toLowerCase() !== String(itemToRemove || '').toLowerCase()
    );
    setCrudForm({ ...crudForm, [fieldKey]: next.join(', ') });
  };

  const handleAddArsenalItem = () =>
    addChipToFormField('items', newArsenalItem, setNewArsenalItem);

  const handleRemoveArsenalItem = (itemToRemove) =>
    removeChipFromFormField('items', itemToRemove);

  const handleAddProjectTech = () =>
    addChipToFormField('tech_stack', newProjectTech, setNewProjectTech);

  const handleRemoveProjectTech = (itemToRemove) =>
    removeChipFromFormField('tech_stack', itemToRemove);

  const sectionHeadingsObj = parseSectionHeadings(profileForm.section_headings);

  const updateSectionHeading = (key, val) => {
    const next = { ...sectionHeadingsObj, [key]: val };
    setProfileForm({
      ...profileForm,
      section_headings: JSON.stringify(next),
    });
  };

  const resetHeadingsToDefault = () => {
    setProfileForm({
      ...profileForm,
      hero_title: 'Web Developer',
      hero_subtitle_roles: 'Full Stack Developer | Mobile App Devs',
      about_tagline: 'About Us',
      about_title: 'About Us',
      contact_tagline: "LET'S TALK!",
      contact_heading: 'Connect Me',
      section_headings: JSON.stringify(DEFAULT_SECTION_HEADINGS),
    });
    notify('success', 'Default headings restored. Click Save All Headings to publish.');
  };

  if (checkingAuth) {
    return (
      <div className="admin-shell">
        <div className="admin-login-card glass-panel">
          <p className="admin-muted">Checking session...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="admin-shell">
        <div className="admin-login-card glass-panel">
          <div className="admin-login-head">
            <span className="hero-code-tag">
              <code>DB: athulya_portfolio</code>
            </span>
            <h1 className="admin-title">Portfolio Admin</h1>
            <p className="admin-muted">
              Sign in with your <code>admin_users</code> credentials to manage portfolio data dynamically.
            </p>
          </div>

          <form onSubmit={handleLogin} className="admin-form" noValidate>
            <label className="admin-field">
              <span>Username</span>
              <input
                type="text"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                placeholder="Enter admin username"
                required
                autoComplete="username"
              />
            </label>

            <label className="admin-field">
              <span>Password</span>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                required
                autoComplete="current-password"
              />
            </label>

            {loginError && <div className="admin-alert error">{loginError}</div>}

            <div className="admin-login-actions">
              <button type="submit" className="btn-primary-glow" disabled={loggingIn}>
                <i className="fa-solid fa-right-to-bracket" aria-hidden="true" />
                <span>{loggingIn ? 'Signing in...' : 'Sign In'}</span>
              </button>
              <button type="button" onClick={onBackToSite} className="btn-glass-ghost">
                <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                <span>Back to Portfolio</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const unreadCount = dashboard.messages.filter((m) => !Number(m.is_read)).length;

  return (
    <div className="admin-shell">
      <header className="admin-topbar glass-panel">
        <div className="admin-brand">
          <span className="admin-brand-badge">
            <i className="fa-solid fa-database" aria-hidden="true" />
            <span>athulya_portfolio</span>
          </span>
          <div>
            <h1 className="admin-topbar-title">Admin Dashboard</h1>
            <p className="admin-topbar-sub">Signed in as {user.full_name || user.username}</p>
          </div>
        </div>

        <div className="admin-topbar-actions">
          <button type="button" className="btn-glass-ghost btn-sm" onClick={onOpenStudio}>
            <i className="fa-solid fa-palette" aria-hidden="true" />
            <span>{activeTheme?.name || 'Themes & Designs'}</span>
          </button>
          <button type="button" className="btn-gradient-border btn-sm" onClick={onBackToSite}>
            <i className="fa-solid fa-globe" aria-hidden="true" />
            <span>View Live Site</span>
          </button>
          <button type="button" className="btn-glass-ghost btn-sm" onClick={handleLogout}>
            <i className="fa-solid fa-right-from-bracket" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div className="admin-layout">
        <aside className="admin-sidebar glass-panel">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => switchTab(tab.id)}
              className={`admin-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            >
              <i className={tab.icon} aria-hidden="true" />
              <span>{tab.label}</span>
              {tab.id === 'messages' && unreadCount > 0 && (
                <span className="admin-pill-count">{unreadCount}</span>
              )}
            </button>
          ))}
        </aside>

        <main className="admin-main">
          {toast.text && <div className={`admin-alert ${toast.type}`}>{toast.text}</div>}
          {loadingData && <div className="admin-muted">Refreshing records from MySQL...</div>}

          {activeTab === 'appearance' && themeSettings && (
            <form onSubmit={handleSaveAppearance} className="admin-card glass-panel admin-form" noValidate>
              <div className="admin-card-head">
                <div>
                  <h2>Site Theme, Design &amp; Layout (Admin Only)</h2>
                  <p className="admin-muted">
                    Active:{' '}
                    <strong>{getThemeById(themeSettings.themeId).name}</strong> &times;{' '}
                    <strong>{getDesignById(themeSettings.designId).name}</strong> &times;{' '}
                    <strong>{getLayoutById(themeSettings.layoutId).name}</strong> &times;{' '}
                    <strong>{getFontById(themeSettings.fontId)?.name || 'Design Default Font'}</strong> — Visitors only see
                    Light/Dark mode toggle on the live site.
                  </p>
                </div>
                <div className="admin-appearance-head-actions">
                  <button
                    type="button"
                    className="btn-glass-ghost btn-sm"
                    onClick={handleRandomizeAdminAppearance}
                  >
                    <i className="fa-solid fa-shuffle" aria-hidden="true" />
                    <span>Shuffle</span>
                  </button>
                  <button
                    type="button"
                    className="btn-glass-ghost btn-sm"
                    onClick={handleResetAdminAppearance}
                  >
                    <i className="fa-solid fa-rotate-left" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                  <button type="submit" className="btn-primary-glow btn-sm" disabled={saving}>
                    <i className="fa-solid fa-floppy-disk" aria-hidden="true" />
                    <span>{saving ? 'Publishing...' : 'Publish to Live Site'}</span>
                  </button>
                </div>
              </div>

              <div className="admin-appearance-section">
                <div className="studio-filter-row">
                  <h3 className="admin-subhead">1. Select Color Theme (10)</h3>
                  <div className="studio-filter-pills">
                    {[
                      { id: 'all', label: 'All (10)' },
                      { id: 'dark', label: 'Dark (6)' },
                      { id: 'light', label: 'Light (4)' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        className={`studio-filter-pill ${themeModeFilter === f.id ? 'active' : ''}`}
                        onClick={() => setThemeModeFilter(f.id)}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="admin-appearance-theme-grid">
                  {(themeModeFilter === 'all'
                    ? THEMES
                    : THEMES.filter((t) => t.mode === themeModeFilter)
                  ).map((t) => {
                    const isActive = themeSettings.themeId === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        className={`studio-theme-card ${isActive ? 'active' : ''}`}
                        onClick={() =>
                          onUpdateThemeSettings({
                            ...themeSettings,
                            themeId: t.id,
                            customAccent: '',
                          })
                        }
                      >
                        <div
                          className="theme-card-preview"
                          style={{
                            background: `linear-gradient(135deg, ${t.swatches[3]} 0%, ${t.vars['--bg-secondary']} 100%)`,
                          }}
                        >
                          <span className="theme-swatch-dots">
                            <span style={{ background: t.swatches[0] }} />
                            <span style={{ background: t.swatches[1] }} />
                            <span style={{ background: t.swatches[2] }} />
                          </span>
                          <span className={`theme-mode-tag ${t.mode}`}>{t.mode}</span>
                        </div>
                        <div className="theme-card-name">
                          <span>{t.name}</span>
                          {isActive && (
                            <i
                              className="fa-solid fa-circle-check studio-check-badge"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <span className="theme-card-sub">{t.subtitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="admin-appearance-section">
                <h3 className="admin-subhead">2. Select Theme Structure Design (10)</h3>
                <div className="admin-appearance-design-grid">
                  {DESIGNS.map((d) => {
                    const isActive = themeSettings.designId === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        className={`studio-design-card ${isActive ? 'active' : ''}`}
                        onClick={() =>
                          onUpdateThemeSettings({ ...themeSettings, designId: d.id })
                        }
                      >
                        <div
                          className="design-mini-wireframe"
                          style={{
                            borderRadius: d.previewStyle.radius,
                            border: d.previewStyle.border,
                            boxShadow: d.previewStyle.shadow,
                          }}
                        >
                          <div className="wireframe-bar" />
                          <div className="wireframe-lines">
                            <span />
                            <span />
                          </div>
                        </div>
                        <div className="design-card-head">
                          <span className="design-card-name">{d.name}</span>
                          <span className="design-card-badge">
                            {isActive ? 'Active' : d.badge}
                          </span>
                        </div>
                        <p className="design-card-desc">{d.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="admin-appearance-section">
                <h3 className="admin-subhead">3. Select Layout Changing Option (10)</h3>
                <div className="admin-appearance-design-grid">
                  {LAYOUTS.map((l) => {
                    const isActive = themeSettings.layoutId === l.id;
                    return (
                      <button
                        key={l.id}
                        type="button"
                        className={`studio-design-card ${isActive ? 'active' : ''}`}
                        onClick={() =>
                          onUpdateThemeSettings({ ...themeSettings, layoutId: l.id })
                        }
                      >
                        <div className={`layout-mini-diagram layout-diag-${l.id}`} aria-hidden="true">
                          <span className="diag-block diag-a" />
                          <span className="diag-block diag-b" />
                          <span className="diag-block diag-c" />
                        </div>
                        <div className="design-card-head">
                          <span className="design-card-name">{l.name}</span>
                          <span className="design-card-badge">
                            {isActive ? 'Active' : l.badge}
                          </span>
                        </div>
                        <p className="design-card-desc">{l.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="admin-appearance-section">
                <div className="studio-filter-row">
                  <h3 className="admin-subhead">4. Select Standard Professional Font (10)</h3>
                  <button
                    type="button"
                    className={`studio-filter-pill ${themeSettings.fontId === 'preset' ? 'active' : ''}`}
                    onClick={() =>
                      onUpdateThemeSettings({ ...themeSettings, fontId: 'preset' })
                    }
                  >
                    Auto (Design Default)
                  </button>
                </div>

                <div className="admin-appearance-font-grid">
                  {FONTS.map((f) => {
                    const isActive = themeSettings.fontId === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        className={`studio-design-card admin-font-card ${isActive ? 'active' : ''}`}
                        onClick={() =>
                          onUpdateThemeSettings({ ...themeSettings, fontId: f.id })
                        }
                      >
                        <div
                          className="font-preview-sample"
                          style={{ fontFamily: f.display }}
                        >
                          Aa Bb 123
                        </div>
                        <div className="design-card-head">
                          <span className="design-card-name" style={{ fontFamily: f.heading }}>
                            {f.name}
                          </span>
                          <span className="design-card-badge">
                            {isActive ? 'Active' : f.category}
                          </span>
                        </div>
                        <p className="design-card-desc" style={{ fontFamily: f.body }}>
                          {f.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="admin-appearance-section">
                <div className="studio-filter-row">
                  <h3 className="admin-subhead">
                    5. Per-Section Layout Changing Options (All {SECTION_LAYOUT_CONFIG.length} Sections)
                  </h3>
                  <div className="admin-reset-inline-group">
                    {sectionResetNotice && (
                      <span className="admin-inline-success" role="status">
                        <i className="fa-solid fa-circle-check" aria-hidden="true" />
                        <span>{sectionResetNotice}</span>
                      </span>
                    )}
                    <button
                      type="button"
                      className="studio-filter-pill"
                      onClick={handleResetSectionLayouts}
                    >
                      Reset All Sections to Auto
                    </button>
                  </div>
                </div>

                <div className="admin-section-layouts-grid">
                  {SECTION_LAYOUT_CONFIG.map((sec) => {
                    const currentVal =
                      (themeSettings.sectionLayouts && themeSettings.sectionLayouts[sec.key]) ||
                      'default';
                    return (
                      <div key={sec.key} className="admin-section-layout-card">
                        <div className="admin-section-layout-head">
                          <span className="admin-section-layout-title">
                            <i className={sec.icon} aria-hidden="true" />
                            <span>{sec.label}</span>
                          </span>
                          <span className="studio-control-val">{currentVal}</span>
                        </div>
                        <div className="admin-section-layout-pills">
                          {sec.options.map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              className={`studio-seg-btn ${currentVal === opt.id ? 'active' : ''}`}
                              onClick={() =>
                                onUpdateThemeSettings({
                                  ...themeSettings,
                                  sectionLayouts: {
                                    ...normalizeSectionLayouts(themeSettings.sectionLayouts),
                                    [sec.key]: opt.id,
                                  },
                                })
                              }
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="admin-appearance-section">
                <h3 className="admin-subhead">6. Dynamic Fine-Tune Settings</h3>
                <div className="admin-appearance-controls-grid">
                  <div className="studio-control-group">
                    <div className="studio-control-label">
                      <span>Custom Accent Override</span>
                      <span className="studio-control-val">
                        {themeSettings.customAccent || 'Theme Default'}
                      </span>
                    </div>
                    <div className="studio-accent-row">
                      {CUSTOM_ACCENT_PRESETS.map((preset) => {
                        const isSelected = themeSettings.customAccent === preset.value;
                        if (!preset.value) {
                          return (
                            <button
                              key="default"
                              type="button"
                              className={`accent-dot-btn accent-dot-reset ${isSelected ? 'active' : ''}`}
                              onClick={() =>
                                onUpdateThemeSettings({ ...themeSettings, customAccent: '' })
                              }
                              title="Theme default accent"
                              aria-label="Theme default accent"
                            >
                              <i className="fa-solid fa-rotate-left" aria-hidden="true" />
                            </button>
                          );
                        }
                        return (
                          <button
                            key={preset.value}
                            type="button"
                            className={`accent-dot-btn ${isSelected ? 'active' : ''}`}
                            style={{ background: preset.value }}
                            onClick={() =>
                              onUpdateThemeSettings({
                                ...themeSettings,
                                customAccent: preset.value,
                              })
                            }
                            title={preset.label}
                            aria-label={`Accent ${preset.label}`}
                          >
                            {isSelected && <i className="fa-solid fa-check" aria-hidden="true" />}
                          </button>
                        );
                      })}
                      <input
                        type="color"
                        className="accent-color-picker"
                        value={
                          themeSettings.customAccent ||
                          getThemeById(themeSettings.themeId).swatches[0]
                        }
                        onChange={(e) =>
                          onUpdateThemeSettings({
                            ...themeSettings,
                            customAccent: e.target.value,
                          })
                        }
                        aria-label="Custom accent color picker"
                      />
                    </div>
                  </div>

                  <div className="studio-control-group">
                    <div className="studio-control-label">
                      <span>Corner Radius</span>
                      <span className="studio-control-val">{themeSettings.radiusScale}</span>
                    </div>
                    <div className="studio-segmented">
                      {['preset', 'sharp', 'balanced', 'rounded', 'pill'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`studio-seg-btn ${themeSettings.radiusScale === opt ? 'active' : ''}`}
                          onClick={() =>
                            onUpdateThemeSettings({ ...themeSettings, radiusScale: opt })
                          }
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="studio-control-group">
                    <div className="studio-control-label">
                      <span>Glass Surface Blur</span>
                      <span className="studio-control-val">{themeSettings.blurLevel}</span>
                    </div>
                    <div className="studio-segmented">
                      {['preset', 'none', 'subtle', 'rich'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`studio-seg-btn ${themeSettings.blurLevel === opt ? 'active' : ''}`}
                          onClick={() =>
                            onUpdateThemeSettings({ ...themeSettings, blurLevel: opt })
                          }
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="studio-control-group">
                    <div className="studio-control-label">
                      <span>Typography Scale</span>
                      <span className="studio-control-val">{themeSettings.fontScale}</span>
                    </div>
                    <div className="studio-segmented">
                      {['compact', 'standard', 'editorial'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`studio-seg-btn ${themeSettings.fontScale === opt ? 'active' : ''}`}
                          onClick={() =>
                            onUpdateThemeSettings({ ...themeSettings, fontScale: opt })
                          }
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="studio-control-group">
                    <div className="studio-toggle-row">
                      <div>
                        <div className="studio-control-label">Ambient Orbs &amp; Grid</div>
                        <div className="studio-section-hint">
                          Animated background lighting &amp; grid canvas
                        </div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={themeSettings.ambientEffects !== false}
                        className={`studio-switch ${themeSettings.ambientEffects !== false ? 'on' : ''}`}
                        onClick={() =>
                          onUpdateThemeSettings({
                            ...themeSettings,
                            ambientEffects: themeSettings.ambientEffects === false,
                          })
                        }
                        aria-label="Toggle ambient background effects"
                      >
                        <span className="studio-switch-thumb" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          )}

          {activeTab === 'languages' && (
            <form onSubmit={handleSaveProfile} className="admin-card glass-panel admin-form" noValidate>
              <div className="admin-card-head">
                <div>
                  <h2>Languages &amp; Tech Stack Selector</h2>
                  <p className="admin-muted">
                    Select preset languages (Flutter, Angular, Git, GitHub, Claude, etc.) or add
                    new ones dynamically for the About stack badge and Hero floating chips.
                  </p>
                </div>
                <div className="admin-appearance-head-actions">
                  <button
                    type="button"
                    className="btn-glass-ghost btn-sm"
                    onClick={resetLanguagesToDefault}
                  >
                    <i className="fa-solid fa-rotate-left" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                  <button type="submit" className="btn-primary-glow btn-sm" disabled={saving}>
                    <i className="fa-solid fa-floppy-disk" aria-hidden="true" />
                    <span>{saving ? 'Saving...' : 'Save Languages'}</span>
                  </button>
                </div>
              </div>

              {/* About Stack Chip Selector */}
              <div className="admin-appearance-section">
                <h3 className="admin-subhead">
                  1. About Section Stack Bar (e.g. Core PHP &middot; WordPress &middot; React &middot; Laravel)
                </h3>
                <div className="admin-lang-preview-pill">
                  <span className="pulse-dot" aria-hidden="true" />
                  <span>{aboutStackList.join(' · ')}</span>
                </div>

                <div className="admin-lang-preset-grid">
                  {PRESET_LANGUAGES.map((lang) => {
                    const isSelected = aboutStackList.some(
                      (item) => item.toLowerCase() === lang.label.toLowerCase()
                    );
                    return (
                      <button
                        key={`about-${lang.label}`}
                        type="button"
                        className={`admin-lang-chip-btn ${isSelected ? 'active' : ''}`}
                        onClick={() =>
                          toggleProfileTechItem(
                            'about_stack_tags',
                            DEFAULT_ABOUT_STACK,
                            lang.label
                          )
                        }
                      >
                        <i className={lang.icon} style={{ color: lang.color }} aria-hidden="true" />
                        <span>{lang.label}</span>
                        <i
                          className={`fa-solid ${isSelected ? 'fa-check' : 'fa-plus'} admin-lang-state-icon`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="admin-lang-add-row">
                  <input
                    type="text"
                    className="quick-input"
                    value={customAboutLang}
                    onChange={(e) => setCustomAboutLang(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomProfileTechItem(
                          'about_stack_tags',
                          DEFAULT_ABOUT_STACK,
                          customAboutLang,
                          setCustomAboutLang
                        );
                      }
                    }}
                    placeholder="Add custom language (e.g. Next.js, TypeScript, Tailwind)..."
                    aria-label="Add custom About stack language"
                  />
                  <button
                    type="button"
                    className="btn-glass-ghost btn-sm"
                    onClick={() =>
                      addCustomProfileTechItem(
                        'about_stack_tags',
                        DEFAULT_ABOUT_STACK,
                        customAboutLang,
                        setCustomAboutLang
                      )
                    }
                  >
                    <i className="fa-solid fa-plus" aria-hidden="true" />
                    <span>Add Language</span>
                  </button>
                </div>

                <div className="admin-lang-selected-list">
                  {aboutStackList.map((label) => {
                    const meta = getTechMeta(label);
                    return (
                      <span key={`sel-about-${label}`} className="admin-lang-selected-pill">
                        <i className={meta.icon} style={{ color: meta.color }} aria-hidden="true" />
                        <span>{label}</span>
                        <button
                          type="button"
                          onClick={() =>
                            toggleProfileTechItem('about_stack_tags', DEFAULT_ABOUT_STACK, label)
                          }
                          aria-label={`Remove ${label}`}
                        >
                          <i className="fa-solid fa-xmark" aria-hidden="true" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Hero Floating Chips Selector */}
              <div className="admin-appearance-section">
                <h3 className="admin-subhead">
                  2. Hero Floating Tech Chips (Around Profile Avatar)
                </h3>
                <div className="admin-lang-preset-grid">
                  {PRESET_LANGUAGES.map((lang) => {
                    const isSelected = heroChipsList.some(
                      (item) => item.toLowerCase() === lang.label.toLowerCase()
                    );
                    return (
                      <button
                        key={`hero-${lang.label}`}
                        type="button"
                        className={`admin-lang-chip-btn ${isSelected ? 'active' : ''}`}
                        onClick={() =>
                          toggleProfileTechItem(
                            'hero_tech_chips',
                            DEFAULT_HERO_TECH_CHIPS,
                            lang.label
                          )
                        }
                      >
                        <i className={lang.icon} style={{ color: lang.color }} aria-hidden="true" />
                        <span>{lang.label}</span>
                        <i
                          className={`fa-solid ${isSelected ? 'fa-check' : 'fa-plus'} admin-lang-state-icon`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="admin-lang-add-row">
                  <input
                    type="text"
                    className="quick-input"
                    value={customHeroLang}
                    onChange={(e) => setCustomHeroLang(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomProfileTechItem(
                          'hero_tech_chips',
                          DEFAULT_HERO_TECH_CHIPS,
                          customHeroLang,
                          setCustomHeroLang
                        );
                      }
                    }}
                    placeholder="Add custom Hero chip (e.g. Flutter, Angular, GitHub, Claude)..."
                    aria-label="Add custom Hero floating chip"
                  />
                  <button
                    type="button"
                    className="btn-glass-ghost btn-sm"
                    onClick={() =>
                      addCustomProfileTechItem(
                        'hero_tech_chips',
                        DEFAULT_HERO_TECH_CHIPS,
                        customHeroLang,
                        setCustomHeroLang
                      )
                    }
                  >
                    <i className="fa-solid fa-plus" aria-hidden="true" />
                    <span>Add Chip</span>
                  </button>
                </div>

                <div className="admin-lang-selected-list">
                  {heroChipsList.map((label) => {
                    const meta = getTechMeta(label);
                    return (
                      <span key={`sel-hero-${label}`} className="admin-lang-selected-pill">
                        <i className={meta.icon} style={{ color: meta.color }} aria-hidden="true" />
                        <span>{label}</span>
                        <button
                          type="button"
                          onClick={() =>
                            toggleProfileTechItem('hero_tech_chips', DEFAULT_HERO_TECH_CHIPS, label)
                          }
                          aria-label={`Remove ${label}`}
                        >
                          <i className="fa-solid fa-xmark" aria-hidden="true" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* About Portrait Floating Icons Selector */}
              <div className="admin-appearance-section">
                <h3 className="admin-subhead">
                  3. About Portrait Floating Icons (&lt;/&gt;, PHP, Server, Flutter, GitHub...)
                </h3>
                <div className="admin-lang-preset-grid">
                  {PRESET_ABOUT_ICONS.map((item) => {
                    const isSelected = aboutIconsList.some(
                      (val) => val.toLowerCase() === item.label.toLowerCase()
                    );
                    return (
                      <button
                        key={`icon-${item.label}`}
                        type="button"
                        className={`admin-lang-chip-btn ${isSelected ? 'active' : ''}`}
                        onClick={() =>
                          toggleProfileTechItem(
                            'about_float_icons',
                            DEFAULT_ABOUT_FLOAT_ICONS,
                            item.label
                          )
                        }
                      >
                        <i className={item.icon} style={{ color: item.color }} aria-hidden="true" />
                        <span>{item.label}</span>
                        <i
                          className={`fa-solid ${isSelected ? 'fa-check' : 'fa-plus'} admin-lang-state-icon`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="admin-lang-add-row">
                  <input
                    type="text"
                    className="quick-input"
                    value={customAboutIcon}
                    onChange={(e) => setCustomAboutIcon(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomProfileTechItem(
                          'about_float_icons',
                          DEFAULT_ABOUT_FLOAT_ICONS,
                          customAboutIcon,
                          setCustomAboutIcon
                        );
                      }
                    }}
                    placeholder="Add icon by name or FontAwesome class (e.g. Flutter, fa-solid fa-bolt)..."
                    aria-label="Add custom About floating icon"
                  />
                  <button
                    type="button"
                    className="btn-glass-ghost btn-sm"
                    onClick={() =>
                      addCustomProfileTechItem(
                        'about_float_icons',
                        DEFAULT_ABOUT_FLOAT_ICONS,
                        customAboutIcon,
                        setCustomAboutIcon
                      )
                    }
                  >
                    <i className="fa-solid fa-plus" aria-hidden="true" />
                    <span>Add Icon</span>
                  </button>
                </div>

                <div className="admin-lang-selected-list">
                  {aboutIconsList.map((label) => {
                    const meta = getTechMeta(label);
                    return (
                      <span key={`sel-icon-${label}`} className="admin-lang-selected-pill">
                        <i className={meta.icon} style={{ color: meta.color }} aria-hidden="true" />
                        <span>{label}</span>
                        <button
                          type="button"
                          onClick={() =>
                            toggleProfileTechItem(
                              'about_float_icons',
                              DEFAULT_ABOUT_FLOAT_ICONS,
                              label
                            )
                          }
                          aria-label={`Remove ${label}`}
                        >
                          <i className="fa-solid fa-xmark" aria-hidden="true" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              </div>
            </form>
          )}

          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="admin-card glass-panel admin-form" noValidate>
              <div className="admin-card-head">
                <h2>Site Profile, Hero, About &amp; CV</h2>
                <button type="submit" className="btn-primary-glow btn-sm" disabled={saving}>
                  <i className="fa-solid fa-floppy-disk" aria-hidden="true" />
                  <span>{saving ? 'Saving...' : 'Save Profile'}</span>
                </button>
              </div>

              <div className="admin-form-grid">
                <label className="admin-field">
                  <span>Site Title</span>
                  <input
                    value={profileForm.site_title || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, site_title: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>Hero Heading</span>
                  <input
                    value={profileForm.hero_title || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, hero_title: e.target.value })}
                  />
                </label>
                <div className="admin-field admin-span-2">
                  <span>Hero Sub-Roles (small text below Hero Heading, separated by |)</span>
                  <div className="admin-lang-preview-pill">
                    <span>{heroSubRolesList.length ? heroSubRolesList.join(' | ') : '(none)'}</span>
                  </div>
                  <div className="admin-lang-preset-grid">
                    {[
                      'Full Stack Developer',
                      'Mobile App Devs',
                      'WordPress Developer',
                      'Laravel Specialist',
                      'UI/UX Designer',
                    ].map((presetRole) => {
                      const isSelected = heroSubRolesList.some(
                        (item) => item.toLowerCase() === presetRole.toLowerCase()
                      );
                      return (
                        <button
                          key={presetRole}
                          type="button"
                          className={`admin-lang-chip-btn ${isSelected ? 'active' : ''}`}
                          onClick={() => toggleHeroSubRole(presetRole)}
                        >
                          <span>{presetRole}</span>
                          <i
                            className={`fa-solid ${isSelected ? 'fa-check' : 'fa-plus'} admin-lang-state-icon`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                  <div className="admin-lang-add-row">
                    <input
                      type="text"
                      value={newHeroSubRole}
                      onChange={(e) => setNewHeroSubRole(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addHeroSubRole();
                        }
                      }}
                      placeholder="Add custom role (e.g. Cloud Architect, React Developer)..."
                      aria-label="Add custom Hero sub-role"
                    />
                    <button type="button" className="btn-glass-ghost btn-sm" onClick={addHeroSubRole}>
                      <i className="fa-solid fa-plus" aria-hidden="true" />
                      <span>Add Role</span>
                    </button>
                  </div>
                  {heroSubRolesList.length > 0 && (
                    <div className="admin-lang-selected-list">
                      {heroSubRolesList.map((role) => (
                        <span key={`subrole-${role}`} className="admin-lang-selected-pill">
                          <span>{role}</span>
                          <button
                            type="button"
                            onClick={() => toggleHeroSubRole(role)}
                            aria-label={`Remove ${role}`}
                          >
                            <i className="fa-solid fa-xmark" aria-hidden="true" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <label className="admin-field">
                  <span>Hero Name</span>
                  <input
                    value={profileForm.hero_name || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, hero_name: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>Location</span>
                  <input
                    value={profileForm.location || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                  />
                </label>
                <label className="admin-field admin-span-2">
                  <span>Hero Bio</span>
                  <textarea
                    rows={2}
                    value={profileForm.hero_bio || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, hero_bio: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>About Kicker</span>
                  <input
                    value={profileForm.about_tagline || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, about_tagline: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>About Heading</span>
                  <input
                    value={profileForm.about_title || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, about_title: e.target.value })}
                  />
                </label>
                <label className="admin-field admin-span-2">
                  <span>About Description (separate paragraphs with a blank line)</span>
                  <textarea
                    rows={5}
                    value={profileForm.about_description || ''}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, about_description: e.target.value })
                    }
                  />
                </label>
                <label className="admin-field admin-span-2">
                  <span>Service Tags (comma-separated)</span>
                  <input
                    value={profileForm.service_tags || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, service_tags: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>Years Experience</span>
                  <input
                    value={profileForm.years_experience || ''}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, years_experience: e.target.value })
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>Projects Done Value</span>
                  <input
                    value={profileForm.projects_done_value || ''}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, projects_done_value: e.target.value })
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>Clients Count Value</span>
                  <input
                    value={profileForm.clients_count_value || ''}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, clients_count_value: e.target.value })
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>Email</span>
                  <input
                    type="email"
                    value={profileForm.email || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>Phone</span>
                  <input
                    value={profileForm.phone || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>WhatsApp URL</span>
                  <input
                    value={profileForm.whatsapp_url || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, whatsapp_url: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>LinkedIn URL</span>
                  <input
                    value={profileForm.linkedin_url || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, linkedin_url: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>GitHub URL</span>
                  <input
                    value={profileForm.github_url || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, github_url: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>Footer Copyright</span>
                  <input
                    value={profileForm.footer_copyright || ''}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, footer_copyright: e.target.value })
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>CV PDF Path (current: {profileForm.cv_file || 'none'})</span>
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={(e) =>
                      setProfileFiles({ ...profileFiles, cv_file_upload: e.target.files?.[0] || null })
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>Replace Hero Avatar</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setProfileFiles({ ...profileFiles, hero_image_file: e.target.files?.[0] || null })
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>Replace About Portrait</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setProfileFiles({
                        ...profileFiles,
                        about_image_file: e.target.files?.[0] || null,
                      })
                    }
                  />
                </label>
              </div>
            </form>
          )}

          {activeTab === 'headings' && (
            <form onSubmit={handleSaveProfile} className="admin-card glass-panel admin-form" noValidate>
              <div className="admin-card-head">
                <h2>All Section Headings &amp; Subheadings</h2>
                <div className="admin-appearance-actions">
                  <button
                    type="button"
                    className="btn-glass-ghost btn-sm"
                    onClick={resetHeadingsToDefault}
                  >
                    <i className="fa-solid fa-rotate-left" aria-hidden="true" />
                    <span>Reset Defaults</span>
                  </button>
                  <button type="submit" className="btn-primary-glow btn-sm" disabled={saving}>
                    <i className="fa-solid fa-floppy-disk" aria-hidden="true" />
                    <span>{saving ? 'Saving...' : 'Save All Headings'}</span>
                  </button>
                </div>
              </div>

              <div className="admin-form-grid">
                <label className="admin-field">
                  <span>Hero Main Heading *</span>
                  <input
                    required
                    value={profileForm.hero_title || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, hero_title: e.target.value })}
                    placeholder="Web Developer"
                  />
                </label>
                <label className="admin-field">
                  <span>Hero Subtitle Roles (| separated)</span>
                  <input
                    value={profileForm.hero_subtitle_roles || ''}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, hero_subtitle_roles: e.target.value })
                    }
                    placeholder="Full Stack Developer | Mobile App Devs"
                  />
                </label>

                <label className="admin-field">
                  <span>Intro Availability Badge</span>
                  <input
                    value={sectionHeadingsObj.introBadge}
                    onChange={(e) => updateSectionHeading('introBadge', e.target.value)}
                    placeholder="*HIRE ME!"
                  />
                </label>
                <label className="admin-field">
                  <span>Intro Services Subheading</span>
                  <input
                    value={sectionHeadingsObj.introServicesKicker}
                    onChange={(e) => updateSectionHeading('introServicesKicker', e.target.value)}
                    placeholder="CORE SERVICES"
                  />
                </label>
                <label className="admin-field">
                  <span>Intro Contact Subheading</span>
                  <input
                    value={sectionHeadingsObj.introContactKicker}
                    onChange={(e) => updateSectionHeading('introContactKicker', e.target.value)}
                    placeholder="DIRECT CONTACT"
                  />
                </label>
                <label className="admin-field">
                  <span>Intro Featured Card Label</span>
                  <input
                    value={sectionHeadingsObj.introFeaturedLabel}
                    onChange={(e) => updateSectionHeading('introFeaturedLabel', e.target.value)}
                    placeholder="Featured Build"
                  />
                </label>

                <label className="admin-field">
                  <span>About Subheading / Kicker</span>
                  <input
                    value={profileForm.about_tagline || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, about_tagline: e.target.value })}
                    placeholder="About Us"
                  />
                </label>
                <label className="admin-field">
                  <span>About Main Heading *</span>
                  <input
                    required
                    value={profileForm.about_title || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, about_title: e.target.value })}
                    placeholder="About Us"
                  />
                </label>

                <label className="admin-field">
                  <span>Skills Subheading / Kicker</span>
                  <input
                    value={sectionHeadingsObj.skillsKicker}
                    onChange={(e) => updateSectionHeading('skillsKicker', e.target.value)}
                    placeholder="TECH ARSENAL"
                  />
                </label>
                <label className="admin-field">
                  <span>Skills Main Heading *</span>
                  <input
                    required
                    value={sectionHeadingsObj.skillsTitle}
                    onChange={(e) => updateSectionHeading('skillsTitle', e.target.value)}
                    placeholder="Skills"
                  />
                </label>

                <label className="admin-field">
                  <span>Technical Arsenal Subheading / Kicker</span>
                  <input
                    value={sectionHeadingsObj.arsenalKicker}
                    onChange={(e) => updateSectionHeading('arsenalKicker', e.target.value)}
                    placeholder="TOOLS & TECHNOLOGIES"
                  />
                </label>
                <label className="admin-field">
                  <span>Technical Arsenal Main Heading *</span>
                  <input
                    required
                    value={sectionHeadingsObj.arsenalTitle}
                    onChange={(e) => updateSectionHeading('arsenalTitle', e.target.value)}
                    placeholder="Technical Arsenal"
                  />
                </label>
                <label className="admin-field admin-span-2">
                  <span>Technical Arsenal Subtitle Description</span>
                  <textarea
                    rows={2}
                    value={sectionHeadingsObj.arsenalSubtitle}
                    onChange={(e) => updateSectionHeading('arsenalSubtitle', e.target.value)}
                    placeholder="The tools and technologies I use to bring ideas to life."
                  />
                </label>

                <label className="admin-field">
                  <span>Experience Subheading / Kicker</span>
                  <input
                    value={sectionHeadingsObj.experienceKicker}
                    onChange={(e) => updateSectionHeading('experienceKicker', e.target.value)}
                    placeholder="CAREER & ACADEMICS"
                  />
                </label>
                <label className="admin-field">
                  <span>Experience Main Heading *</span>
                  <input
                    required
                    value={sectionHeadingsObj.experienceTitle}
                    onChange={(e) => updateSectionHeading('experienceTitle', e.target.value)}
                    placeholder="Experience"
                  />
                </label>

                <label className="admin-field">
                  <span>Latest Works Subheading / Kicker</span>
                  <input
                    value={sectionHeadingsObj.worksKicker}
                    onChange={(e) => updateSectionHeading('worksKicker', e.target.value)}
                    placeholder="SELECTED PORTFOLIO"
                  />
                </label>
                <label className="admin-field">
                  <span>Latest Works Main Heading *</span>
                  <input
                    required
                    value={sectionHeadingsObj.worksTitle}
                    onChange={(e) => updateSectionHeading('worksTitle', e.target.value)}
                    placeholder="Latest Works"
                  />
                </label>

                <label className="admin-field">
                  <span>Mobile Apps Subheading / Kicker</span>
                  <input
                    value={sectionHeadingsObj.mobileAppsKicker}
                    onChange={(e) => updateSectionHeading('mobileAppsKicker', e.target.value)}
                    placeholder="Mobile App"
                  />
                </label>
                <label className="admin-field">
                  <span>Mobile Apps Main Heading *</span>
                  <input
                    required
                    value={sectionHeadingsObj.mobileAppsTitle}
                    onChange={(e) => updateSectionHeading('mobileAppsTitle', e.target.value)}
                    placeholder="Mobile App Development"
                  />
                </label>

                <label className="admin-field">
                  <span>Freelance Subheading / Kicker</span>
                  <input
                    value={sectionHeadingsObj.freelanceKicker}
                    onChange={(e) => updateSectionHeading('freelanceKicker', e.target.value)}
                    placeholder="AGENCY COLLABORATIONS"
                  />
                </label>
                <label className="admin-field">
                  <span>Freelance Main Heading *</span>
                  <input
                    required
                    value={sectionHeadingsObj.freelanceTitle}
                    onChange={(e) => updateSectionHeading('freelanceTitle', e.target.value)}
                    placeholder="Freelance Work"
                  />
                </label>

                <label className="admin-field">
                  <span>Clients Subheading / Kicker</span>
                  <input
                    value={sectionHeadingsObj.clientsKicker}
                    onChange={(e) => updateSectionHeading('clientsKicker', e.target.value)}
                    placeholder="Clients We've Worked With"
                  />
                </label>
                <label className="admin-field">
                  <span>Clients Main Heading *</span>
                  <input
                    required
                    value={sectionHeadingsObj.clientsTitle}
                    onChange={(e) => updateSectionHeading('clientsTitle', e.target.value)}
                    placeholder="Clients"
                  />
                </label>

                <label className="admin-field">
                  <span>Contact Subheading / Tagline</span>
                  <input
                    value={profileForm.contact_tagline || ''}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, contact_tagline: e.target.value })
                    }
                    placeholder="LET'S TALK!"
                  />
                </label>
                <label className="admin-field">
                  <span>Contact Main Heading *</span>
                  <input
                    required
                    value={profileForm.contact_heading || ''}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, contact_heading: e.target.value })
                    }
                    placeholder="Connect Me"
                  />
                </label>
                <label className="admin-field admin-span-2">
                  <span>Contact Lead Subtitle</span>
                  <textarea
                    rows={2}
                    value={sectionHeadingsObj.contactSubtitle}
                    onChange={(e) => updateSectionHeading('contactSubtitle', e.target.value)}
                    placeholder="Let's Connect — Ready to build high-performance websites..."
                  />
                </label>
              </div>
            </form>
          )}

          {EMPTY_FORMS[activeTab] && (
            <>
              <form onSubmit={handleSaveCrud} className="admin-card glass-panel admin-form" noValidate>
                <div className="admin-card-head">
                  <h2>
                    {crudForm.id ? 'Edit Item' : 'Add New'}{' '}
                    {TABS.find((t) => t.id === activeTab)?.label}
                  </h2>
                  {crudForm.id && (
                    <button
                      type="button"
                      className="btn-glass-ghost btn-sm"
                      onClick={() => {
                        setCrudForm({ ...EMPTY_FORMS[activeTab] });
                        setCrudFile(null);
                        notify('info', 'Edit cancelled.');
                      }}
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div className="admin-form-grid">
                  {activeTab === 'skills' && (
                    <>
                      <label className="admin-field">
                        <span>Skill Name *</span>
                        <input
                          required
                          value={crudForm.name}
                          onChange={(e) => setCrudForm({ ...crudForm, name: e.target.value })}
                          placeholder="e.g. Next.js"
                        />
                      </label>
                      <label className="admin-field">
                        <span>Percentage (0–100) *</span>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          required
                          value={crudForm.percentage}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, percentage: e.target.value })
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>Icon Path</span>
                        <input
                          value={crudForm.icon_path}
                          onChange={(e) => setCrudForm({ ...crudForm, icon_path: e.target.value })}
                          placeholder="/assets/images/skills/..."
                        />
                      </label>
                      <label className="admin-field">
                        <span>Upload Icon</span>
                        <input
                          type="file"
                          accept="image/*,.svg"
                          onChange={(e) => setCrudFile(e.target.files?.[0] || null)}
                        />
                      </label>
                    </>
                  )}

                  {activeTab === 'technical_arsenal' && (
                    <>
                      <label className="admin-field">
                        <span>Box Title *</span>
                        <input
                          required
                          value={crudForm.title}
                          onChange={(e) => setCrudForm({ ...crudForm, title: e.target.value })}
                          placeholder="e.g. Frontend, Backend, Databases..."
                        />
                      </label>
                      <label className="admin-field">
                        <span>Category Icon Preset</span>
                        <select
                          value={crudForm.icon}
                          onChange={(e) => setCrudForm({ ...crudForm, icon: e.target.value })}
                        >
                          <option value="fa-solid fa-layer-group">Frontend (Layers)</option>
                          <option value="fa-solid fa-server">Backend (Server)</option>
                          <option value="fa-solid fa-database">Databases (Database)</option>
                          <option value="fa-solid fa-cloud">Cloud &amp; Deployment (Cloud)</option>
                          <option value="fa-solid fa-wrench">Tools &amp; Platforms (Wrench)</option>
                          <option value="fa-solid fa-microchip">Architecture &amp; Concepts (Chip)</option>
                          <option value="fa-solid fa-code">Code</option>
                          <option value="fa-solid fa-mobile-screen-button">Mobile Dev</option>
                          <option value="fa-solid fa-shield-halved">Security</option>
                        </select>
                      </label>
                      <div className="admin-field admin-span-2">
                        <span>Technologies / Concepts *</span>
                        <div className="admin-lang-add-row">
                          <input
                            type="text"
                            value={newArsenalItem}
                            onChange={(e) => setNewArsenalItem(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddArsenalItem();
                              }
                            }}
                            placeholder="Type technology or concept (e.g. React.js, Node.js, AWS)..."
                            aria-label="Add technology or concept"
                          />
                          <button
                            type="button"
                            className="btn-glass-ghost btn-sm"
                            onClick={handleAddArsenalItem}
                          >
                            <i className="fa-solid fa-plus" aria-hidden="true" />
                            <span>Add</span>
                          </button>
                        </div>

                        {arsenalItemsList.length > 0 ? (
                          <div className="admin-lang-selected-list">
                            {arsenalItemsList.map((techItem) => {
                              const meta = getTechMeta(techItem);
                              return (
                                <span
                                  key={`arsenal-chip-${techItem}`}
                                  className="admin-lang-selected-pill"
                                >
                                  <i
                                    className={meta.icon}
                                    style={{ color: meta.color }}
                                    aria-hidden="true"
                                  />
                                  <span>{techItem}</span>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveArsenalItem(techItem)}
                                    aria-label={`Remove ${techItem}`}
                                  >
                                    <i className="fa-solid fa-xmark" aria-hidden="true" />
                                  </button>
                                </span>
                              );
                            })}
                          </div>
                        ) : (
                          <span className="admin-muted">
                            No items added yet. Type a technology above and click + Add.
                          </span>
                        )}
                      </div>
                    </>
                  )}

                  {activeTab === 'experiences' && (
                    <>
                      <label className="admin-field">
                        <span>Type</span>
                        <select
                          value={crudForm.kind}
                          onChange={(e) => setCrudForm({ ...crudForm, kind: e.target.value })}
                        >
                          <option value="work">Experience (Work)</option>
                          <option value="education">Education</option>
                        </select>
                      </label>
                      <label className="admin-field">
                        <span>Period *</span>
                        <input
                          required
                          value={crudForm.period}
                          onChange={(e) => setCrudForm({ ...crudForm, period: e.target.value })}
                          placeholder="e.g. 2026 - PRESENT"
                        />
                      </label>
                      <label className="admin-field">
                        <span>Role / Degree Title *</span>
                        <input
                          required
                          value={crudForm.title}
                          onChange={(e) => setCrudForm({ ...crudForm, title: e.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Company / University *</span>
                        <input
                          required
                          value={crudForm.organization}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, organization: e.target.value })
                          }
                        />
                      </label>
                      <label className="admin-field admin-span-2">
                        <span>Description</span>
                        <textarea
                          rows={2}
                          value={crudForm.description}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, description: e.target.value })
                          }
                        />
                      </label>
                    </>
                  )}

                  {activeTab === 'latest_works' && (
                    <>
                      <label className="admin-field">
                        <span>Project Title *</span>
                        <input
                          required
                          value={crudForm.title}
                          onChange={(e) => setCrudForm({ ...crudForm, title: e.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Category</span>
                        <input
                          value={crudForm.category}
                          onChange={(e) => setCrudForm({ ...crudForm, category: e.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Image Path (or upload below)</span>
                        <input
                          value={crudForm.image_path}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, image_path: e.target.value })
                          }
                          placeholder="/assets/images/works/..."
                        />
                      </label>
                      <label className="admin-field">
                        <span>Upload Screenshot</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setCrudFile(e.target.files?.[0] || null)}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Live Preview URL (opens in new tab)</span>
                        <input
                          type="url"
                          placeholder="https://example.com/"
                          value={crudForm.project_url}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, project_url: e.target.value })
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>Source Code URL (opens in new tab)</span>
                        <input
                          type="url"
                          placeholder="https://github.com/..."
                          value={crudForm.source_code_url}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, source_code_url: e.target.value })
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>Admin Portal URL (if project has admin side)</span>
                        <input
                          type="url"
                          placeholder="https://example.com/admin"
                          value={crudForm.admin_url}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, admin_url: e.target.value })
                          }
                        />
                      </label>
                    </>
                  )}

                  {activeTab === 'mobile_apps' && (
                    <>
                      <label className="admin-field">
                        <span>App Name *</span>
                        <input
                          required
                          placeholder="e.g. ShopEase Flutter App"
                          value={crudForm.name}
                          onChange={(e) => setCrudForm({ ...crudForm, name: e.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Platform / Stack</span>
                        <input
                          placeholder="e.g. Flutter · Android & iOS"
                          value={crudForm.platform}
                          onChange={(e) => setCrudForm({ ...crudForm, platform: e.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>App Image Path (or upload below)</span>
                        <input
                          value={crudForm.image_path}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, image_path: e.target.value })
                          }
                          placeholder="/assets/images/..."
                        />
                      </label>
                      <label className="admin-field">
                        <span>Upload App Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setCrudFile(e.target.files?.[0] || null)}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Source Code Link (GitHub / Repo)</span>
                        <input
                          type="url"
                          placeholder="https://github.com/username/mobile-app"
                          value={crudForm.source_code_url}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, source_code_url: e.target.value })
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>Live / Demo / APK URL (optional)</span>
                        <input
                          type="url"
                          placeholder="https://play.google.com/..."
                          value={crudForm.live_url}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, live_url: e.target.value })
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>Admin Portal URL (if app has admin side)</span>
                        <input
                          type="url"
                          placeholder="https://example.com/admin"
                          value={crudForm.admin_url}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, admin_url: e.target.value })
                          }
                        />
                      </label>
                    </>
                  )}

                  {activeTab === 'freelance_works' && (
                    <>
                      <label className="admin-field">
                        <span>Title *</span>
                        <input
                          required
                          value={crudForm.title}
                          onChange={(e) => setCrudForm({ ...crudForm, title: e.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Subtitle</span>
                        <input
                          value={crudForm.subtitle}
                          onChange={(e) => setCrudForm({ ...crudForm, subtitle: e.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Layout Type</span>
                        <select
                          value={crudForm.layout_type}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, layout_type: e.target.value })
                          }
                        >
                          <option value="carousel">Logo Marquee (carousel)</option>
                          <option value="showcase">Showcase Gallery (showcase)</option>
                        </select>
                      </label>
                      <label className="admin-field">
                        <span>White Card Background (Dark Mode)</span>
                        <select
                          value={crudForm.dark_bg_white}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, dark_bg_white: Number(e.target.value) })
                          }
                        >
                          <option value={1}>Yes (White card)</option>
                          <option value={0}>No (Default glass)</option>
                        </select>
                      </label>
                      <label className="admin-field">
                        <span>Image Path (or upload below)</span>
                        <input
                          value={crudForm.image_path}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, image_path: e.target.value })
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>Upload Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setCrudFile(e.target.files?.[0] || null)}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Live Preview URL (opens in new tab)</span>
                        <input
                          type="url"
                          placeholder="https://example.com/"
                          value={crudForm.project_url}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, project_url: e.target.value })
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>Source Code URL (opens in new tab)</span>
                        <input
                          type="url"
                          placeholder="https://github.com/..."
                          value={crudForm.source_code_url}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, source_code_url: e.target.value })
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>Admin Portal URL (if project has admin side)</span>
                        <input
                          type="url"
                          placeholder="https://example.com/admin"
                          value={crudForm.admin_url}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, admin_url: e.target.value })
                          }
                        />
                      </label>
                    </>
                  )}

                  {['latest_works', 'mobile_apps', 'freelance_works'].includes(activeTab) && (
                    <>
                      <label className="admin-field admin-span-2">
                        <span>Overview / Description (optional — shown in popup when added)</span>
                        <textarea
                          rows={2}
                          placeholder="Developed a responsive platform using React.js, PHP, and MySQL..."
                          value={crudForm.description}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, description: e.target.value })
                          }
                        />
                      </label>

                      <label className="admin-field admin-span-2">
                        <span>Key Highlights / Bullet Points (optional — one per line)</span>
                        <textarea
                          rows={3}
                          placeholder={
                            'Integrated authentication and role-based access.\nBuilt responsive dashboards and dynamic listings.\nImplemented fast search and clean UI controls.'
                          }
                          value={crudForm.highlights}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, highlights: e.target.value })
                          }
                        />
                      </label>

                      <div className="admin-field admin-span-2">
                        <span>Tech Stack Tags (optional — + Add / &times; remove)</span>
                        <div className="admin-lang-add-row">
                          <input
                            type="text"
                            value={newProjectTech}
                            onChange={(e) => setNewProjectTech(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddProjectTech();
                              }
                            }}
                            placeholder="Type tech stack (e.g. React.js, Laravel, MySQL, Tailwind CSS)..."
                            aria-label="Add project tech stack"
                          />
                          <button
                            type="button"
                            className="btn-glass-ghost btn-sm"
                            onClick={handleAddProjectTech}
                          >
                            <i className="fa-solid fa-plus" aria-hidden="true" />
                            <span>Add</span>
                          </button>
                        </div>

                        {projectTechList.length > 0 && (
                          <div className="admin-lang-selected-list">
                            {projectTechList.map((techItem) => {
                              const meta = getTechMeta(techItem);
                              return (
                                <span
                                  key={`proj-tech-${techItem}`}
                                  className="admin-lang-selected-pill"
                                >
                                  <i
                                    className={meta.icon}
                                    style={{ color: meta.color }}
                                    aria-hidden="true"
                                  />
                                  <span>{techItem}</span>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveProjectTech(techItem)}
                                    aria-label={`Remove ${techItem}`}
                                  >
                                    <i className="fa-solid fa-xmark" aria-hidden="true" />
                                  </button>
                                </span>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {activeTab === 'clients' && (
                    <>
                      <label className="admin-field">
                        <span>Client Name *</span>
                        <input
                          required
                          value={crudForm.name}
                          onChange={(e) => setCrudForm({ ...crudForm, name: e.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Website URL</span>
                        <input
                          value={crudForm.website_url}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, website_url: e.target.value })
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>Logo Path (or upload below)</span>
                        <input
                          value={crudForm.logo_path}
                          onChange={(e) =>
                            setCrudForm({ ...crudForm, logo_path: e.target.value })
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>Upload Logo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setCrudFile(e.target.files?.[0] || null)}
                        />
                      </label>
                    </>
                  )}

                  <label className="admin-field">
                    <span>Sort Order</span>
                    <input
                      type="number"
                      value={crudForm.sort_order}
                      onChange={(e) => setCrudForm({ ...crudForm, sort_order: e.target.value })}
                      placeholder="Auto"
                    />
                  </label>
                  <label className="admin-field">
                    <span>Status</span>
                    <select
                      value={crudForm.is_active}
                      onChange={(e) =>
                        setCrudForm({ ...crudForm, is_active: Number(e.target.value) })
                      }
                    >
                      <option value={1}>Active (Visible)</option>
                      <option value={0}>Hidden</option>
                    </select>
                  </label>
                </div>

                <div>
                  <button type="submit" className="btn-primary-glow btn-sm" disabled={saving}>
                    <i className="fa-solid fa-plus" aria-hidden="true" />
                    <span>{saving ? 'Saving...' : crudForm.id ? 'Update Item' : 'Add Item'}</span>
                  </button>
                </div>
              </form>

              <div className="admin-card glass-panel">
                <div className="admin-card-head">
                  <h2>Existing Items</h2>
                  <span className="admin-muted">
                    <i className="fa-solid fa-grip-vertical" aria-hidden="true" /> Drag rows or use
                    arrows to arrange order
                  </span>
                </div>
                <div className="admin-list">
                  {(dashboard[RESOURCE_STATE_KEY[activeTab]] || []).map((item, idx, list) => {
                    const rowProps = getAdminRowProps(activeTab, item);
                    return (
                      <AdminRow
                        key={item.id}
                        img={rowProps.img}
                        title={rowProps.title}
                        meta={rowProps.meta}
                        active={Number(item.is_active) === 1}
                        index={idx}
                        total={list.length}
                        isDragging={dragIndex === idx}
                        isDragOver={dragOverIndex === idx && dragIndex !== idx}
                        onDragStart={(e) => {
                          setDragIndex(idx);
                          setDragOverIndex(idx);
                          e.dataTransfer.effectAllowed = 'move';
                          e.dataTransfer.setData('text/plain', String(item.id));
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          e.dataTransfer.dropEffect = 'move';
                          if (dragOverIndex !== idx) {
                            setDragOverIndex(idx);
                          }
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          const from = dragIndex;
                          setDragIndex(null);
                          setDragOverIndex(null);
                          if (from !== null && from !== idx) {
                            handleReorder(from, idx);
                          }
                        }}
                        onDragEnd={() => {
                          setDragIndex(null);
                          setDragOverIndex(null);
                        }}
                        onMoveUp={() => handleReorder(idx, idx - 1)}
                        onMoveDown={() => handleReorder(idx, idx + 1)}
                        onEdit={() => handleEditItem(item)}
                        onToggle={() => handleCrudAction(activeTab, 'toggle', item.id)}
                        onDelete={() =>
                          handleCrudAction(activeTab, 'delete', item.id, {
                            label: rowProps.title,
                          })
                        }
                      />
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {activeTab === 'messages' && (
            <div className="admin-card glass-panel">
              <div className="admin-card-head">
                <h2>Contact Messages ({dashboard.messages.length})</h2>
              </div>
              {dashboard.messages.length === 0 ? (
                <p className="admin-muted">No contact inquiries saved yet.</p>
              ) : (
                <div className="admin-list">
                  {dashboard.messages.map((msg) => {
                    const isRead = Number(msg.is_read) === 1;
                    return (
                      <div key={msg.id} className={`admin-row ${isRead ? '' : 'is-unread'}`}>
                        <div className="admin-row-info">
                          <strong>
                            {msg.name} <span className="admin-muted">({msg.email})</span>
                          </strong>
                          <div className="admin-muted">{msg.message}</div>
                          <small className="admin-muted">
                            {msg.subject} · {msg.created_at}
                          </small>
                        </div>
                        <div className="admin-row-actions">
                          <button
                            type="button"
                            className="btn-glass-ghost btn-sm"
                            onClick={() =>
                              handleCrudAction('messages', 'mark_read', msg.id, {
                                is_read: isRead ? 0 : 1,
                              })
                            }
                          >
                            {isRead ? 'Mark Unread' : 'Mark Read'}
                          </button>
                          <button
                            type="button"
                            className="btn-glass-ghost btn-sm admin-danger"
                            onClick={() =>
                              handleCrudAction('messages', 'delete', msg.id, {
                                label: `message from ${msg.name || 'visitor'}`,
                              })
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'account' && (
            <form onSubmit={handlePasswordChange} className="admin-card glass-panel admin-form" noValidate>
              <div className="admin-card-head">
                <h2>Change Admin Password</h2>
              </div>
              <div className="admin-form-grid">
                <label className="admin-field">
                  <span>Current Password</span>
                  <input
                    type="password"
                    required
                    value={pwForm.current_password}
                    onChange={(e) => setPwForm({ ...pwForm, current_password: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>New Password (min 6 chars)</span>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={pwForm.new_password}
                    onChange={(e) => setPwForm({ ...pwForm, new_password: e.target.value })}
                  />
                </label>
                <label className="admin-field">
                  <span>Confirm New Password</span>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={pwForm.confirm_password}
                    onChange={(e) => setPwForm({ ...pwForm, confirm_password: e.target.value })}
                  />
                </label>
              </div>
              <div>
                <button type="submit" className="btn-primary-glow btn-sm" disabled={saving}>
                  <span>{saving ? 'Updating...' : 'Update Password'}</span>
                </button>
              </div>
            </form>
          )}
        </main>
      </div>

      {toast.text && (
        <div className={`admin-floating-toast ${toast.type}`} role="status" aria-live="polite">
          <i
            className={`fa-solid ${
              toast.type === 'error'
                ? 'fa-circle-exclamation'
                : toast.type === 'info'
                ? 'fa-circle-info'
                : 'fa-circle-check'
            }`}
            aria-hidden="true"
          />
          <span>{toast.text}</span>
          <button
            type="button"
            className="admin-toast-close"
            onClick={() => setToast({ type: '', text: '' })}
            aria-label="Dismiss message"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>
      )}

      {pendingDelete && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm deletion"
          onClick={(e) => {
            if (e.target === e.currentTarget && !deleting) handleCancelDelete();
          }}
        >
          <div className="admin-confirm-card glass-panel">
            <div className="admin-confirm-icon">
              <i className="fa-solid fa-triangle-exclamation" aria-hidden="true" />
            </div>
            <h3>Confirm Delete</h3>
            <p className="admin-muted">
              Are you sure you want to permanently delete{' '}
              <strong>&ldquo;{pendingDelete.label}&rdquo;</strong>? This action cannot be undone.
            </p>
            <div className="admin-confirm-actions">
              <button
                type="button"
                className="btn-glass-ghost btn-sm"
                onClick={handleCancelDelete}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-primary-glow btn-sm admin-confirm-delete-btn"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                <i className="fa-solid fa-trash" aria-hidden="true" />
                <span>{deleting ? 'Deleting...' : 'Yes, Delete'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AdminRow({
  img,
  title,
  meta,
  active,
  index,
  total,
  isDragging,
  isDragOver,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  onMoveUp,
  onMoveDown,
  onEdit,
  onToggle,
  onDelete,
}) {
  return (
    <div
      className={`admin-row is-sortable${isDragging ? ' is-dragging' : ''}${
        isDragOver ? ' is-drag-over' : ''
      }`}
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
    >
      <div className="admin-row-left">
        <span className="admin-drag-handle" title="Drag to reorder" aria-hidden="true">
          <i className="fa-solid fa-grip-vertical" />
        </span>
        {img && (
          <div className="admin-thumb">
            <img src={img} alt={title} loading="lazy" />
          </div>
        )}
        <div className="admin-row-info">
          <strong>{title}</strong>
          <small className="admin-muted">{meta}</small>
        </div>
      </div>

      <div className="admin-row-actions">
        <div className="admin-order-btns">
          <button
            type="button"
            className="btn-glass-ghost btn-sm admin-order-btn"
            onClick={onMoveUp}
            disabled={index === 0}
            title="Move up"
            aria-label={`Move ${title} up`}
          >
            <i className="fa-solid fa-arrow-up" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn-glass-ghost btn-sm admin-order-btn"
            onClick={onMoveDown}
            disabled={index === total - 1}
            title="Move down"
            aria-label={`Move ${title} down`}
          >
            <i className="fa-solid fa-arrow-down" aria-hidden="true" />
          </button>
        </div>
        <span className={`admin-status-badge ${active ? 'on' : 'off'}`}>
          {active ? 'Active' : 'Hidden'}
        </span>
        <button type="button" className="btn-glass-ghost btn-sm" onClick={onEdit}>
          Edit
        </button>
        <button type="button" className="btn-glass-ghost btn-sm" onClick={onToggle}>
          {active ? 'Hide' : 'Show'}
        </button>
        <button type="button" className="btn-glass-ghost btn-sm admin-danger" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}
