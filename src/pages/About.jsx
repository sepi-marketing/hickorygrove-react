import React from 'react';
import { about } from '../data/content.js';
import { booking } from '../data/site.js';
import { Reveal, SplitText, Parallax, ClipReveal } from '../components/Motion.jsx';
import { PageHero, Rich, Button, Rings, Ripple } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';

export default function About() {
  return (
    <>
      <PageHero h1={about.h1} h2={about.h2} image={about.hero} />
      <section className="about">
        <div className="container about__grid">
          <div className="about__media">
            <div className="about__rings"><Rings count={10} /></div>
            <ClipReveal className="about__img about__img--a" from="left"><Parallax speed={0.1}><Img k={about.images[0].k} alt={about.images[0].alt} sizes="(max-width: 760px) 70vw, 30vw" /></Parallax></ClipReveal>
            <ClipReveal className="about__img about__img--b" delay={0.2}><Parallax speed={0.14}><Img k={about.images[1].k} alt={about.images[1].alt} sizes="(max-width: 760px) 70vw, 30vw" /></Parallax></ClipReveal>
          </div>
          <div className="about__copy">
            <Reveal><p className="eyebrow">On the Hennepin Canal</p></Reveal>
            <SplitText as="h2" text={about.sub} className="display" />
            {about.p.map((t, i) => (
              <Reveal key={i} delay={0.1 * i}><p className={i === 0 ? 'about__lead' : ''}><Rich text={t} /></p></Reveal>
            ))}
            <Reveal delay={0.2} className="about__ripple"><Ripple /></Reveal>
            <Reveal delay={0.25}><Button href={booking}>Book Now</Button></Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
