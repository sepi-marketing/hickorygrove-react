import React from 'react';
import { Clock, CalendarDays, CalendarX, Tent, Users, Flame, House, Gauge, Trash2, Moon, Sparkles, PawPrint, Car, Droplet, ShieldAlert } from 'lucide-react';
import { policies } from '../data/content.js';
import { booking } from '../data/site.js';
import { Reveal, ClipReveal, Parallax } from '../components/Motion.jsx';
import { PageHero, Rich, Button, Line, plain } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';
import { scrollToId } from '../lib/lenis.js';

const ICONS = { clock: Clock, calendar: CalendarDays, calendarx: CalendarX, tent: Tent, users: Users, flame: Flame, home: House, gauge: Gauge, trash: Trash2, moon: Moon, sparkles: Sparkles, paw: PawPrint, car: Car, droplet: Droplet, shield: ShieldAlert };
const slug = (s) => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function Policies() {
  return (
    <>
      <PageHero h1={policies.h1} h2={policies.h2} image={policies.hero} />
      <section className="policies">
        <div className="container policies__grid">
          <aside className="policies__aside">
            <div className="policies__sticky">
              <p className="eyebrow">Good to know</p>
              <nav aria-label="Policies">
                {policies.items.map((it, n) => (
                  <button key={it.h5} className="policies__jump" onClick={() => scrollToId(`p-${slug(it.h5)}`, -120)}>
                    <span>{String(n + 1).padStart(2, '0')}</span>{it.label || it.h5}
                  </button>
                ))}
              </nav>
              <Button href={booking} className="btn--sm">Book Now</Button>
            </div>
          </aside>

          <div className="policies__list">
            {policies.items.map((it, n) => {
              const Icon = ICONS[it.icon];
              return (
                <Reveal key={it.h5} as="article" className="policy" id={`p-${slug(it.h5)}`} y={30} amount={0.25}>
                  <span className="policy__icon"><Icon size={22} /></span>
                  <div>
                    <span className="policy__num">{String(n + 1).padStart(2, '0')}</span>
                    <h5><Rich text={it.h5} /></h5>
                    {it.p.map((t) => <Line key={t} text={t} />)}
                    {it.book && <Button href={booking} variant="dark" className="btn--sm">Book Now</Button>}
                  </div>
                </Reveal>
              );
            })}
            <ClipReveal className="policies__img" r={26}>
              <Parallax speed={0.08}><Img k={policies.image.k} alt={policies.image.alt} sizes="(max-width: 900px) 100vw, 60vw" /></Parallax>
            </ClipReveal>
          </div>
        </div>
      </section>
    </>
  );
}
