import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ChevronDown, Waves, Truck, Trees, Quote } from 'lucide-react';
import { home, gallery } from '../data/content.js';
import { booking, rvLife } from '../data/site.js';
import { Reveal, Stagger, StaggerItem, SplitText, Parallax, ClipReveal, ScrollWords, CountUp, ease } from '../components/Motion.jsx';
import { Button, SmartLink, Stars, Treeline, Rings, Ripple, Line, ArrowRight, ArrowUpRight } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';
import { site } from '../data/site.js';
import { scrollToId } from '../lib/lenis.js';

function Hero() {
  const h = home.hero;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.35]);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const badgeRot = useTransform(scrollYProgress, [0, 1], [-8, 18]);
  return (
    <section ref={ref} className="hero">
      <motion.div className="hero__media" style={{ scale, y }}>
        <motion.div initial={{ scale: 1.25, filter: 'blur(8px)' }} animate={{ scale: 1, filter: 'blur(0px)' }} transition={{ duration: 2.4, ease }} style={{ height: '100%' }}>
          <Img k={h.image.k} alt={h.image.alt} sizes="100vw" eager cover />
        </motion.div>
      </motion.div>
      <div className="hero__shade" />
      <motion.div className="hero__rings" initial={{ opacity: 0, scale: 0.6, rotate: -30 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 2.2, ease, delay: 0.3 }}>
        <Rings count={11} />
      </motion.div>

      <motion.div className="hero__content container" style={{ y: contentY, opacity: fade }}>
        <motion.div className="hero__logo" initial={{ opacity: 0, y: 30, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.1, ease, delay: 0.35 }}>
          <Img k={site.logo} alt="Hickory Grove Camp logo" eager sizes="180px" />
        </motion.div>
        <motion.div className="hero__rating" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          <Stars label={h.rating} size={18} />
          <span>{h.rating}</span>
        </motion.div>
        <SplitText as="h1" text={h.h1} className="hero__title" immediate delay={0.6} stagger={0.08} />
        <motion.p className="hero__tagline" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 1, ease }}>
          {h.tagline}
        </motion.p>
        <motion.div className="hero__actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, duration: 1, ease }}>
          <Button href={booking}>Book Now</Button>
          <button className="btn btn--ghost" onClick={() => scrollToId('welcome', -40)}>
            <span className="btn__label">Explore the grove</span>
            <span className="btn__icon"><ChevronDown size={18} /></span>
          </button>
        </motion.div>
      </motion.div>

      <motion.a href={rvLife} target="_blank" rel="noopener" className="hero__badge" style={{ rotate: badgeRot }}
        initial={{ opacity: 0, scale: 0.6, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 1.6, duration: 1.1, ease }}>
        <Img k={h.badge.k} alt={h.badge.alt} eager sizes="180px" />
      </motion.a>

      <motion.div className="hero__scroll" style={{ opacity: fade }} aria-hidden="true">
        <span>Scroll</span><i />
      </motion.div>
      <Treeline className="hero__edge" />
    </section>
  );
}

// Seasonal notice (an H2 on the original page) as a gently drifting ticker.
function Notice() {
  return (
    <section className="notice" aria-labelledby="notice-h">
      <div className="notice__track">
        <h2 id="notice-h" className="notice__item">{home.notice}</h2>
        {Array.from({ length: 5 }, (_, i) => <span key={i} className="notice__item" aria-hidden="true">{home.notice}</span>)}
      </div>
    </section>
  );
}

