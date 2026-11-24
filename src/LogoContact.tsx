import {useLayoutEffect, useRef, type ReactNode} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {AnimatedParagraph} from './AnimatedParagraph';
import {JellyChat} from './JellyChat';
import './logo-contact.css';

gsap.registerPlugin(ScrollTrigger);
const brands = ['NORTHLINE', 'mono', 'FORM', 'ARCO', 'FIELDWORK', 'STUDIO/04'];

function MockMark({index}: {index: number}) {
  return <svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
    {index % 3 === 0 ? <path d="M8 38V10l16 28V10m0 28 16-28v28" />
      : index % 3 === 1 ? <><circle cx="18" cy="24" r="12" /><circle cx="30" cy="24" r="12" /></>
      : <path d="m24 5 19 35H5L24 5Zm0 13v22M12 28h24" />}
  </svg>;
}

export function LogoContact({children}: {children: ReactNode}) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!root.current) return;
    const section = root.current;
    const contact = section.querySelector<HTMLElement>('#contact')!;
    const contactPanel = section.querySelector<HTMLElement>('.logo-contact__contact')!;
    const companies = section.querySelector<HTMLElement>('.company-marks')!;
    const track = section.querySelector<HTMLElement>('.logo-contact__track')!;
    const invitation = section.querySelector<HTMLElement>('.chat-invitation')!;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      section.querySelectorAll('.company-marks__row').forEach((row, index) => {
        gsap.fromTo(row, {x: index ? -180 : 0}, {x: index ? 0 : -180, ease: 'none', scrollTrigger: {
          trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.55,
        }});
      });
    }, section);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const overflow = (panel: HTMLElement) => Math.max(0, panel.offsetHeight - section.clientHeight);
      const companyReadTime = overflow(companies) ? Math.max(0.4, overflow(companies) / section.clientHeight) : 0;
      const contactReadTime = overflow(contactPanel) ? Math.max(0.4, overflow(contactPanel) / section.clientHeight) : 0;
      const slideStart = 0.55 + companyReadTime;
      const slideEnd = slideStart + 1.8;
      const chatStart = slideEnd + 0.5 + contactReadTime;
      const totalDuration = chatStart + 0.65;
      const timeline = gsap.timeline({scrollTrigger: {
        id: 'logos-to-contact', trigger: section, start: 'top top',
        end: () => `+=${Math.round(section.clientWidth * 0.9 + section.clientHeight * 1.9 + overflow(companies) + overflow(contactPanel))}`,
        pin: true, scrub: 0.65, anticipatePin: 1, invalidateOnRefresh: true,
        onRefresh: self => {
          contact.dataset.scrollPosition = String(self.start + (self.end - self.start) * slideEnd / totalDuration);
          invitation.dataset.scrollPosition = String(self.end);
        },
      }});
      if (companyReadTime) timeline.to(companies, {y: () => -overflow(companies), duration: companyReadTime, ease: 'none'}, 0.3);
      timeline.to(track, {x: () => -section.clientWidth, duration: 1.8, ease: 'power1.inOut'}, slideStart);
      timeline.fromTo(contactPanel, {
        scale: 0.88, y: () => section.clientHeight * 0.04, transformOrigin: 'center center',
      }, {
        scale: 1, y: 0, duration: 1.8, ease: 'power1.inOut',
      }, slideStart);
      // Finish reading a tall phone layout before the chat invitation appears.
      // This stays on the same vertical scroll, without a nested touch scroller.
      timeline.to(contactPanel, {y: () => -overflow(contactPanel), duration: contactReadTime || 0.01, ease: 'none'}, slideEnd + 0.1);
      timeline.fromTo(invitation, {autoAlpha: 0, y: 120, scale: 0.7}, {
        autoAlpha: 1, y: 0, scale: 1, duration: 0.65, ease: 'elastic.out(1, 0.55)',
      }, chatStart);
      return () => { delete contact.dataset.scrollPosition; delete invitation.dataset.scrollPosition; };
    }, section);
    return () => media.revert();
  }, []);

  return <section className="logo-contact" ref={root} aria-label="Collaborations and contact">
    <div className="logo-contact__track">
      <section className="company-marks" aria-labelledby="company-marks-title">
        <div className="section-shell company-marks__heading">
          <h2 id="company-marks-title">Good work happens<br />with good people.</h2>
          <AnimatedParagraph text="A space for the companies and teams I’ve worked with." />
          <p className="company-marks__preview">Mock logos · layout preview</p>
        </div>
        <div className="company-marks__rows" aria-hidden="true">
          {[0, 1].map(row => <div className="company-marks__row" key={row}>
            {[...brands, ...brands].map((brand, index) => <div className="company-mark" data-mark={index % 3} key={`${brand}-${index}`}>
              <MockMark index={index} /><span>{brands[(index + row * 3) % brands.length]}</span>
            </div>)}
          </div>)}
        </div>
        <p className="company-marks__hint section-shell">Keep scrolling <span aria-hidden="true">→</span></p>
      </section>
      <div className="logo-contact__contact">{children}<JellyChat /></div>
    </div>
  </section>;
}
