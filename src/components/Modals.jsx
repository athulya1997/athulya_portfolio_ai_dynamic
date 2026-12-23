import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { parseTechList } from '../data/techStackCatalog';

function normalizeExternalUrl(raw) {
  const val = String(raw || '').trim();
  if (!val) return '';
  if (/^https?:\/\//i.test(val)) return val;
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(val)) return `https://${val}`;
  return '';
}

function parseHighlightsList(raw) {
  if (Array.isArray(raw)) {
    return raw.map((s) => String(s || '').trim()).filter(Boolean);
  }
  return String(raw || '')
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean);
}

export function LightboxModal({ work, onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const previewUrl = work ? normalizeExternalUrl(work.url) : '';
  const sourceCodeUrl = work ? normalizeExternalUrl(work.sourceCodeUrl) : '';
  const adminUrl = work ? normalizeExternalUrl(work.adminUrl) : '';
  const description = work ? String(work.description || '').trim() : '';
  const highlights = work ? parseHighlightsList(work.highlights) : [];
  const techStack = work ? parseTechList(work.techStack, []) : [];
  const hasOverview = Boolean(description || highlights.length > 0);
  const hasTechStack = techStack.length > 0;
  const hasDetails = hasOverview || hasTechStack;

  useEffect(() => {
    if (!work) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [work, onClose]);

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={work.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className={`modal-card glass-panel${hasDetails ? ' modal-card--detailed' : ''}`}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
              <i className="fa-solid fa-xmark" />
            </button>

            {hasDetails ? (
              <>
                <div className="lightbox-hero-media">
                  <img
                    className={`lightbox-img lightbox-img--hero${
                      work.darkBgWhite ? ' lightbox-img--dark-white' : ''
                    }`}
                    src={work.img}
                    alt={work.title}
                  />
                </div>

                <div className="lightbox-detail-body">
                  <h3 className="lightbox-detail-title">{work.title}</h3>

                  <div
                    className={`lightbox-detail-grid${
                      hasOverview && hasTechStack ? '' : ' lightbox-detail-grid--single'
                    }`}
                  >
                    {hasOverview && (
                      <div className="lightbox-overview-col">
                        <h4 className="lightbox-overview-heading">Overview</h4>
                        {description && <p className="lightbox-overview-desc">{description}</p>}
                        {highlights.length > 0 && (
                          <ul className="lightbox-highlights">
                            {highlights.map((bullet, idx) => (
                              <li key={`${idx}-${bullet}`}>{bullet}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    {hasTechStack && (
                      <div className="lightbox-tech-card">
                        <div className="lightbox-tech-kicker">
                          <span aria-hidden="true">&#9670;</span>
                          <span>TECH STACK</span>
                        </div>
                        <div className="lightbox-tech-pills">
                          {techStack.map((tech, idx) => (
                            <span key={`${tech}-${idx}`} className="lightbox-tech-pill">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {(previewUrl || sourceCodeUrl || adminUrl) && (
                    <div className="lightbox-actions lightbox-actions--detail">
                      {sourceCodeUrl && (
                        <a
                          href={sourceCodeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lightbox-badge lightbox-badge-link lightbox-badge-source"
                        >
                          <i className="fa-brands fa-github" aria-hidden="true" />
                          <span>Source Code</span>
                        </a>
                      )}
                      {adminUrl && (
                        <a
                          href={adminUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lightbox-badge lightbox-badge-link lightbox-badge-admin"
                        >
                          <i className="fa-solid fa-user-shield" aria-hidden="true" />
                          <span>Admin Portal</span>
                        </a>
                      )}
                      {previewUrl && (
                        <a
                          href={previewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lightbox-badge lightbox-badge-link"
                        >
                          <span>Preview</span>
                          <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <img
                  className={`lightbox-img${work.darkBgWhite ? ' lightbox-img--dark-white' : ''}`}
                  src={work.img}
                  alt={work.title}
                />
                <div className="lightbox-footer">
                  <h3>{work.title}</h3>
                  {(previewUrl || sourceCodeUrl || adminUrl) && (
                    <div className="lightbox-actions">
                      {sourceCodeUrl && (
                        <a
                          href={sourceCodeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lightbox-badge lightbox-badge-link lightbox-badge-source"
                        >
                          <i className="fa-brands fa-github" aria-hidden="true" />
                          <span>Source Code</span>
                        </a>
                      )}
                      {adminUrl && (
                        <a
                          href={adminUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lightbox-badge lightbox-badge-link lightbox-badge-admin"
                        >
                          <i className="fa-solid fa-user-shield" aria-hidden="true" />
                          <span>Admin Portal</span>
                        </a>
                      )}
                      {previewUrl && (
                        <a
                          href={previewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lightbox-badge lightbox-badge-link"
                        >
                          <span>Preview</span>
                          <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CvModal({ open, profile, skills, experiences, onClose }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Curriculum Vitae"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="modal-card glass-panel"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
              <i className="fa-solid fa-xmark" />
            </button>

            <div className="cv-modal-header">
              <div>
                <h2 style={{ marginBottom: 4 }}>{profile.heroName}</h2>
                <div className="cv-role-tag">{profile.heroTitle}</div>
              </div>
              {profile.cvUrl ? (
                <a
                  href={profile.cvUrl}
                  download={profile.cvFileName || 'Athulya-T-CV.pdf'}
                  className="btn-primary-glow btn-cv-print"
                >
                  <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-primary-glow btn-cv-print"
                >
                  <i className="fa-solid fa-print" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
              )}
            </div>

            <div className="cv-summary-block">
              {profile.aboutParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <p className="cv-contact-line">
              <strong>Location:</strong> {profile.location} &nbsp;|&nbsp;{' '}
              <strong>Email:</strong> {profile.email} &nbsp;|&nbsp;{' '}
              <strong>Phone:</strong> {profile.phone}
            </p>

            <h4 className="cv-subhead">Skills</h4>
            <div className="cv-skills-row">
              {skills.map((s) => (
                <span key={s.id} className="cv-skill-chip">
                  {s.name} ({s.percentage}%)
                </span>
              ))}
            </div>

            <h4 className="cv-subhead">Experience &amp; Education</h4>
            {experiences.map((exp) => (
              <div key={exp.id} className="cv-exp-row">
                <span>
                  <strong>{exp.title}</strong> &mdash; {exp.organization}
                </span>
                <span className="cv-exp-period">{exp.period}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
