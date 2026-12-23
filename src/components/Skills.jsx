import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';
import SplitText from './SplitText';
import TiltCard from './TiltCard';
import { DEFAULT_SECTION_HEADINGS } from '../data/sectionHeadings';

const RING_RADIUS = 46;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function Skills({ skills, headings = {} }) {
  const prefersReducedMotion = useReducedMotion();
  const h = { ...DEFAULT_SECTION_HEADINGS, ...headings };

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="section-header-center">
          <div className="section-kicker-row center">
            <span className="kicker-line" aria-hidden="true" />
            <span className="kicker-text">{h.skillsKicker}</span>
            <span className="kicker-line" aria-hidden="true" />
          </div>
          <SplitText
            text={h.skillsTitle}
            as="h2"
            className="section-display-heading center"
            gradientLastWord
          />
        </div>

        <div className="skills-bento-grid">
          {skills.map((skill, idx) => {
            const dashOffset =
              RING_CIRCUMFERENCE - (RING_CIRCUMFERENCE * skill.percentage) / 100;
            const gradId = `skill-ring-grad-${skill.id}`;

            return (
              <motion.div
                key={skill.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard className="skill-dashboard-card glass-panel" maxTilt={7}>
                  <div className="skill-ring-wrap">
                    <svg className="skill-ring-svg" viewBox="0 0 112 112" aria-hidden="true">
                      <defs>
                        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="var(--accent-blue)" />
                          <stop offset="50%" stopColor="var(--accent-purple)" />
                          <stop offset="100%" stopColor="var(--accent-cyan)" />
                        </linearGradient>
                      </defs>
                      <circle
                        className="skill-ring-track"
                        cx="56"
                        cy="56"
                        r={RING_RADIUS}
                      />
                      <motion.circle
                        className="skill-ring-progress"
                        cx="56"
                        cy="56"
                        r={RING_RADIUS}
                        stroke={`url(#${gradId})`}
                        strokeDasharray={RING_CIRCUMFERENCE}
                        initial={
                          prefersReducedMotion
                            ? { strokeDashoffset: dashOffset }
                            : { strokeDashoffset: RING_CIRCUMFERENCE }
                        }
                        whileInView={{ strokeDashoffset: dashOffset }}
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{
                          duration: 1.25,
                          delay: 0.15 + idx * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </svg>

                    <div className="skill-ring-icon">
                      <img src={skill.icon} alt={skill.name} loading="lazy" />
                    </div>
                  </div>

                  <div className="skill-meta">
                    <div className="skill-percent-badge">
                      <AnimatedCounter value={`${skill.percentage}%`} />
                    </div>
                    <h3 className="skill-title">{skill.name}</h3>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
