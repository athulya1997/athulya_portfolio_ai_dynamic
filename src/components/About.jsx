import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { gsap, usePrefersReducedMotion } from '../hooks/useScrollEffects';
import AnimatedCounter from './AnimatedCounter';
import MagneticButton from './MagneticButton';
import SplitText from './SplitText';
import TiltCard from './TiltCard';
import {
  DEFAULT_ABOUT_FLOAT_ICONS,
  DEFAULT_ABOUT_STACK,
  getTechMeta,
  parseTechList,
} from '../data/techStackCatalog';

export default function About({ profile, onOpenCv }) {
  const sectionRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const framerReduced = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.to('.about-parallax-target', {
        y: -28,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.1,
        },
      });

      gsap.to('.about-float-icon', {
        y: -10,
        duration: 2.6,
        ease: 'sine.inOut',
        stagger: 0.4,
        repeat: -1,
        yoyo: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-asymmetric-grid">
          {/* Left Column: Text, CTA, Counters */}
          <div className="about-left-col">
            <motion.div
              className="section-kicker-row"
              initial={framerReduced ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <span className="kicker-line" aria-hidden="true" />
              <span className="kicker-text">{profile.aboutTagline}</span>
            </motion.div>

            <SplitText
              text={profile.aboutTitle}
              as="h3"
              className="section-display-heading"
              gradientLastWord
            />

            <motion.div
              className="about-bio-card glass-panel"
              initial={framerReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="about-paragraph">
                  {paragraph}
                </p>
              ))}
            </motion.div>

            <div className="about-actions-row">
              <MagneticButton
                as="a"
                href={profile.whatsappUrl || '#contact'}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-glow"
              >
                <span>Hire Me!</span>
                <i className="fa-solid fa-bolt" aria-hidden="true" />
              </MagneticButton>

              {profile.cvUrl ? (
                <MagneticButton
                  as="a"
                  href={profile.cvUrl}
                  download={profile.cvFileName || 'Athulya-T-CV.pdf'}
                  className="btn-gradient-border"
                >
                  <span>Download CV</span>
                  <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
                </MagneticButton>
              ) : (
                <MagneticButton
                  as="button"
                  type="button"
                  onClick={onOpenCv}
                  className="btn-gradient-border"
                >
                  <span>Download CV</span>
                  <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                </MagneticButton>
              )}
            </div>

            <div className="about-stats-bento">
              <TiltCard className="about-stat-tile" maxTilt={7}>
                <div className="about-stat-num">
                  <AnimatedCounter value={profile.yearsExperience} />
                </div>
                <div className="about-stat-label">
                  YEARS OF
                  <br />
                  EXPERIENCE
                </div>
              </TiltCard>

              <TiltCard className="about-stat-tile" maxTilt={7}>
                <div className="about-stat-num">
                  <AnimatedCounter value={profile.clientsCountValue} />
                </div>
                <div className="about-stat-label">{profile.clientsCountLabel}</div>
              </TiltCard>

              <TiltCard className="about-stat-tile" maxTilt={7}>
                <div className="about-stat-num">
                  <AnimatedCounter value={profile.customBuildValue} />
                </div>
                <div className="about-stat-label">{profile.customBuildLabel}</div>
              </TiltCard>
            </div>
          </div>

          {/* Right Column: Parallax Developer Frame + Floating Icons + Follow Bar */}
          <div className="about-right-col">
            <div className="about-portrait-stage about-parallax-target">
              <div className="about-frame-glow" aria-hidden="true" />
              <div className="about-frame-border">
                <img src={profile.aboutPortrait} alt={profile.heroName} />
              </div>

              {parseTechList(profile.aboutFloatIcons, DEFAULT_ABOUT_FLOAT_ICONS).map(
                (iconLabel, idx) => {
                  const meta = getTechMeta(iconLabel);
                  return (
                    <div
                      key={`${iconLabel}-${idx}`}
                      className={`about-float-icon af-slot-${idx % 8}`}
                      title={meta.label}
                      aria-hidden="true"
                    >
                      <i className={meta.icon} style={{ color: meta.color }} />
                    </div>
                  );
                }
              )}

              <div className="about-stack-chip glass-panel" aria-hidden="true">
                <span className="pulse-dot" />
                <span>
                  {parseTechList(profile.aboutStackTags, DEFAULT_ABOUT_STACK).join(' · ')}
                </span>
              </div>
            </div>

            <div className="follow-bar-glass glass-panel">
              <span className="follow-label">CHECK &amp; FOLLOW ME</span>
              <span className="follow-divider" aria-hidden="true" />
              <div className="social-circles">
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-circle"
                    aria-label="LinkedIn"
                  >
                    <i className="fa-brands fa-linkedin" />
                  </a>
                )}
                {profile.whatsappUrl && (
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-circle"
                    aria-label="WhatsApp"
                  >
                    <i className="fa-brands fa-whatsapp" />
                  </a>
                )}
                <a
                  href={profile.behanceUrl || undefined}
                  target={profile.behanceUrl ? '_blank' : undefined}
                  rel={profile.behanceUrl ? 'noopener noreferrer' : undefined}
                  className="social-circle"
                  aria-label="Behance"
                >
                  <i className="fa-brands fa-behance" />
                </a>
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-circle"
                    aria-label="GitHub"
                  >
                    <i className="fa-brands fa-github" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
