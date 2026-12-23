import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SplitText from './SplitText';
import TiltCard from './TiltCard';
import { getTechMeta, parseTechList } from '../data/techStackCatalog';
import { DEFAULT_SECTION_HEADINGS } from '../data/sectionHeadings';

export default function TechnicalArsenal({ boxes = [], headings = {} }) {
  const prefersReducedMotion = useReducedMotion();
  const h = { ...DEFAULT_SECTION_HEADINGS, ...headings };
  const subtitleLines = String(h.arsenalSubtitle || '').split(/\r?\n/).filter(Boolean);

  return (
    <section className="arsenal-section" id="technical-arsenal">
      <div className="container">
        <div className="arsenal-header">
          <div>
            <div className="section-kicker-row">
              <span className="kicker-line" aria-hidden="true" />
              <span className="kicker-text">{h.arsenalKicker}</span>
            </div>
            <SplitText
              text={h.arsenalTitle}
              as="h2"
              className="section-display-heading"
              gradientLastWord
            />
          </div>

          <p className="arsenal-subtitle">
            {subtitleLines.map((line, i) => (
              <React.Fragment key={i}>
                {i > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </p>
        </div>

        {boxes.length === 0 ? (
          <div className="mobile-apps-empty glass-panel">
            <i className="fa-solid fa-boxes-stacked" aria-hidden="true" />
            <p>
              Technical Arsenal category boxes added from the Admin Dashboard will appear here.
            </p>
          </div>
        ) : (
          <div className="arsenal-grid">
            {boxes.map((box, idx) => {
              const items = Array.isArray(box.items)
                ? box.items
                : parseTechList(box.items, []);

              return (
                <motion.div
                  key={box.id || `${box.title}-${idx}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.16 }}
                  transition={{
                    duration: 0.52,
                    delay: (idx % 6) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltCard as="article" className="arsenal-card glass-panel" maxTilt={5}>
                    <div className="arsenal-card-head">
                      <span className="arsenal-card-icon" aria-hidden="true">
                        <i className={box.icon || 'fa-solid fa-layer-group'} />
                      </span>
                      <h3 className="arsenal-card-title">{box.title}</h3>
                    </div>

                    <div className="arsenal-pills-grid">
                      {items.map((item, itemIdx) => {
                        const meta = getTechMeta(item);
                        return (
                          <div key={`${item}-${itemIdx}`} className="arsenal-pill">
                            <i
                              className={meta.icon}
                              style={{ color: meta.color }}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </div>
                        );
                      })}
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
