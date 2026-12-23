import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CUSTOM_ACCENT_PRESETS,
  DEFAULT_SECTION_LAYOUTS,
  DEFAULT_SETTINGS,
  DESIGNS,
  FONTS,
  LAYOUTS,
  SECTION_LAYOUT_CONFIG,
  THEMES,
  getDesignById,
  getFontById,
  getLayoutById,
  getThemeById,
  normalizeSectionLayouts,
} from '../data/themesAndDesigns';

export default function ThemeCustomizer({
  open,
  onClose,
  settings,
  onUpdateSettings,
  onResetSettings,
}) {
  const [activeTab, setActiveTab] = useState('themes');
  const [modeFilter, setModeFilter] = useState('all');
  const [studioStatus, setStudioStatus] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const showStudioStatus = (text) => {
    setStudioStatus(text);
    window.setTimeout(() => setStudioStatus(''), 3200);
  };

  const currentTheme = getThemeById(settings.themeId);
  const currentDesign = getDesignById(settings.designId);
  const currentLayout = getLayoutById(settings.layoutId);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const filteredThemes =
    modeFilter === 'all' ? THEMES : THEMES.filter((t) => t.mode === modeFilter);

  const handleRandomize = () => {
    const randomTheme = THEMES[Math.floor(Math.random() * THEMES.length)];
    const randomDesign = DESIGNS[Math.floor(Math.random() * DESIGNS.length)];
    const randomLayout = LAYOUTS[Math.floor(Math.random() * LAYOUTS.length)];
    onUpdateSettings({
      ...settings,
      themeId: randomTheme.id,
      designId: randomDesign.id,
      layoutId: randomLayout.id,
      customAccent: '',
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="theme-studio-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
          />

          <motion.aside
            className="theme-studio-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Theme and Design Studio"
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%', opacity: 0.85 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%', opacity: 0.85 }}
            transition={{ type: 'spring', stiffness: 340, damping: 34 }}
          >
            <div className="studio-header">
              <div className="studio-title-wrap">
                <span className="studio-eyebrow">
                  <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
                  <span>LIVE APPEARANCE STUDIO</span>
                </span>
                <h2 className="studio-title">Admin Appearance Studio</h2>
                <div className="studio-active-pill">
                  <span>{currentTheme.name}</span>
                  <span>&times;</span>
                  <span>{currentDesign.name}</span>
                  <span>&times;</span>
                  <span>{currentLayout.name}</span>
                </div>
              </div>

              <div className="studio-header-actions">
                <button
                  type="button"
                  className="studio-icon-btn"
                  onClick={handleRandomize}
                  title="Randomize theme & design"
                  aria-label="Randomize theme and design"
                >
                  <i className="fa-solid fa-shuffle" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="studio-icon-btn"
                  onClick={onClose}
                  title="Close studio"
                  aria-label="Close theme studio"
                >
                  <i className="fa-solid fa-xmark" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="studio-tabs studio-tabs-4" role="tablist" aria-label="Appearance categories">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'themes'}
                className={`studio-tab-btn ${activeTab === 'themes' ? 'active' : ''}`}
                onClick={() => setActiveTab('themes')}
              >
                <i className="fa-solid fa-palette" aria-hidden="true" />
                <span>Themes</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'designs'}
                className={`studio-tab-btn ${activeTab === 'designs' ? 'active' : ''}`}
                onClick={() => setActiveTab('designs')}
              >
                <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
                <span>Structures</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'layouts'}
                className={`studio-tab-btn ${activeTab === 'layouts' ? 'active' : ''}`}
                onClick={() => setActiveTab('layouts')}
              >
                <i className="fa-solid fa-table-columns" aria-hidden="true" />
                <span>Layouts</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'tune'}
                className={`studio-tab-btn ${activeTab === 'tune' ? 'active' : ''}`}
                onClick={() => setActiveTab('tune')}
              >
                <i className="fa-solid fa-sliders" aria-hidden="true" />
                <span>Dynamic</span>
              </button>
            </div>

            <div className="studio-body">
              {activeTab === 'themes' && (
                <>
                  <div className="studio-filter-row">
                    <p className="studio-section-hint">Pick from 10 curated color themes</p>
                    <div className="studio-filter-pills">
                      {[
                        { id: 'all', label: 'All (10)' },
                        { id: 'dark', label: 'Dark (6)' },
                        { id: 'light', label: 'Light (4)' },
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          className={`studio-filter-pill ${modeFilter === f.id ? 'active' : ''}`}
                          onClick={() => setModeFilter(f.id)}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="studio-theme-grid">
                    {filteredThemes.map((t) => {
                      const isActive = settings.themeId === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          className={`studio-theme-card ${isActive ? 'active' : ''}`}
                          onClick={() =>
                            onUpdateSettings({ ...settings, themeId: t.id, customAccent: '' })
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
                              <i className="fa-solid fa-circle-check studio-check-badge" aria-hidden="true" />
                            )}
                          </div>
                          <span className="theme-card-sub">{t.subtitle}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {activeTab === 'designs' && (
                <>
                  <p className="studio-section-hint">
                    Switch between 10 standard professional theme structure designs without changing any content
                  </p>
                  <div className="studio-design-grid">
                    {DESIGNS.map((d) => {
                      const isActive = settings.designId === d.id;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          className={`studio-design-card ${isActive ? 'active' : ''}`}
                          onClick={() => onUpdateSettings({ ...settings, designId: d.id })}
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
                </>
              )}

              {activeTab === 'layouts' && (
                <>
                  <p className="studio-section-hint">
                    Switch between 10 structural layouts without changing any content
                  </p>
                  <div className="studio-design-grid">
                    {LAYOUTS.map((l) => {
                      const isActive = settings.layoutId === l.id;
                      return (
                        <button
                          key={l.id}
                          type="button"
                          className={`studio-design-card ${isActive ? 'active' : ''}`}
                          onClick={() => onUpdateSettings({ ...settings, layoutId: l.id })}
                        >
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

                  <div className="studio-filter-row">
                    <p className="studio-section-hint">Per-section layout overrides ({SECTION_LAYOUT_CONFIG.length} sections)</p>
                    <button
                      type="button"
                      className="studio-filter-pill"
                      onClick={() => {
                        onUpdateSettings({
                          ...settings,
                          sectionLayouts: { ...DEFAULT_SECTION_LAYOUTS },
                        });
                        showStudioStatus('Reset successful!');
                      }}
                    >
                      Reset Sections
                    </button>
                  </div>

                  {SECTION_LAYOUT_CONFIG.map((sec) => {
                    const currentVal =
                      (settings.sectionLayouts && settings.sectionLayouts[sec.key]) || 'default';
                    return (
                      <div key={sec.key} className="studio-control-group">
                        <div className="studio-control-label">
                          <span>
                            <i className={sec.icon} aria-hidden="true" /> {sec.label}
                          </span>
                          <span className="studio-control-val">{currentVal}</span>
                        </div>
                        <div className="studio-segmented">
                          {sec.options.map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              className={`studio-seg-btn ${currentVal === opt.id ? 'active' : ''}`}
                              onClick={() =>
                                onUpdateSettings({
                                  ...settings,
                                  sectionLayouts: {
                                    ...normalizeSectionLayouts(settings.sectionLayouts),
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
                </>
              )}

              {activeTab === 'tune' && (
                <>
                  <p className="studio-section-hint">
                    Fine-tune fonts, colors, geometry, blur, typography, and motion in real time
                  </p>

                  <div className="studio-control-group">
                    <div className="studio-control-label">
                      <span>Professional Font (10)</span>
                      <span className="studio-control-val">
                        {getFontById(settings.fontId)?.name || 'Auto'}
                      </span>
                    </div>
                    <div className="studio-segmented">
                      <button
                        type="button"
                        className={`studio-seg-btn ${settings.fontId === 'preset' ? 'active' : ''}`}
                        onClick={() => onUpdateSettings({ ...settings, fontId: 'preset' })}
                      >
                        Auto
                      </button>
                      {FONTS.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          className={`studio-seg-btn ${settings.fontId === f.id ? 'active' : ''}`}
                          style={{ fontFamily: f.body }}
                          onClick={() => onUpdateSettings({ ...settings, fontId: f.id })}
                        >
                          {f.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="studio-control-group">
                    <div className="studio-control-label">
                      <span>Custom Accent Color</span>
                      <span className="studio-control-val">
                        {settings.customAccent || 'Theme Default'}
                      </span>
                    </div>
                    <div className="studio-accent-row">
                      {CUSTOM_ACCENT_PRESETS.map((preset) => {
                        const isSelected = settings.customAccent === preset.value;
                        if (!preset.value) {
                          return (
                            <button
                              key="default"
                              type="button"
                              className={`accent-dot-btn accent-dot-reset ${isSelected ? 'active' : ''}`}
                              onClick={() => onUpdateSettings({ ...settings, customAccent: '' })}
                              title="Use active theme default accent"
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
                              onUpdateSettings({ ...settings, customAccent: preset.value })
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
                        value={settings.customAccent || currentTheme.swatches[0]}
                        onChange={(e) =>
                          onUpdateSettings({ ...settings, customAccent: e.target.value })
                        }
                        title="Pick custom accent color"
                        aria-label="Custom accent color picker"
                      />
                    </div>
                  </div>

                  <div className="studio-control-group">
                    <div className="studio-control-label">
                      <span>Corner Radius</span>
                      <span className="studio-control-val">{settings.radiusScale}</span>
                    </div>
                    <div className="studio-segmented">
                      {['preset', 'sharp', 'balanced', 'rounded', 'pill'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`studio-seg-btn ${settings.radiusScale === opt ? 'active' : ''}`}
                          onClick={() => onUpdateSettings({ ...settings, radiusScale: opt })}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="studio-control-group">
                    <div className="studio-control-label">
                      <span>Glass Surface Blur</span>
                      <span className="studio-control-val">{settings.blurLevel}</span>
                    </div>
                    <div className="studio-segmented">
                      {['preset', 'none', 'subtle', 'rich'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`studio-seg-btn ${settings.blurLevel === opt ? 'active' : ''}`}
                          onClick={() => onUpdateSettings({ ...settings, blurLevel: opt })}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="studio-control-group">
                    <div className="studio-control-label">
                      <span>Typography Scale</span>
                      <span className="studio-control-val">{settings.fontScale}</span>
                    </div>
                    <div className="studio-segmented">
                      {['compact', 'standard', 'editorial'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`studio-seg-btn ${settings.fontScale === opt ? 'active' : ''}`}
                          onClick={() => onUpdateSettings({ ...settings, fontScale: opt })}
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
                        aria-checked={settings.ambientEffects !== false}
                        className={`studio-switch ${settings.ambientEffects !== false ? 'on' : ''}`}
                        onClick={() =>
                          onUpdateSettings({
                            ...settings,
                            ambientEffects: settings.ambientEffects === false,
                          })
                        }
                        aria-label="Toggle ambient background effects"
                      >
                        <span className="studio-switch-thumb" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="studio-footer">
              <button
                type="button"
                className="studio-footer-btn ghost"
                onClick={() => {
                  onResetSettings();
                  showStudioStatus('Reset successful!');
                }}
              >
                <i className="fa-solid fa-rotate-left" aria-hidden="true" />
                <span>Reset Default</span>
              </button>
              {studioStatus && (
                <span className="admin-inline-success" role="status">
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>{studioStatus}</span>
                </span>
              )}
              <button type="button" className="studio-footer-btn primary" onClick={onClose}>
                <i className="fa-solid fa-check" aria-hidden="true" />
                <span>Done</span>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
