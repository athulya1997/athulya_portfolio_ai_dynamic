import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { gsap, usePrefersReducedMotion } from '../hooks/useScrollEffects';
import SplitText from './SplitText';
import TiltCard from './TiltCard';
import { DEFAULT_SECTION_HEADINGS } from '../data/sectionHeadings';

export default function Experience({ experiences, headings = {} }) {
  const sectionRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const framerReduced = useReducedMotion();
  const h = { ...DEFAULT_SECTION_HEADINGS, ...headings };

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-spine-progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section className="experience-section" id="experience" ref={sectionRef}>
      <div className="container">
        <div className="section-header-center">
          <div className="section-kicker-row center">
            <span className="kicker-line" aria-hidden="true" />
            <span className="kicker-text">{h.experienceKicker}</span>
            <span className="kicker-line" aria-hidden="true" />
          </div>
          <SplitText
            text={h.experienceTitle}
            as="h2"
            className="section-display-heading center"
            gradientLastWord
          />
        </div>

        <div className="timeline-container">
          <div className="timeline-spine" aria-hidden="true">
            <div className="timeline-spine-progress" />
          </div>

          <div className="timeline-items">
            {experiences.map((exp, idx) => {
              const isEducation = exp.kind === 'education';
              const isRight = idx % 2 === 1;

              return (
                <motion.div
                  key={exp.id}
                  className={`timeline-item ${isRight ? 'is-right' : 'is-left'} ${
                    isEducation ? 'is-education' : 'is-work'
                  }`}
                  initial={
                    framerReduced
                      ? false
                      : { opacity: 0, x: isRight ? 36 : -36, y: 12 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="timeline-node" aria-hidden="true">
                    <span className="timeline-node-ping" />
                    <i
                      className={`fa-solid ${
                        isEducation ? 'fa-graduation-cap' : 'fa-briefcase'
                      }`}
                    />
                  </div>

                  <TiltCard className="timeline-card glass-panel" maxTilt={4}>
                    <div className="timeline-card-top">
                      <span className="exp-period-pill">{exp.period}</span>
                      <span className={`exp-kind-badge ${isEducation ? 'edu' : 'work'}`}>
                        {isEducation ? 'Education' : 'Experience'}
                      </span>
                    </div>
                    <h3 className="exp-card-title">{exp.title}</h3>
                    <p className="exp-card-org">
                      <i className="fa-solid fa-building-columns" aria-hidden="true" />
                      <span>{exp.organization}</span>
                    </p>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
