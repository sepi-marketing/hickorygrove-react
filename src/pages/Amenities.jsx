import React from 'react';
import { Check } from 'lucide-react';
import { amenities } from '../data/content.js';
import { booking } from '../data/site.js';
import { Reveal, Stagger, StaggerItem, SplitText, ClipReveal, Parallax } from '../components/Motion.jsx';
import { PageHero, Rich, Button, plain } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';

export default function Amenities() {
  const groups = amenities.groups.filter((g) => g.items.length);
  const extra = amenities.groups.find((g) => !g.items.length);
  return (
    <>
      <PageHero h1={amenities.h1} h2={amenities.h2} image={amenities.hero} />
      <section className="amen">
        <div className="container">
          <div className="amen__intro">
            <Reveal><p className="eyebrow">Facilities · Features · Activities</p></Reveal>
            <SplitText as="h2" text={amenities.explore} className="display display--caps" />
          </div>

          {groups.map((g, n) => (
            <article key={plain(g.h2)} className={`amen__row ${n % 2 ? 'amen__row--flip' : ''}`}>
              <div className="amen__media">
                <ClipReveal from={n % 2 ? 'right' : 'left'} r={26}>
                  <Parallax speed={0.1}><Img k={g.k} alt={g.alt} sizes="(max-width: 900px) 100vw, 50vw" /></Parallax>
                </ClipReveal>
                <span className="amen__num" aria-hidden="true">0{n + 1}</span>
              </div>
              <div className="amen__copy">
                <SplitText as="h2" text={g.h2} className="amen__title" />
                <Stagger as="ul" className="checks" gap={0.07}>
                  {g.items.map((t) => (
                    <StaggerItem as="li" key={t} y={18}>
                      <span className="checks__icon"><Check size={16} strokeWidth={3} /></span>
                      <span><Rich text={t} /></span>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </article>
          ))}

          <Reveal className="amen__extra">
            <h2 className="amen__extra-title"><Rich text={extra.h2} /></h2>
            <p className="amen__note"><Rich text={amenities.note} /></p>
            <Button href={booking}>Book Now</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
