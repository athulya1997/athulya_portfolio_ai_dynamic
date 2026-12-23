import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import MagneticButton from './MagneticButton';
import SplitText from './SplitText';
import TiltCard from './TiltCard';
import { DEFAULT_SECTION_HEADINGS } from '../data/sectionHeadings';

const FEATURED_COUNT = 6;

function normalizeExternalUrl(raw) {
  const val = String(raw || '').trim();
  if (!val) return '';
  if (/^https?:\/\//i.test(val)) return val;
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(val)) return `https://${val}`;
  return '';
}

function getBentoSpanClass(idx) {
  const pattern = idx % 6;
  if (pattern === 0) return 'bento-span-large';
  if (pattern === 1 || pattern === 2) return 'bento-span-medium';
  if (pattern === 3) return 'bento-span-wide';
  return 'bento-span-standard';
}

export default function LatestWorks({ works, headings = {}, onSelectWork }) {
  const [showAll, setShowAll] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const h = { ...DEFAULT_SECTION_HEADINGS, ...headings };

  const visibleWorks = showAll ? works : works.slice(0, FEATURED_COUNT);
  const hasMore = works.length > FEATURED_COUNT;

  return (
    <section className="works-section" id="projects">
      <div className="container">
        <div className="section-header-split">
          <div>
            <div className="section-kicker-row">
              <span className="kicker-line" aria-hidden="true" />
              <span className="kicker-text">{h.worksKicker}</span>
            </div>
            <SplitText
              text={h.worksTitle}
              as="h2"
              className="section-display-heading"
              gradientLastWord
            />
          </div>

          {hasMore && (
            <button
              type="button"
              className="view-all-link"
              onClick={() => setShowAll((prev) => !prev)}
            >
              <span>{showAll ? 'Show Featured (6)' : `View All Projects (${works.length})`}</span>
              <i
                className={`fa-solid ${showAll ? 'fa-arrow-up' : 'fa-arrow-right'}`}
                aria-hidden="true"
              />
            </button>
          )}
        </div>

        <div className="works-bento-grid">
          {visibleWorks.map((work, idx) => {
            const sourceCodeUrl = normalizeExternalUrl(work.sourceCodeUrl);
            const previewUrl = normalizeExternalUrl(work.projectUrl);
            const adminUrl = normalizeExternalUrl(work.adminUrl);

            return (
              <motion.div
                key={work.id}
                className={`work-bento-slot ${getBentoSpanClass(idx)}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 6) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard
                  as="article"
                  className="work-bento-card glass-panel"
                  maxTilt={5}
                  data-cursor="view"
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${work.title}`}
                  onClick={() =>
                    onSelectWork({
                      img: work.image,
                      title: work.title,
                      url: previewUrl,
                      sourceCodeUrl,
                      adminUrl,
                      description: work.description,
                      highlights: work.highlights,
                      techStack: work.techStack,
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectWork({
                        img: work.image,
                        title: work.title,
                        url: previewUrl,
                        sourceCodeUrl,
                        adminUrl,
                        description: work.description,
                        highlights: work.highlights,
                        techStack: work.techStack,
                      });
                    }
                  }}
                >
                  {/* Device Mockup Browser Top Chrome */}
                  <div className="work-mockup-chrome" aria-hidden="true">
                    <div className="chrome-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="chrome-address">{work.title}</div>
                    <span className="chrome-index">#{String(idx + 1).padStart(2, '0')}</span>
                  </div>

                  {/* Preview Viewport */}
                  <div className="work-preview-viewport">
                    <img src={work.image} alt={work.title} loading="lazy" />
                    <div className="work-gradient-overlay" />

                    <div className="work-hover-content">
                      <span className="work-tag-chip">{work.category || 'Web Project'}</span>
                      <h3 className="work-card-title">{work.title}</h3>
                      <div className="work-hover-actions">
                        <span className="work-view-pill">
                          <span>{previewUrl ? 'View Project' : 'View Image'}</span>
                          <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                        </span>
                        {sourceCodeUrl && (
                          <a
                            href={sourceCodeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="work-view-pill work-source-pill"
                            onClick={(e) => e.stopPropagation()}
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
                            className="work-view-pill work-admin-pill"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <i className="fa-solid fa-user-shield" aria-hidden="true" />
                            <span>Admin Portal</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {hasMore && (
          <div className="works-footer-cta">
            <MagneticButton
              as="button"
              type="button"
              className="btn-gradient-border"
              onClick={() => setShowAll((prev) => !prev)}
            >
              <span>{showAll ? 'Show Less Projects' : 'View All Projects'}</span>
              <i
                className={`fa-solid ${showAll ? 'fa-chevron-up' : 'fa-layer-group'}`}
                aria-hidden="true"
              />
            </MagneticButton>
          </div>
        )}
      </div>
    </section>
  );
}
