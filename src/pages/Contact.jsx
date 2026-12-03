import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin, Phone, Mail, Send, CircleCheck, LoaderCircle, Navigation } from 'lucide-react';
import { contactPage } from '../data/content.js';
import { contact } from '../data/site.js';
import { submitForm, CONTACT_ENDPOINT } from '../lib/forms.js';
import { Reveal, Stagger, StaggerItem, SplitText, ClipReveal, ease } from '../components/Motion.jsx';
import { PageHero, SmartLink } from '../components/Bits.jsx';
import Img from '../components/Img.jsx';

function ContactForm() {
  const f = contactPage.form;
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get('company')) return; // honeypot
    setState('sending'); setError('');
    try {
      const result = await submitForm({ subject: 'Website message – Hickory Grove Camp', data: { Name: fd.get('name'), Email: fd.get('email'), Message: fd.get('message'), company: fd.get('company') } });
      setState(result.via === 'mailto' ? 'idle' : 'sent');
      if (result.via !== 'mailto') form.reset();
    } catch (err) { setError(err.message); setState('idle'); }
  };
  return (
    <form className="form" onSubmit={onSubmit}>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className="field">
        <input maxLength={200} id="cf-name" name="name" type="text" placeholder=" " required autoComplete="name" />
        <label htmlFor="cf-name">{f.name}</label>
      </div>
      <div className="field">
        <input maxLength={254} id="cf-email" name="email" type="email" placeholder=" " required autoComplete="email" />
        <label htmlFor="cf-email">{f.email}</label>
      </div>
      <div className="field">
        <textarea maxLength={10000} id="cf-message" name="message" rows={5} placeholder=" " required />
        <label htmlFor="cf-message">{f.message}</label>
      </div>
      <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
        <span className="btn__label">{f.submit}</span>
        <span className="btn__icon">{state === 'sending' ? <LoaderCircle size={18} className="spin" /> : <Send size={18} />}</span>
      </button>
      {!CONTACT_ENDPOINT && <p className="form__note">Sending opens your email app with the message ready to go to {contact.email}.</p>}
      {error && <p className="form__error" role="alert">{error}</p>}
      <AnimatePresence>
        {state === 'sent' && (
          <motion.p className="form__ok" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ ease }}>
            <CircleCheck size={18} /> Thank you — we’ll be in touch soon.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

export default function Contact() {
  const c = contactPage;
  const [mapOn, setMapOn] = useState(false);
  const boxes = [
    { Icon: MapPin, h6: c.labels.address, value: contact.address, href: contact.addressSearch },
    { Icon: Phone, h6: c.labels.phone, value: contact.phone, href: contact.phoneHref },
    { Icon: Mail, h6: c.labels.email, value: contact.email, href: `mailto:${contact.email}` },
  ];
  return (
    <>
      <PageHero h1={c.h1} h2={c.h2} image={c.hero} />

      <section className="contact">
        <div className="container contact__grid">
          <Reveal className="contact__card">
            <p className="contact__intro">{c.intro}</p>
            <ContactForm />
          </Reveal>
          <div className="contact__side">
            <ClipReveal className="contact__img" r={24}><Img k={c.image.k} alt={c.image.alt} sizes="(max-width: 900px) 100vw, 40vw" /></ClipReveal>
            <SplitText as="h2" text={c.visit} className="display" />
            <Stagger className="contact__boxes" gap={0.1}>
              {boxes.map(({ Icon, h6, value, href }) => (
                <StaggerItem key={h6}>
                  <SmartLink to={href} className="cbox">
                    <span className="cbox__icon"><Icon size={20} /></span>
                    <span className="cbox__text"><h6>{h6}</h6><p>{value.includes('@') ? <>{value.split('@')[0]}<wbr />@{value.split('@')[1]}</> : value}</p></span>
                  </SmartLink>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="callout">
        <div className="container">
          <a href={contact.phoneHref} className="callout__inner">
            <SplitText as="h2" text={c.call} className="callout__title" />
            <span className="callout__phone"><Phone size={22} /> {contact.phone}</span>
          </a>
        </div>
      </section>

      <section className="map">
        <div className="container">
          <Reveal className="map__frame">
            {mapOn ? (
              <iframe src={contact.mapEmbed} title="7478 1745 N Ave, Sheffield, IL 61361, USA" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <button className="map__placeholder" onClick={() => setMapOn(true)}>
                <span className="map__pin"><Navigation size={26} /></span>
                <span>Show interactive map</span>
                <small>Loads Google Maps</small>
              </button>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
