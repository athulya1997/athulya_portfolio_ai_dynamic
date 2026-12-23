import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { portfolioData as fallbackPortfolioData } from './data/portfolioData';
import {
  DEFAULT_SETTINGS,
  applyThemeSettingsToDom,
  getThemeById,
  loadThemeSettings,
  loadUserMode,
  mapDbAppearanceToSettings,
  saveThemeSettings,
  saveUserMode,
} from './data/themesAndDesigns';
import { mapDbPayloadToPortfolio } from './utils/mapPortfolioData';
import { useScrollProgress } from './hooks/useScrollEffects';
import AmbientBackground from './components/AmbientBackground';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Hero from './components/Hero';
import IntroStrip from './components/IntroStrip';
import About from './components/About';
import Skills from './components/Skills';
import TechnicalArsenal from './components/TechnicalArsenal';
import Experience from './components/Experience';
import LatestWorks from './components/LatestWorks';
import MobileApps from './components/MobileApps';
import FreelanceWork from './components/FreelanceWork';
import Clients from './components/Clients';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPanel from './components/admin/AdminPanel';
import ThemeCustomizer from './components/ThemeCustomizer';
import { LightboxModal, CvModal } from './components/Modals';

function checkIsAdminRoute() {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash.toLowerCase();
  return path === '/admin' || hash === '#admin' || hash === '#/admin';
}

export default function App() {
  const [data, setData] = useState(fallbackPortfolioData);
  const [isAdminRoute, setIsAdminRoute] = useState(checkIsAdminRoute);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [themeSettings, setThemeSettings] = useState(loadThemeSettings);
  const [userMode, setUserMode] = useState(loadUserMode);

  const loadPortfolioFromDb = useCallback(() => {
    fetch('/api/portfolio.php')
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!json || !json.ok) return;
        setData(mapDbPayloadToPortfolio(json, fallbackPortfolioData));

        const dbAppearance = mapDbAppearanceToSettings(json.appearance);
        if (dbAppearance) {
          setThemeSettings(dbAppearance);
        }
      })
      .catch(() => {
        // Fallback to embedded portfolioData when running without PHP/MySQL backend
      });
  }, []);

  useEffect(() => {
    loadPortfolioFromDb();
  }, [loadPortfolioFromDb]);

  useEffect(() => {
    const syncRoute = () => setIsAdminRoute(checkIsAdminRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const openAdmin = () => {
    window.location.hash = '#/admin';
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToSite = () => {
    if (window.location.pathname.replace(/\/+$/, '') === '/admin') {
      window.history.pushState({}, '', '/');
    } else {
      window.location.hash = '';
    }
    setIsAdminRoute(false);
    loadPortfolioFromDb();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const {
    profile,
    navLinks,
    footerLinks,
    serviceTags,
    skills,
    technicalArsenal,
    experiences,
    works,
    mobileApps,
    freelanceCarousel,
    freelanceShowcase,
    clients,
  } = data;

  const sectionIds = useMemo(() => navLinks.map((link) => link.href), [navLinks]);
  const { progress, activeId } = useScrollProgress(sectionIds);

  const activeTheme = useMemo(() => getThemeById(themeSettings.themeId), [themeSettings.themeId]);
  const effectiveMode = useMemo(() => {
    if (isAdminRoute) return activeTheme.mode;
    return userMode || activeTheme.mode;
  }, [isAdminRoute, activeTheme.mode, userMode]);

  useEffect(() => {
    applyThemeSettingsToDom(themeSettings, effectiveMode);
    saveThemeSettings(themeSettings);
  }, [themeSettings, effectiveMode]);

  const toggleUserMode = useCallback(() => {
    setUserMode((prev) => {
      const current = prev || activeTheme.mode;
      const next = current === 'dark' ? 'light' : 'dark';
      saveUserMode(next);
      return next;
    });
  }, [activeTheme.mode]);

  const handleResetThemeSettings = useCallback(() => {
    setThemeSettings({ ...DEFAULT_SETTINGS });
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen || studioOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen, studioOpen]);

  useEffect(() => {
    document.title = isAdminRoute
      ? 'Admin Dashboard — Athulya T'
      : `${profile.siteTitle} | Web Developer`;
  }, [isAdminRoute, profile.siteTitle]);

  if (isAdminRoute) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="app-shell">
          <AmbientBackground />
          <AdminPanel
            activeTheme={activeTheme}
            themeSettings={themeSettings}
            onUpdateThemeSettings={setThemeSettings}
            onResetThemeSettings={handleResetThemeSettings}
            onOpenStudio={() => setStudioOpen(true)}
            onBackToSite={backToSite}
            onDataChanged={loadPortfolioFromDb}
          />
          <ThemeCustomizer
            open={studioOpen}
            onClose={() => setStudioOpen(false)}
            settings={themeSettings}
            onUpdateSettings={setThemeSettings}
            onResetSettings={handleResetThemeSettings}
          />
        </div>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <AmbientBackground />
        <CustomCursor />

        <Header
          profile={profile}
          navLinks={navLinks}
          drawerOpen={drawerOpen}
          onOpenDrawer={() => setDrawerOpen(true)}
          onCloseDrawer={() => setDrawerOpen(false)}
          theme={effectiveMode}
          onToggleTheme={toggleUserMode}
          scrollProgress={progress}
          activeNav={activeId}
        />

        <main id="top">
          <Hero profile={profile} onOpenCv={() => setCvOpen(true)} />
          <IntroStrip profile={profile} serviceTags={serviceTags} />
          <About profile={profile} onOpenCv={() => setCvOpen(true)} />
          <Skills skills={skills} headings={profile.sectionHeadings} />
          <TechnicalArsenal boxes={technicalArsenal} headings={profile.sectionHeadings} />
          <Experience experiences={experiences} headings={profile.sectionHeadings} />
          <LatestWorks works={works} headings={profile.sectionHeadings} onSelectWork={setSelectedWork} />
          <MobileApps apps={mobileApps} headings={profile.sectionHeadings} onSelectWork={setSelectedWork} />
          <FreelanceWork
            carouselItems={freelanceCarousel}
            showcaseItems={freelanceShowcase}
            headings={profile.sectionHeadings}
            onSelectWork={setSelectedWork}
          />
          <Clients clients={clients} headings={profile.sectionHeadings} />
          <Contact profile={profile} />
        </main>

        <Footer profile={profile} footerLinks={footerLinks} onOpenAdmin={openAdmin} />

        <LightboxModal work={selectedWork} onClose={() => setSelectedWork(null)} />
        <CvModal
          open={cvOpen}
          profile={profile}
          skills={skills}
          experiences={experiences}
          onClose={() => setCvOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
