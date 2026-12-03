import React, { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, ArrowRight, Star } from 'lucide-react';
import Img from './Img.jsx';
import { ease, SplitText } from './Motion.jsx';

const isExternal = (href) => /^(https?:|mailto:|tel:)/.test(href);

// Internal routes use the router; everything else is a normal anchor (web links open in a new tab).
export function SmartLink({ to, href, children, ...rest }) {
  const target = to || href;
  if (!isExternal(target)) return <Link to={target} {...rest}>{children}</Link>;
  const blank = /^https?:/.test(target);
  return <a href={target} {...(blank ? { target: '_blank', rel: 'noopener' } : {})} {...rest}>{children}</a>;
}

// Renders verbatim copy with [text](href) links and *emphasis* (the original's asterisk notes stay visible).
export function Rich({ text }) {
  const out = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0, m, i = 0;
  const s = String(text);
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    out.push(<SmartLink key={i++} to={m[2]} className="inline-link">{m[1]}</SmartLink>);
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return <>{out}</>;
}

// A verbatim line of copy. The original's leading "– " list dashes stay in the text but are styled as a
// bullet marker; lines wrapped in *asterisks* (the original's notes) get a note style.
export function Line({ text, as: T = 'p', className = '' }) {
  const s = String(text);
  const dash = s.match(/^([–-])\s?/);
  const note = /^\*.*\*$/.test(s.trim());
  return (
    <T className={`line ${dash ? 'line--dash' : ''} ${note ? 'line--note' : ''} ${className}`}>
      {dash && <span className="line__dash">{dash[0]}</span>}
      <Rich text={dash ? s.slice(dash[0].length) : s} />
    </T>
  );
}

// Plain text of a Rich string (for labels / keys).
export const plain = (text) => String(text).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

export function Button({ to, href, children, variant = 'primary', icon = true, className = '', ...rest }) {
  const target = to || href;
  const Icon = isExternal(target) ? ArrowUpRight : ArrowRight;
  return (
    <SmartLink to={target} className={`btn btn--${variant} ${className}`} {...rest}>
      <span className="btn__label">{children}</span>
      {icon && <span className="btn__icon"><Icon size={18} strokeWidth={2.2} /></span>}
    </SmartLink>
  );
}

export function Stars({ label = 'Rated 5 out of 5', size = 16, className = '' }) {
  return (
    <span className={`stars ${className}`} role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <motion.span key={i} initial={{ opacity: 0, scale: 0.3, rotate: -40 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.08 * i, duration: 0.6, ease }}>
          <Star size={size} fill="currentColor" strokeWidth={0} />
        </motion.span>
      ))}
    </span>
  );
}

// Deciduous tree-line silhouette (the "grove") used as a section edge.
export function Treeline({ className = '' }) {
  return (
    <svg className={`treeline ${className}`} viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 140V96c18-4 30-22 52-22 14 0 22 10 34 10 10-18 30-34 54-34 26 0 40 20 46 36 12-8 22-12 36-12 22 0 34 16 40 28 10-16 26-30 50-30 30 0 46 24 50 44 10-6 20-10 32-10 20 0 32 12 38 24 14-24 38-44 70-44 34 0 56 24 62 50 10-8 22-12 36-12 24 0 38 16 44 30 12-14 28-24 48-24 26 0 42 18 48 36 12-12 26-20 44-20 28 0 46 20 52 40 8-10 20-16 34-16 22 0 36 14 42 30 14-20 34-34 60-34 30 0 52 22 58 46 10-6 20-8 30-8 20 0 34 12 40 26 12-16 30-28 52-28 28 0 46 20 52 40 10-8 22-12 34-12 20 0 32 12 36 24 12-10 24-16 40-16 18 0 30 10 36 22 10-8 20-12 32-12V140z" />
    </svg>
  );
}

// Concentric "tree ring" lines — a hickory cross-section (decorative).
export function Rings({ className = '', count = 9 }) {
  return (
    <svg className={`rings ${className}`} viewBox="0 0 400 400" aria-hidden="true">
      {/* Growth rings are slightly eccentric, like a real hickory cross-section. */}
      {Array.from({ length: count }, (_, i) => (
        <ellipse key={i} cx={200 + i * 1.8} cy={200 - i * 1.2} rx={14 + i * 21} ry={13 + i * 20} transform={`rotate(${i * 7} 200 200)`} />
      ))}
    </svg>
  );
}

// Gentle canal ripple line.
export function Ripple({ className = '' }) {
  return (
    <svg className={`ripple ${className}`} viewBox="0 0 240 16" aria-hidden="true">
      <path d="M0 8c20 0 20-6 40-6s20 12 40 12 20-12 40-12 20 12 40 12 20-12 40-12 20 6 40 6" />
    </svg>
  );
}

// Inner-page hero: parallax aerial photo, the page's H1 (theme title on the original) and its lead H2.
export function PageHero({ h1, h2, image, eyebrow = 'Sheffield, Illinois', children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const ringRot = useTransform(scrollYProgress, [0, 1], [0, 40]);
  return (
    <section ref={ref} className="page-hero">
      <motion.div className="page-hero__media" style={{ y, scale }}>
        <Img k={image.k} alt={image.alt} sizes="100vw" eager cover />
      </motion.div>
      <div className="page-hero__shade" />
      <motion.div className="page-hero__rings" style={{ rotate: ringRot }}><Rings /></motion.div>
      <motion.div className="page-hero__content container" style={{ opacity: fade }}>
        <motion.p className="eyebrow eyebrow--light" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8, ease }}>{eyebrow}</motion.p>
        <SplitText as="h1" text={h1} className="page-hero__title" immediate delay={0.45} />
        {h2 && (
          <motion.h2 className="page-hero__lead" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 1, ease }}>
            {h2}
          </motion.h2>
        )}
        {children}
      </motion.div>
      <Treeline className="page-hero__edge" />
    </section>
  );
}

export function Eyebrow({ children, light, className = '' }) {
  return <p className={`eyebrow ${light ? 'eyebrow--light' : ''} ${className}`}>{children}</p>;
}

// Brand icons (lucide-react 1.x has none).
export function Facebook({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V10.5H7.8v3h2.6V21h3.1z" />
    </svg>
  );
}

export { ArrowRight, ArrowUpRight };
