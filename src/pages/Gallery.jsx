import React from 'react';
import { motion } from 'motion/react';
import { Expand } from 'lucide-react';
import { gallery } from '../data/content.js';
import { booking } from '../data/site.js';
import { Reveal, ease } from '../components/Motion.jsx';
import { PageHero, Rich, Button } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';
import { useLightbox } from '../components/Lightbox.jsx';

export default function Gallery() {
  const [lightbox, openAt] = useLightbox(gallery.images);
  return (
    <>
      <PageHero h1={gallery.h1} h2={gallery.h2} image={gallery.hero} />
      <section className="gallery">
        <div className="container">
          <div className="gallery__intro">
            <Reveal><p className="gallery__lead"><Rich text={gallery.p1} /></p></Reveal>
            <Reveal delay={0.1} className="gallery__side">
              <p>{gallery.p2}</p>
              <Button href={booking}>Book Now</Button>
            </Reveal>
          </div>
          <div className="masonry">
            {gallery.images.map((im, i) => (
              <motion.button key={im.k} className="masonry__item" onClick={() => openAt(i)} aria-label={`Open photo: ${im.alt}`}
                initial={{ opacity: 0, y: 50, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9, ease, delay: (i % 3) * 0.08 }}>
                <Img k={im.k} alt={im.alt} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" />
                <span className="masonry__zoom" aria-hidden="true"><Expand size={18} /></span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
      {lightbox}
    </>
  );
}
