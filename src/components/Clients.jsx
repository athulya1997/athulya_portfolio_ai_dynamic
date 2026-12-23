import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SplitText from './SplitText';
import { DEFAULT_SECTION_HEADINGS } from '../data/sectionHeadings';

export default function Clients({ clients, headings = {} }) {
  const prefersReducedMotion = useReducedMotion();
  const h = { ...DEFAULT_SECTION_HEADINGS, ...headings };

  return (
    <section className="clients-section" id="clients">
      <div className="container">
        <div className="section-header-center">
          <div className="section-kicker-row center">
            <span className="kicker-line" aria-hidden="true" />
            <span className="kicker-text">{h.clientsKicker}</span>
            <span className="kicker-line" aria-hidden="true" />
          </div>
          <SplitText
            text={h.clientsTitle}
            as="h2"
            className="section-display-heading center"
            gradientLastWord
          />
        </div>

        <div className="clients-glass-grid">
          {clients.map((client, idx) => (
            <motion.div
              key={client.id}
              className="client-glass-card"
              title={client.name}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: (idx % 6) * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="client-logo-well">
                <img src={client.logo} alt={client.name} loading="lazy" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
