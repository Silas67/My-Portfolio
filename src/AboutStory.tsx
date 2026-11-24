import {useLayoutEffect, useRef, useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {AboutName} from './AboutName';
import {AboutPortrait} from './AboutPortrait';
import {AnimatedParagraph} from './AnimatedParagraph';
import {HeroLabel} from './HeroLabels';
import {JellyChat} from './JellyChat';
import ScrollFloat from './components/ScrollFloat';
import {aboutContent, copy} from './content';

gsap.registerPlugin(ScrollTrigger);
const topics = ['WHO IS SILAS', 'WHAT I DO', 'NUMBERS', 'WHAT MATTERS TO ME'];

function AboutEntries({items}: {items: {title: string; body: string}[]}) {
  return <ol className="about-story__entries">{items.map((item, index) => <li key={item.title}>
    <span className="about-story__entry-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
    <h3>{item.title}</h3>
    <AnimatedParagraph text={item.body} />
  </li>)}</ol>;
}

function positionWithin(element: HTMLElement, ancestor: HTMLElement) {
  let x = 0, y = 0;
  for (let node: HTMLElement | null = element; node && node !== ancestor; node = node.offsetParent as HTMLElement | null) {
    x += node.offsetLeft; y += node.offsetTop;
  }
  return {x, y};
}

export function AboutStory() {
  const root = useRef<HTMLElement>(null);
  const nameStage = useRef<HTMLDivElement>(null);
  const narrative = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const outro = useRef<HTMLElement>(null);
  const [topic, setTopic] = useState(0);

  useLayoutEffect(() => {
    const sections = [...(narrative.current?.querySelectorAll<HTMLElement>('[data-about-topic]') || [])];
    const boundary = () => parseFloat(getComputedStyle(root.current!).getPropertyValue('--about-rail-height')) + 64;
    const context = gsap.context(() => {
      sections.forEach((section, index) => ScrollTrigger.create({
        trigger: section, start: () => `top top+=${boundary()}`, end: () => `bottom top+=${boundary()}`,
        onEnter: () => setTopic(index), onEnterBack: () => setTopic(index),
        onRefresh: self => { if (self.isActive) setTopic(index); },
      }));
    }, root);
    return () => context.revert();
  }, []);

  useLayoutEffect(() => {
    const stage = nameStage.current;
    const story = narrative.current;
    const bar = rail.current;
    const ending = outro.current;
    if (!root.current || !stage || !story || !bar || !ending) return;
    const media = gsap.matchMedia();
    let disposed = false;
    document.fonts.ready.then(() => {
      if (disposed) return;
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const title = stage.querySelector<HTMLElement>('.about-page__name')!;
        const sources = [
          stage.querySelector<HTMLElement>('.about-page__name-line:first-child .about-name-word')!,
          stage.querySelector<HTMLElement>('.about-page__name-line--second .about-name-word')!,
          stage.querySelector<HTMLElement>('.about-page__alias')!,
        ];
        const targets = [...bar.querySelectorAll<HTMLElement>('[data-name-target]')];
        const compact = bar.querySelector<HTMLElement>('.about-story__identity')!;
        const topicBar = bar.querySelector<HTMLElement>('.about-story__topic')!;
        const delta = (index: number) => {
          const source = positionWithin(sources[index], stage);
          const target = targets[index].getBoundingClientRect();
          const barBox = bar.getBoundingClientRect();
          return {x: target.left - barBox.left - source.x, y: target.top - barBox.top - source.y};
        };
        const timeline = gsap.timeline({scrollTrigger: {
          id: 'about-name-to-title', trigger: stage, start: 'top top',
          end: () => `+=${stage.offsetHeight + parseFloat(getComputedStyle(story).marginTop)}`,
          pin: true, pinSpacing: false, scrub: 0.65, invalidateOnRefresh: true,
          onUpdate: self => { stage.style.pointerEvents = self.progress > 0.9 ? 'none' : 'auto'; },
        }});
        timeline.to(sources, {x: index => delta(index).x, y: index => delta(index).y,
          scaleX: index => targets[index].offsetWidth / sources[index].offsetWidth,
          scaleY: index => targets[index].offsetHeight / sources[index].offsetHeight,
          transformOrigin: '0 0', duration: 1, ease: 'power2.inOut'}, 0)
          .to(title, {opacity: 0, duration: 0.15}, 0.85)
          .fromTo(topicBar, {x: () => -positionWithin(topicBar, bar).x}, {x: 0, duration: 1, ease: 'power2.inOut'}, 0)
          .fromTo(compact, {autoAlpha: 0}, {autoAlpha: 1, duration: 0.15}, 0.85);

        story.querySelectorAll<HTMLElement>('.about-story__chapter').forEach((chapter, index) => {
          gsap.fromTo(chapter, {clipPath: 'inset(0% 0% 100% 0%)'}, {
            clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
            scrollTrigger: {id: `about-chapter-clip-${index}`, trigger: chapter,
              start: 'top 92%', end: 'top 28%', scrub: 0.5, invalidateOnRefresh: true},
          });
        });

        const overlay = ending.querySelector<HTMLElement>('.about-outro__overlay')!;
        const card = ending.querySelector<HTMLElement>('.about-outro__card')!;
        const chat = ending.querySelector<HTMLElement>('.chat-invitation')!;
        gsap.timeline({scrollTrigger: {
          id: 'about-chat-arrival', trigger: ending, start: 'top 90%', end: 'top 30%', scrub: 0.6,
          onUpdate: self => { overlay.style.pointerEvents = self.progress > 0.65 ? 'auto' : 'none'; },
        }})
          .fromTo(overlay, {autoAlpha: 0}, {autoAlpha: 1, duration: 1, ease: 'none'}, 0)
          .fromTo(card, {y: 36, opacity: 0}, {y: 0, opacity: 1, duration: 0.65, ease: 'power3.out'}, 0.2)
          .fromTo(chat, {y: 120, scale: 0.7, opacity: 0}, {y: 0, scale: 1, opacity: 1,
            duration: 0.8, ease: 'elastic.out(1, 0.55)'}, 0.5);
        return () => { stage.style.pointerEvents = ''; overlay.style.pointerEvents = ''; };
      }, root);
      ScrollTrigger.refresh();
    });
    return () => { disposed = true; media.revert(); };
  }, []);

  return <main ref={root} className="about-page" id="top">
    <div ref={nameStage} className="about-story__name-stage"><AboutName /></div>
    <section ref={narrative} className="about-story" aria-label="About Silas">
      <div ref={rail} className="about-story__rail">
        <div className="about-story__identity" aria-hidden="true"><span data-name-target>EJIMONYE SILAS</span><span data-name-target>CHIBUIKE</span><span data-name-target>(AGBK)</span></div>
        <div className="about-story__topic" aria-hidden="true"><HeroLabel key={topic} text={topics[topic]} align="right" /></div>
      </div>
      <div className="about-story__grid">
        <AboutPortrait section={topic} />
        <div className="about-story__chapters">
          <section className="about-story__chapter about-story__intro" data-about-topic="0" aria-labelledby="about-who">
            <h2 id="about-who" className="about-story__sr">Who is Silas</h2>
            <AnimatedParagraph text={copy.aboutBody} />
            <AnimatedParagraph text={copy.consulting} />
          </section>
          <section className="about-story__chapter" data-about-topic="1" aria-labelledby="about-do">
            <h2 id="about-do" className="about-story__sr">What I do</h2>
            <AboutEntries items={aboutContent.services} />
          </section>
          <section className="about-story__chapter" data-about-topic="2" aria-labelledby="about-numbers">
            <h2 id="about-numbers" className="about-story__sr">Numbers</h2>
            <div className="about-story__numbers">{aboutContent.numbers.map(number => <div className="about-story__stat" key={number.label}>
              <ScrollFloat tag="div" containerClassName="about-story__stat-float" textClassName="about-story__stat-value"
                scrollStart="top bottom-=10%" scrollEnd="top center" distance={80} stretch={1.6} smoothing={0.5}>{number.value}</ScrollFloat>
              <p>{number.label}</p>{number.detail && <p className="about-story__stat-detail">{number.detail}</p>}
            </div>)}</div>
          </section>
          <section className="about-story__chapter about-story__values" data-about-topic="3" aria-labelledby="about-values">
            <h2 id="about-values" className="about-story__sr">What matters to me</h2>
            <AboutEntries items={aboutContent.values} />
          </section>
          <section ref={outro} className="about-outro" id="about-chat" aria-label="Start a conversation">
            <div className="about-outro__overlay"><div className="about-outro__veil" aria-hidden="true" />
              <div className="about-outro__card"><h2>{aboutContent.invitation}</h2><JellyChat /></div>
            </div>
          </section>
        </div>
      </div>
    </section>
  </main>;
}
