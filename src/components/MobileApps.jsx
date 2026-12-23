import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SplitText from './SplitText';
import TiltCard from './TiltCard';
import { DEFAULT_SECTION_HEADINGS } from '../data/sectionHeadings';

function normalizeExternalUrl(raw) {
  const val = String(raw || '').trim();
  if (!val) return '';
  if (/^https?:\/\//i.test(val)) return val;
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(val)) return `https://${val}`;
  return '';
}

export default function MobileApps({ apps = [], headings = {}, onSelectWork }) {
  const prefersReducedMotion = useReducedMotion();
  const h = { ...DEFAULT_SECTION_HEADINGS, ...headings };

  return (
    <section className="mobile-apps-section" id="mobile-apps">
      <div className="container">
        <div className="section-header-center">
          <div className="section-kicker-row center">
            <span className="kicker-line" aria-hidden="true" />
            <span className="kicker-text">{h.mobileAppsKicker}</span>
            <span className="kicker-line" aria-hidden="true" />
          </div>
          <SplitText
            text={h.mobileAppsTitle}
            as="h2"
            className="section-display-heading center"
            gradientLastWord
          />
        </div>

        {apps.length === 0 ? (
          <div className="mobile-apps-empty glass-panel">
            <i className="fa-solid fa-mobile-screen-button" aria-hidden="true" />
            <p>
              Mobile app showcases added from the Admin Dashboard will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="mobile-apps-grid">
            {apps.map((app, idx) => {
              const sourceUrl = normalizeExternalUrl(app.sourceCodeUrl);
              const liveUrl = normalizeExternalUrl(app.liveUrl);
              const adminUrl = normalizeExternalUrl(app.adminUrl);

              return (
                <motion.div
                  key={app.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: 0.55,
                    delay: (idx % 6) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltCard as="article" className="mobile-app-card glass-panel" maxTilt={5}>
                    <div
                      className="mobile-app-media"
                      data-cursor="view"
                      role="button"
                      tabIndex={0}
                      aria-label={`Preview ${app.name}`}
                      onClick={() =>
                        onSelectWork({
                          img: app.image,
                          title: app.name,
                          url: liveUrl,
                          sourceCodeUrl: app.sourceCodeUrl,
                          adminUrl: app.adminUrl,
                          description: app.description,
                          highlights: app.highlights,
                          techStack: app.techStack,
                        })
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectWork({
                            img: app.image,
                            title: app.name,
                            url: liveUrl,
                            sourceCodeUrl: app.sourceCodeUrl,
                            adminUrl: app.adminUrl,
                            description: app.description,
                            highlights: app.highlights,
                            techStack: app.techStack,
                          });
                        }
                      }}
                    >
                      <img src={app.image} alt={app.name} loading="lazy" />
                      {app.platform && (
                        <span className="mobile-app-platform-badge">{app.platform}</span>
                      )}
                    </div>

                    <div className="mobile-app-body">
                      <h3 className="mobile-app-title">{app.name}</h3>
                      {app.description && (
                        <p className="mobile-app-desc">{app.description}</p>
                      )}

                      <div className="mobile-app-actions">
                        {sourceUrl && (
                          <a
                            href={sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary-glow btn-sm mobile-app-btn"
                          >
                            <i className="fa-brands fa-github" aria-hidden="true" />
                            <span>Source Code</span>
                          </a>
                        )}

                        {liveUrl && (
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-glass-ghost btn-sm mobile-app-btn"
                          >
                            <i
                              className="fa-solid fa-arrow-up-right-from-square"
                              aria-hidden="true"
                            />
                            <span>Live App</span>
                          </a>
                        )}

                        {adminUrl && (
                          <a
                            href={adminUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-glass-ghost btn-sm mobile-app-btn mobile-app-admin-btn"
                          >
                            <i className="fa-solid fa-user-shield" aria-hidden="true" />
                            <span>Admin Portal</span>
                          </a>
                        )}

                        <button
                          type="button"
                          className="btn-glass-ghost btn-sm mobile-app-btn"
                          onClick={() =>
                            onSelectWork({
                              img: app.image,
                              title: app.name,
                              url: liveUrl,
                              sourceCodeUrl: app.sourceCodeUrl,
                              adminUrl: app.adminUrl,
                              description: app.description,
                              highlights: app.highlights,
                              techStack: app.techStack,
                            })
                          }
                        >
                          <i className="fa-solid fa-expand" aria-hidden="true" />
                          <span>Preview</span>
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
