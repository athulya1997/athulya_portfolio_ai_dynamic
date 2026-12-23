import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SplitText from './SplitText';
import TiltCard from './TiltCard';
import { DEFAULT_SECTION_HEADINGS } from '../data/sectionHeadings';

export default function FreelanceWork({ carouselItems, showcaseItems, headings = {}, onSelectWork }) {
  const prefersReducedMotion = useReducedMotion();
  const marqueeTrack = [...carouselItems, ...carouselItems, ...carouselItems, ...carouselItems];
  const h = { ...DEFAULT_SECTION_HEADINGS, ...headings };

  return (
    <section className="freelance-section" id="freelance">
      <div className="container">
        <div className="section-header-center">
          <div className="section-kicker-row center">
            <span className="kicker-line" aria-hidden="true" />
            <span className="kicker-text">{h.freelanceKicker}</span>
            <span className="kicker-line" aria-hidden="true" />
          </div>
          <SplitText
            text={h.freelanceTitle}
            as="h2"
            className="section-display-heading center"
            gradientLastWord
          />
        </div>
      </div>

      {/* Infinite Horizontal Logo Marquee */}
      <div className="freelance-marquee-shell" aria-label="Freelance Collaborations">
        <div className="marquee-fade-left" aria-hidden="true" />
        <div className="marquee-fade-right" aria-hidden="true" />

        <div className="freelance-marquee-track">
          {marqueeTrack.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              data-cursor="view"
              className={`marquee-logo-card${item.darkBgWhite ? ' freelance-slide--dark-white' : ''
                }`}
              onClick={() =>
                onSelectWork({
                  img: item.image,
                  title: item.title,
                  url: item.projectUrl,
                  sourceCodeUrl: item.sourceCodeUrl,
                  adminUrl: item.adminUrl,
                  description: item.description,
                  highlights: item.highlights,
                  techStack: item.techStack,
                  darkBgWhite: Boolean(item.darkBgWhite),
                })
              }
              aria-label={`Preview ${item.title}`}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <span className="marquee-card-label">{item.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Agency Project Preview Gallery */}
      <div className="container">
        <div className="freelance-showcase-grid">
          {showcaseItems.map((sc, idx) => (
            <motion.div
              key={sc.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <TiltCard
                className="showcase-device-card glass-panel"
                maxTilt={5}
                data-cursor="view"
                role="button"
                tabIndex={0}
                aria-label={`View ${sc.title}`}
                onClick={() =>
                  onSelectWork({
                    img: sc.image,
                    title: sc.title,
                    url: sc.projectUrl,
                    sourceCodeUrl: sc.sourceCodeUrl,
                    adminUrl: sc.adminUrl,
                    description: sc.description,
                    highlights: sc.highlights,
                    techStack: sc.techStack,
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectWork({
                      img: sc.image,
                      title: sc.title,
                      url: sc.projectUrl,
                      sourceCodeUrl: sc.sourceCodeUrl,
                      adminUrl: sc.adminUrl,
                      description: sc.description,
                      highlights: sc.highlights,
                      techStack: sc.techStack,
                    });
                  }
                }}
              >
                <div className="showcase-frame">
                  <img src={sc.image} alt={sc.title} loading="lazy" />
                  <div className="showcase-hover-bar">
                    <span>{sc.title}</span>
                    <i className="fa-solid fa-expand" aria-hidden="true" />
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
