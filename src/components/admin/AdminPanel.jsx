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

const TABS = [
  { id: 'appearance', label: 'Theme & Layout', icon: 'fa-solid fa-palette' },
  { id: 'languages', label: 'Languages & Tech', icon: 'fa-solid fa-microchip' },
  { id: 'profile', label: 'Profile & CV', icon: 'fa-solid fa-id-card' },
  { id: 'skills', label: 'Skills', icon: 'fa-solid fa-code' },
  { id: 'experiences', label: 'Experience', icon: 'fa-solid fa-briefcase' },
  { id: 'latest_works', label: 'Latest Works', icon: 'fa-solid fa-layer-group' },
  { id: 'freelance_works', label: 'Freelance', icon: 'fa-solid fa-rocket' },
  { id: 'clients', label: 'Clients', icon: 'fa-solid fa-handshake' },
  { id: 'messages', label: 'Messages', icon: 'fa-solid fa-inbox' },
  { id: 'account', label: 'Password', icon: 'fa-solid fa-key' },
];

const EMPTY_FORMS = {
  skills: { id: '', name: '', percentage: 85, icon_path: '', sort_order: '', is_active: 1 },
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
    image_path: '',
    project_url: '',
    sort_order: '',
    is_active: 1,
  },
  freelance_works: {
    id: '',
    title: '',
    subtitle: '',
    image_path: '',
    layout_type: 'carousel',
    dark_bg_white: 1,
    project_url: '',
    sort_order: '',
    is_active: 1,
  },
  clients: { id: '', name: '', logo_path: '', website_url: '', sort_order: '', is_active: 1 },
};

const RESOURCE_STATE_KEY = {
  skills: 'skills',
  experiences: 'experiences',
  latest_works: 'works',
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
      }`,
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

  const [profileForm, setProfileForm] = useState({});
  const [profileFiles, setProfileFiles] = useState({});
  const [dashboard, setDashboard] = useState({
    skills: [],
    experiences: [],
    works: [],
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
  const [pwForm, setPwForm] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });

  const notify = (type, text) => {
    setToast({ type, text });
  };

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
        experiences: data.experiences || [],
        works: data.works || [],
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
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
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
      notify('success', res.message);
    } catch (err) {
      notify('error', err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCrud = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('resource', activeTab);
      fd.append('action', 'save');
      Object.entries(crudForm).forEach(([k, v]) => {
        if (v !== null && v !== undefined) {
          fd.append(k, String(v));
        }
      });
      if (crudFile) {
        fd.append('image_file', crudFile);
      }
      const res = await postJsonOrForm('/api/admin/crud.php', fd);
      setCrudForm({ ...EMPTY_FORMS[activeTab] });
      setCrudFile(null);
      await loadDashboard();
      if (onDataChanged) onDataChanged();
      notify('success', res.message);
    } catch (err) {
      notify('error', err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCrudAction = async (resource, action, id, extra = {}) => {
    if (action === 'delete' && !window.confirm('Delete this item permanently?')) {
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
    if (activeTab === 'skills') {
      setCrudForm({
        id: item.id,
        name: item.name || '',
        percentage: item.percentage ?? 80,
        icon_path: item.icon_path || '',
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
        image_path: item.image_path || '',
        project_url: item.project_url || '',
        sort_order: item.sort_order ?? 0,
        is_active: Number(item.is_active ?? 1),
      });
    } else if (activeTab === 'freelance_works') {
      setCrudForm({
        id: item.id,
        title: item.title || '',
        subtitle: item.subtitle || '',
        image_path: item.image_path || '',
        layout_type: item.layout_type || 'carousel',
        dark_bg_white: Number(item.dark_bg_white ?? 0),
        project_url: item.project_url || '',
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (pwForm.new_password !== pwForm.confirm_password) {
      notify('error', 'New password and confirmation do not match.');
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
      notify('success', res.message);
    } catch (err) {
      notify('error', err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAppearance = async (e) => {
    if (e) e.preventDefault();
    if (!themeSettings) return;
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
    notify('success', 'All 11 section layouts reset to Auto successfully.');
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
    if (!clean) return;
    const current = parseTechList(profileForm[field], fallbackList);
    if (!current.some((item) => item.toLowerCase() === clean.toLowerCase())) {
      setProfileForm({ ...profileForm, [field]: [...current, clean].join(', ') });
    }
    clearInput('');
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

          <form onSubmit={handleLogin} className="admin-form">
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
            <form onSubmit={handleSaveAppearance} className="admin-card glass-panel admin-form">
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
                    5. Per-Section Layout Changing Options (All 11 Sections)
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
            <form onSubmit={handleSaveProfile} className="admin-card glass-panel admin-form">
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
            <form onSubmit={handleSaveProfile} className="admin-card glass-panel admin-form">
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

          {EMPTY_FORMS[activeTab] && (
            <>
              <form onSubmit={handleSaveCrud} className="admin-card glass-panel admin-form">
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
                        onDelete={() => handleCrudAction(activeTab, 'delete', item.id)}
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
                            onClick={() => handleCrudAction('messages', 'delete', msg.id)}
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
            <form onSubmit={handlePasswordChange} className="admin-card glass-panel admin-form">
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
