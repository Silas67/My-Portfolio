import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import TextPressure from './components/TextPressure';
import {AnimatedParagraph} from './AnimatedParagraph';
import {copy} from './content';
import {ToolRibbons} from './ToolRibbons';
import './how-i-work.css';

gsap.registerPlugin(ScrollTrigger);

export function HowIWork() {
  const section = useRef<HTMLElement>(null);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useLayoutEffect(() => {
    if (!section.current) return;
    const root = section.current;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference) and (min-height: 620px)', () => {
      gsap.fromTo(root.querySelector('.how-section__surface'), {
        y: () => Math.min(140, window.innerHeight * 0.14),
      }, {
        y: 0,
        ease: 'elastic.out(1, 0.65)',
        scrollTrigger: {
          id: 'how-arrival',
          trigger: root,
          start: 'top bottom',
          end: 'top top',
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });
    }, root);
    return () => media.revert();
  }, []);

  return <section ref={section} className="how-section" id="how" aria-labelledby="how-title">
    <div className="how-section__surface">
    <div className="how-section__title-dock"><div className="section-shell">
    <div className="how-section__title">
      <TextPressure as="h2" id="how-title" text="HOW I WORK" fontFamily="Roboto Flex" fontUrl=""
        width={!reducedMotion} weight={!reducedMotion} italic={!reducedMotion}
        flex alpha={false} stroke={false} scale={false} textColor="var(--ink)" pressureColor="var(--ink)"
        strokeColor="#ff5a1f" strokeWidth={3} idle={reducedMotion ? 'none' : 'wave'} idleSpeed={0.9}
        radius={1.05} smoothing={0.2} clickRipple={!reducedMotion} minFontSize={24} />
    </div>
    </div></div>
    <div className="how-section__inner section-shell">
    <div className="how-section__grid">
      <div className="how-section__approach">
        <h3>{copy.howTitle}</h3>
        <AnimatedParagraph text={copy.howBody} className="how-section__body" />
        <aside className="how-section__ai">
          <h4>{copy.howAiTitle}</h4>
          <AnimatedParagraph text={copy.howAiBody} />
        </aside>
      </div>
      <ol className="how-section__steps">
        {copy.howSteps.map(([title, body], index) => <li key={title}>
          <span className="how-section__number" aria-hidden="true">0{index + 1}</span>
          <div><h3>{title}</h3><AnimatedParagraph text={body} /></div>
        </li>)}
      </ol>
    </div>
    </div>
    <ToolRibbons />
    </div>
  </section>;
}
