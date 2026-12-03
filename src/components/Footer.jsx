import React from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Phone, Mail, Navigation } from 'lucide-react';
import { site, nav, contact, footer, booking } from '../data/site.js';
import { Reveal, Stagger, StaggerItem, SplitText } from './Motion.jsx';
import { Button, Treeline, Rings, Facebook } from './Bits.jsx';
import Img from './Img.jsx';

// Original footer: three icon boxes (H3 "Call Us" / "Email Us" / "Get Direction"), social icons,
// the copyright line and a Book Now button.
const boxes = [
  { Icon: Phone, h3: footer.call, sub: contact.phone, href: contact.phoneHref },
  { Icon: Mail, h3: footer.email, sub: contact.email, href: `mailto:${contact.email}` },
  { Icon: Navigation, h3: footer.directions, sub: footer.directionsSub, href: contact.directions, external: true },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <Treeline className="site-footer__edge" />
      <motion.div className="site-footer__rings" initial={{ rotate: -20, opacity: 0 }} whileInView={{ rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 2 }}>
        <Rings count={12} />
      </motion.div>
      <div className="container">
        <div className="footer-cta">
          <Reveal><p className="eyebrow eyebrow--light">Sheffield, Illinois · Just 2 miles north of I‑80</p></Reveal>
          <SplitText as="p" text={'Hickory Grove\nfeels like home.'} className="footer-cta__title" />
          <Reveal delay={0.2}><Button href={booking}>Book Now</Button></Reveal>
        </div>

        <Stagger className="footer-boxes">
          {boxes.map(({ Icon, h3, sub, href, external }) => (
            <StaggerItem key={h3}>
              <a className="footer-box" href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
                <span className="footer-box__icon"><Icon size={22} /></span>
                <span>
                  <h3>{h3}</h3>
                  <p>{sub.includes('@') ? <>{sub.split('@')[0]}<wbr />@{sub.split('@')[1]}</> : sub}</p>
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="footer-grid">
          <Link to="/" className="footer-brand" aria-label={`${site.name} – home`}>
            <span className="footer-brand__logo"><Img k={site.logo} alt="Hickory Grove Camp logo" sizes="96px" /></span>
            <span><strong>{site.long}</strong><small>{contact.address}</small></span>
          </Link>
          <nav className="footer-nav" aria-label="Footer">
            {nav.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
          </nav>
          <div className="footer-social">
            <a href={contact.facebook} target="_blank" rel="noopener" aria-label="Facebook"><Facebook size={18} /></a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
