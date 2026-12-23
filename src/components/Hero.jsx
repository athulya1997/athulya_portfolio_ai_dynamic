import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { gsap, usePrefersReducedMotion } from '../hooks/useScrollEffects';
import AnimatedCounter from './AnimatedCounter';
import MagneticButton from './MagneticButton';
import SplitText from './SplitText';
import TiltCard from './TiltCard';
import { DEFAULT_HERO_TECH_CHIPS, getTechMeta, parseTechList } from '../data/techStackCatalog';

export default function Hero({ profile, onOpenCv }) {
  const heroRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const framerReduced = useReducedMotion();
  const floatingTech = parseTechList(profile.heroTechChips, DEFAULT_HERO_TECH_CHIPS).map(
    (label, idx) => ({
      ...getTechMeta(label),
      slotClass: `ft-slot-${idx % 10}`,
    })
  );
  const heroSubRoles = String(profile.heroSubtitleRoles ?? '')
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.to('.hero-float-chip', {
        y: -12,
        duration: 2.8,
        ease: 'sine.inOut',
        stagger: { each: 0.35, from: 'random' },
        repeat: -1,
        yoyo: true,
      });

      gsap.to('.hero-avatar-stage', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section className="hero-section" ref={heroRef}>
      <div className="container hero-container">
        {/* Top oversized futuristic designation */}
        <div className="hero-headline-block">
          <motion.div
            className="hero-eyebrow-row"
            initial={framerReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="hero-code-tag">
              <code>&lt;dev&gt; {profile.heroName} &lt;/dev&gt;</code>
            </span>
          </motion.div>

          <SplitText
            text={profile.heroTitle}
            as="h1"
            className="hero-display-title"
            delay={0.08}
            stagger={0.09}
            gradientLastWord
            immediate
          />

          {heroSubRoles.length > 0 && (
            <motion.p
              className="hero-subroles-line"
              initial={framerReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
            >
              {heroSubRoles.map((role, idx) => (
                <React.Fragment key={`${role}-${idx}`}>
                  {idx > 0 && (
                    <span className="hero-subrole-sep" aria-hidden="true">
                      |
                    </span>
                  )}
                  <span>{role}</span>
                </React.Fragment>
              ))}
            </motion.p>
          )}
        </div>

        {/* Asymmetric two-column hero grid */}
        <div className="hero-asymmetric-grid">
          {/* Left: Intro, CTA buttons, Social links, Glass Stats */}
          <motion.div
            className="hero-intro-col"
            initial={framerReduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-identity-row">
              <span className="hero-name-badge">{profile.heroName}</span>
              <span className="hero-location-chip">
                <i className="fa-solid fa-location-dot" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            </div>

            <p className="hero-bio-lead">{profile.heroBio}</p>

            <div className="hero-actions-row">
              <MagneticButton as="a" href="#projects" className="btn-primary-glow">
                <span>Explore My Work</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={profile.whatsappUrl || '#contact'}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient-border"
              >
                <span>Let&apos;s Talk</span>
                <i className="fa-solid fa-paper-plane" aria-hidden="true" />
              </MagneticButton>

              {profile.cvUrl ? (
                <MagneticButton
                  as="a"
                  href={profile.cvUrl}
                  download={profile.cvFileName || 'Athulya-T-CV.pdf'}
                  className="btn-glass-ghost"
                >
                  <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
                  <span>Download CV</span>
                </MagneticButton>
              ) : (
                <MagneticButton as="button" type="button" onClick={onOpenCv} className="btn-glass-ghost">
                  <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
                  <span>Download CV</span>
                </MagneticButton>
              )}
            </div>

            <div className="hero-stats-grid">
              <TiltCard className="hero-stat-glass" maxTilt={8}>
                <div className="stat-icon-badge" aria-hidden="true">
                  <i className="fa-solid fa-terminal" />
                </div>
                <div className="stat-content">
                  <div className="counter-num">
                    <AnimatedCounter value={profile.yearsExperience} />
                  </div>
                  <div className="counter-label">YEARS OF EXPERIENCE</div>
                </div>
              </TiltCard>

              <TiltCard className="hero-stat-glass" maxTilt={8}>
                <div className="stat-icon-badge cyan" aria-hidden="true">
                  <i className="fa-solid fa-rocket" />
                </div>
                <div className="stat-content">
                  <div className="counter-num">
                    <AnimatedCounter value={profile.projectsDoneValue} />
                  </div>
                  <div className="counter-label">{profile.projectsDoneLabel}</div>
                </div>
              </TiltCard>
            </div>

            <div className="hero-social-strip">
              <span className="hero-social-label">CONNECT</span>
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
                    aria-label="Link"
                  >
                    <i className="fa-solid fa-link" />
                  </a>
                )}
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
          </motion.div>

          {/* Right: Futuristic circular/asymmetrical profile stage + floating tech icons */}
          <motion.div
            className="hero-visual-col"
            initial={framerReduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-avatar-stage">
              <div className="hero-halo-glow" aria-hidden="true" />
              <div className="hero-orbit-ring-outer" aria-hidden="true" />
              <div className="hero-gradient-ring" aria-hidden="true" />

              <div className="hero-avatar-frame">
                <img src={profile.heroAvatar} alt={profile.heroName} />
              </div>

              {floatingTech.map((item) => (
                <div
                  key={item.label}
                  className={`hero-float-chip ${item.slotClass}`}
                  aria-hidden="true"
                >
                  <i className={item.icon} style={{ color: item.color }} />
                  <span>{item.label}</span>
                </div>
              ))}

              <div className="hero-code-card glass-panel" aria-hidden="true">
                <div className="code-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <code>
                  <span className="tk-kw">const</span> role = <span className="tk-str">&quot;Web Dev&quot;</span>;
                </code>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <a href="#intro-strip" className="hero-scroll-indicator" aria-label="Scroll down">
          <span className="scroll-mouse">
            <span className="scroll-wheel" />
          </span>
          <span className="scroll-text">SCROLL TO EXPLORE</span>
        </a>
      </div>
    </section>
  );
}
