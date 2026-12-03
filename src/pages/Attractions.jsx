import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { attractions } from '../data/content.js';
import { Reveal, Stagger, StaggerItem, SplitText, ClipReveal, Parallax } from '../components/Motion.jsx';
import { PageHero, Rich, Button, Line } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';

export default function Attractions() {
  const a = attractions;
  return (
    <>
      <PageHero h1={a.h1} h2={a.h2} image={a.hero} />
      <section className="attr">
        <div className="container">
          <div className="attr__head">
            <div>
              <Reveal><p className="eyebrow">Day trips from the campground</p></Reveal>
              <SplitText as="h3" text={a.h3} className="display" />
              <Reveal delay={0.15}><Button to="/hickory-grove-camp-rates/">{a.cta}</Button></Reveal>
            </div>
            <div className="attr__photos">
              {a.images.map((im, n) => (
                <ClipReveal key={im.k} delay={n * 0.15} r={24} className={`attr__photo attr__photo--${n}`}>
                  <Parallax speed={0.1 + n * 0.05}><Img k={im.k} alt={im.alt} sizes="(max-width: 900px) 50vw, 25vw" /></Parallax>
                </ClipReveal>
              ))}
            </div>
          </div>

          <Stagger className="attr__list" gap={0.07} amount={0.05}>
            {a.items.map((it, n) => {
              const linked = it.h5.startsWith('[');
              return (
                <StaggerItem key={it.h5} as="article" className={`attr-card ${linked ? 'attr-card--link' : ''}`}>
                  <span className="attr-card__num">{String(n + 1).padStart(2, '0')}</span>
                  <div className="attr-card__body">
                    <span className="attr-card__tag">{it.tag}</span>
                    <h5><Rich text={it.h5} /></h5>
                    <Line text={it.p} />
                  </div>
                  {linked && <ArrowUpRight className="attr-card__arrow" size={22} aria-hidden="true" />}
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>
    </>
  );
}