function Intro() {
  const i = home.intro;
  return (
    <section className="intro" id="welcome">
      <div className="container intro__grid">
        <div className="intro__copy">
          <Reveal><p className="eyebrow">Welcome to the grove</p></Reveal>
          <SplitText as="h2" text={i.h2} className="display" />
          <ScrollWords text={i.p[0]} className="intro__lead" />
          <Reveal delay={0.1}><p className="intro__p">{i.p[1]}</p></Reveal>
          <Reveal delay={0.2} className="intro__ripple"><Ripple /><span>Hennepin Canal Parkway Trail System</span></Reveal>
        </div>
        <div className="intro__media">
          <div className="intro__rings"><Rings /></div>
          <ClipReveal className="intro__img intro__img--a"><Parallax speed={0.1}><Img k={i.images[0].k} alt={i.images[0].alt} sizes="(max-width: 760px) 60vw, 26vw" /></Parallax></ClipReveal>
          <ClipReveal className="intro__img intro__img--b" delay={0.2}><Parallax speed={0.16}><Img k={i.images[1].k} alt={i.images[1].alt} sizes="(max-width: 760px) 60vw, 26vw" /></Parallax></ClipReveal>
        </div>
      </div>
    </section>
  );
}

const STATS = [
  { value: 80, suffix: '+', label: 'miles of flat, shaded biking & hiking' },
  { value: 80, suffix: ' ft', label: 'big rigs welcome on pull-through sites' },
  { value: 103, suffix: '', label: 'overnight sites' },
  { value: 2, suffix: ' mi', label: 'north of I‑80' },
];

