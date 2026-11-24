import {HeroLabel} from './HeroLabels';
import {useRef} from 'react';
import {useInView} from 'motion/react';

export function ContactHeading() {
  const heading = useRef<HTMLHeadingElement>(null);
  const visible = useInView(heading, {once: true, amount: 0.35});
  return <h2 ref={heading} className="contact-display-heading" id="contact-title" aria-label="Contact" style={{visibility: visible ? 'visible' : 'hidden'}}>
    {visible ? <HeroLabel text="CONTACT" /> : <span>CONTACT</span>}
    <svg className="contact-telephone" viewBox="0 0 48 44.25" fill="none" aria-hidden="true">
      <path d="M9 23h30l6 15a4 4 0 0 1-4 5H7a4 4 0 0 1-4-5l6-15Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M13 23v-5m22 5v-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M4 11c1-6 10-9 20-9s19 3 20 9v6c0 2-2 3-4 3h-6c-2 0-3-1-3-3v-5a28 28 0 0 0-14 0v5c0 2-1 3-3 3H8c-2 0-4-1-4-3v-6Z" fill="currentColor" />
      <circle cx="24" cy="32" r="7" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="24" cy="32" r="2" fill="currentColor" />
      <path d="M24 27v.1M28.3 29.5v.1M28.3 34.5v.1M24 37v.1M19.7 34.5v.1M19.7 29.5v.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  </h2>;
}
