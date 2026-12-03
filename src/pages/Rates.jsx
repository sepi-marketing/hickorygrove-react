import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Tent, Caravan, CalendarDays, CalendarRange, Leaf, House, PawPrint, CalendarCheck } from 'lucide-react';
import { rates } from '../data/content.js';
import { booking } from '../data/site.js';
import { Reveal, Stagger, StaggerItem, SplitText, ClipReveal, Parallax, ease } from '../components/Motion.jsx';
import { PageHero, Button, Line } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';
import { scrollToId } from '../lib/lenis.js';

const ICONS = [Tent, Caravan, CalendarDays, CalendarRange, Leaf];

// Quick-jump chips for the six categories of the original accordion. All categories are shown as cards
// (no hidden accordion panels), so every price is visible at a glance.
function RateTabs() {
  const [active, setActive] = useState(0);
  const all = [...rates.groups.map((g) => g.title), rates.cabins.title];
  // Scroll-spy: highlight the category currently in the middle band of the viewport.
  useEffect(() => {
    const els = all.map((_, i) => document.getElementById(`rate-${i}`)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (hit) setActive(Number(hit.target.id.split('-')[1]));
    }, { rootMargin: '-35% 0px -55% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [all.length]);
  return (
    <nav className="ratetabs" aria-label="Rate categories">
      {all.map((t, i) => (
        <button key={t} aria-current={active === i ? 'true' : undefined} className={`ratetabs__tab ${active === i ? 'is-active' : ''}`}
          onClick={() => { setActive(i); scrollToId(`rate-${i}`, -140); }}>
          {active === i && <motion.span layoutId="ratetab" className="ratetabs__pill" transition={{ duration: 0.5, ease }} />}
          <span>{t}</span>
        </button>
      ))}
    </nav>
  );
}

export default function Rates() {
  const c = rates.cabins;
  return (
    <>
      <PageHero h1={rates.h1} h2={rates.h2} image={rates.hero} />

      <section className="rates-intro">
        <div className="container rates-intro__grid">
          <div>
            <Reveal className="season-pill"><CalendarCheck size={18} /> <h2>{rates.notice}</h2></Reveal>
            <Reveal delay={0.1}><p className="rates-intro__lead">{rates.intro}</p></Reveal>
            <Reveal delay={0.2}><Button href={booking}>Book Now</Button></Reveal>
          </div>
          <ClipReveal className="rates-intro__img" from="right" r={26}>
            <Parallax speed={0.1}><Img k={rates.image.k} alt={rates.image.alt} sizes="(max-width: 900px) 100vw, 45vw" /></Parallax>
          </ClipReveal>
        </div>
      </section>

      <section className="rates">
        <div className="container">
          <RateTabs />
          <Stagger className="rate-grid" gap={0.1}>
            {rates.groups.map((g, i) => {
              const Icon = ICONS[i];
              return (
                <StaggerItem key={g.title} as="article" className={`rate-card ${i === 1 ? 'rate-card--feature' : ''}`} id={`rate-${i}`}>
                  <div className="rate-card__top">
                    <span className="rate-card__icon"><Icon size={24} /></span>
                    <h3 className="rate-card__title">{g.title.replace('/', '/\u200b')}</h3>
                  </div>
                  <div className="rate-card__price" aria-hidden="true"><strong>{g.price}</strong><span>{g.unit}</span></div>
                  <div className="rate-card__lines">{g.lines.map((t) => <Line key={t} text={t} />)}</div>
                </StaggerItem>
              );
            })}
          </Stagger>

          <div className="cabins" id={`rate-${rates.groups.length}`}>
            <div className="cabins__head">
              <div>
                <Reveal><p className="eyebrow eyebrow--light">Rustic &amp; deluxe</p></Reveal>
                <SplitText as="h3" text={c.title} className="display display--light" />
              </div>
              <Reveal className="cabins__pets"><PawPrint size={18} /> <p>{c.pets}</p></Reveal>
            </div>
            <div className="cabins__photos">
              {c.images.map((im, n) => (
                <ClipReveal key={im.k} delay={n * 0.12} r={20}><Img k={im.k} alt={im.alt} sizes="(max-width: 760px) 100vw, 33vw" cover /></ClipReveal>
              ))}
            </div>
            <Stagger className="cabin-grid" gap={0.1}>
              {c.items.map((it) => (
                <StaggerItem key={it.name} as="article" className={`cabin ${it.deluxe ? 'cabin--deluxe' : ''}`}>
                  <div className="cabin__head">
                    <House size={20} />
                    <p className="cabin__name">{it.name}</p>
                    <span className="cabin__price" aria-hidden="true">{it.price}<small>/night</small></span>
                  </div>
                  {it.lines.map((t) => <Line key={t} text={t} />)}
                  <Line text={it.linens} />
                  {it.after && <Line text={it.after} className="cabin__after" />}
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal className="cabins__rules">
              {c.rules.map((t) => <p key={t}>{t}</p>)}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