function Stats() {
  return (
    <section className="stats" aria-label="At a glance">
      <Stagger className="container stats__grid" gap={0.1}>
        {STATS.map((s) => (
          <StaggerItem key={s.label} className="stat">
            <CountUp value={s.value} suffix={s.suffix} className="stat__num" />
            <span className="stat__label">{s.label}</span>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function Stay() {
  const s = home.stay;
  const icons = [Waves, Truck, Trees];
  return (
    <section className="stay">
      <div className="container">
        <div className="stay__head">
          <div>
            <Reveal><p className="eyebrow eyebrow--light">Cabins · RV sites · Seasonal</p></Reveal>
            <SplitText as="h2" text={s.h2} className="display display--light" />
          </div>
          <Reveal className="stay__cabins" delay={0.15}>
            <p className="stay__lead">{s.lead}</p>
            <ul>
              {s.items.map((t) => <Line key={t} as="li" text={t} />)}
            </ul>
          </Reveal>
        </div>

        {/* Stacking cards: each feature pins and the next slides over it. */}
        <div className="stack">
          {home.features.map((f, n) => {
            const Icon = icons[n];
            return (
              <article key={f.h5} className="stack__card" style={{ '--i': n }}>
                <div className="stack__copy">
                  <span className="stack__num">0{n + 1}</span>
                  <span className="stack__icon"><Icon size={26} /></span>
                  <h5>{f.h5}</h5>
                  {f.p && <p>{f.p}</p>}
                  {f.list && f.list.map((t) => <Line key={t} text={t} />)}
                </div>
                <div className="stack__media"><Img k={f.k} alt="" sizes="(max-width: 760px) 100vw, 45vw" cover /></div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yA = useTransform(scrollYProgress, [0, 1], ['30%', '-30%']);
  const yB = useTransform(scrollYProgress, [0, 1], ['-10%', '25%']);
  const rot = useTransform(scrollYProgress, [0, 1], [-6, 6]);
  return (
    <section ref={ref} className="closing">
      <motion.div className="closing__img closing__img--a" style={{ y: yA, rotate: rot }}><Img k={home.sideImages[0].k} alt={home.sideImages[0].alt} sizes="30vw" /></motion.div>
      <motion.div className="closing__img closing__img--b" style={{ y: yB }}><Img k={home.sideImages[1].k} alt={home.sideImages[1].alt} sizes="30vw" /></motion.div>
      <div className="container closing__inner">
        <Quote className="closing__mark" size={46} />
        <ScrollWords text={home.closing} className="closing__text" />
      </div>
    </section>
  );
}

function Explore() {
  const e = home.explore;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  return (
    <section ref={ref} className="explore">
      <motion.div className="explore__bg" style={{ y: bgY }}><Img k={e.bg} alt="" sizes="100vw" cover /></motion.div>
      <div className="explore__shade" />
      <div className="container">
        <div className="explore__head">
          <Reveal><p className="eyebrow eyebrow--light">Plan your stay</p></Reveal>
          <SplitText as="h2" text={e.h2} className="display display--light display--caps" />
        </div>
        <ClipReveal className="explore__feature" r={28}>
          <Parallax speed={0.08}><Img k={e.image.k} alt={e.image.alt} sizes="(max-width: 1000px) 100vw, 1200px" /></Parallax>
        </ClipReveal>
        <Stagger className="explore__cards" gap={0.12}>
          {e.cards.map((c) => (
            <StaggerItem key={c.h2}>
              <SmartLink to={c.to} className="xcard">
                <span className="xcard__media"><Img k={c.k} alt={c.alt} sizes="(max-width: 760px) 100vw, 33vw" cover /></span>
                <span className="xcard__body">
                  <h2>{c.h2}</h2>
                  <span className="xcard__more">{c.more} {/^https?:/.test(c.to) ? <ArrowUpRight size={16} /> : <ArrowRight size={16} />}</span>
                </span>
              </SmartLink>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

// Pinned horizontal photo strip driven by vertical scroll (the sharpest photos of the site).
const STRIP = ['849ca1a94931a20b.jpg', '7d4d738e4bfa745a.jpg', 'e70e05c7a45e71f2.jpg', 'b646c3dc937843c9.webp', '7a964abbe236065b.jpg', '7c2974e0605763e7.jpg', 'f12fe5abd7f064fc.jpg', '467d169e38c3084e.jpg', '2ab57a837a7c18eb.jpg', '472d4533c9d40319.jpg'];
const EXTRA_ALT = { 'b646c3dc937843c9.webp': 'Campers gathered at a decorated campsite', 'f12fe5abd7f064fc.jpg': 'Aerial view of the campground beside the canal' };
function Strip() {
  const ref = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const measure = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const x = useTransform(smooth, [0, 1], [0, -dist]);
  const photos = STRIP.map((k) => ({ k, alt: gallery.images.find((g) => g.k === k)?.alt || EXTRA_ALT[k] }));
  return (
    <section ref={ref} className="strip" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="strip__sticky">
        <div className="container strip__head">
          <div>
            <p className="eyebrow">A look around</p>
            <p className="strip__title">Shady sites, open lawns <em>&amp; canal-side trails.</em></p>
          </div>
          <SmartLink to="/gallery/" className="link-arrow">View the gallery <ArrowRight size={16} /></SmartLink>
        </div>
        <motion.div ref={track} className="strip__track" style={{ x }}>
          {photos.map((p, n) => (
            <figure key={p.k} className={`strip__item strip__item--${n % 3}`}>
              <Img k={p.k} alt={p.alt} sizes="(max-width: 760px) 70vw, 30vw" cover />
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Reviews() {
  const r = home.reviews;
  return (
    <section className="reviews">
      <div className="container">
        <div className="reviews__head">
          <Reveal><Stars size={22} /></Reveal>
          <SplitText as="h2" text={r.h2} className="display display--center" />
        </div>
        <Stagger className="reviews__grid" gap={0.14}>
          {r.items.map((it) => (
            <StaggerItem key={it.name} as="article" className="review">
              <Quote className="review__mark" size={34} />
              <span className="review__title">{it.title}</span>
              <div className="review__text">{it.text.map((t) => <p key={t.slice(0, 20)}>{t}</p>)}</div>
              <footer className="review__by">
                <span className="review__avatar">
                  {it.k ? <Img k={it.k} alt={it.name} sizes="64px" cover /> : <span aria-hidden="true">{it.name.split(' ').map((w) => w[0]).join('')}</span>}
                </span>
                <span>
                  <span className="review__name">{it.name}</span>
                  <Stars size={13} />
                </span>
              </footer>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Notice />
      <Intro />
      <Stats />
      <Stay />
      <Closing />
      <Explore />
      <Strip />
      <Reviews />
    </>
  );
}
