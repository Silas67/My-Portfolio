import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import LetterGlitch from './components/LetterGlitch';
import TechText from './components/TechText';
import {AnimatedParagraph} from './AnimatedParagraph';
import {IntroCarousel, introCarouselItems} from './IntroCarousel';
import type {FlexCarouselController} from './components/FlexCarousel';
import {useTheme} from './theme';
import {ExpandedWork} from './ExpandedWork';
import {copy} from './content';
import {HeroLabel, HeroMetadata} from './HeroLabels';
import './home-hero.css';

const backgroundColors = ['#6678c5', '#eda886', '#b6bee2'];
const lightBackgroundColors = ['#9e715c', '#916340', '#697a65'];
gsap.registerPlugin(ScrollTrigger);

export function HomeHero({onSelect, entranceReady = true}: {onSelect: (id: string) => void; entranceReady?: boolean}) {
  const {theme} = useTheme();
  const [heroWord, setHeroWord] = useState('AGBK');
  const heroWordRef = useRef('AGBK');
  const [activeProject, setActiveProject] = useState(0);
  const [visibleParagraphs, setVisibleParagraphs] = useState(0);
  const visibleParagraphsRef = useRef(0);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 700px)').matches);
  const stage = useRef<HTMLElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const destination = useRef<HTMLSpanElement>(null);
  const carousel = useRef<FlexCarouselController>(null);
  const workCarousel = useRef<FlexCarouselController>(null);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 700px)');
    const update = () => setIsMobile(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useLayoutEffect(() => {
    if (!stage.current || !name.current || !destination.current) return;
    const panel = stage.current;
    const title = name.current;
    const target = destination.current;
    const media = gsap.matchMedia();
    let disposed = false;

    // Measure layout positions without including the scroll animation's transforms.
    const box = (element: HTMLElement) => {
      let x = 0;
      let y = 0;
      let node: HTMLElement | null = element;
      while (node && node !== panel) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      return {x, y, width: element.offsetWidth, height: element.offsetHeight};
    };

    media.add('(prefers-reduced-motion: no-preference) and (min-height: 620px)', () => {
      heroWordRef.current = 'AGBK';
      setHeroWord('AGBK');
      visibleParagraphsRef.current = 0;
      setVisibleParagraphs(0);
      const label = panel.querySelector('.name-intro__label');
      const body = panel.querySelector('.name-intro__body');
      const aboutLink = panel.querySelector('.intro-about-link');
      const carouselPanel = panel.querySelector('.intro-carousel');
      const carouselPosition = {progress: 0};
      const work = panel.querySelector<HTMLElement>('.expanded-work')!;
      const workContent = panel.querySelector('.expanded-work__content');
      const introCopy = panel.querySelector('.name-intro__copy');
      const storyWindow = panel.querySelector<HTMLElement>('.intro-story-window')!;
      const story = panel.querySelector<HTMLElement>('.intro-story')!;
      const storyStart = 1.45;
      const storyDuration = 1.5;
      const expandStart = storyStart + storyDuration + 0.5;
      const expandedAt = expandStart + 1;
      const swipeStart = expandedAt + 0.45;
      const slideDuration = 0.6;
      const slideStep = 1.05;
      const carouselScreens = 2;
      const carouselEnd = swipeStart + Math.max(0, introCarouselItems.length - 2) * slideStep
        + (introCarouselItems.length > 1 ? slideDuration : 0);
      const carouselSpan = carouselEnd - expandedAt;
      // Reserve one viewport for HOW I WORK to cover the last project.
      const departureSpan = carouselSpan / carouselScreens;
      const departureHold = Math.min(0.25, departureSpan * 0.25);
      const sequenceDuration = carouselEnd + departureSpan;
      let paragraphEntryTimes: number[] = [];
      const measureStory = () => {
        const travel = Math.max(0, story.scrollHeight - storyWindow.clientHeight);
        paragraphEntryTimes = Array.from(story.children, (child, index) => {
          if (index === 0) return 0.9;
          const entry = (child as HTMLElement).offsetTop - storyWindow.clientHeight * 0.82;
          return storyStart + (travel ? gsap.utils.clamp(0, 1, entry / travel) : 0) * storyDuration;
        });
        return travel;
      };
      measureStory();
      const collapsedClip = () => {
        const rect = box(carouselPanel as HTMLElement);
        return `inset(${rect.y}px ${panel.offsetWidth - rect.x - rect.width}px ${panel.offsetHeight - rect.y - rect.height}px ${rect.x}px round 12px)`;
      };
      gsap.set(target, {autoAlpha: 0});
      gsap.set([label, body, aboutLink, carouselPanel], {autoAlpha: 0});
      gsap.set(work, {autoAlpha: 0});
      const timeline = gsap.timeline({
        onUpdate: function() {
          const progress = gsap.utils.clamp(0, 1, (this.time() - 0.68) / 0.4);
          const frame = Math.floor(progress * 12);
          const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
          const nextWord = progress === 0 ? 'AGBK' : progress === 1 ? 'SILAS'
            : Array.from('SILAS', (letter, index) => index < Math.floor(progress * 5)
              ? letter : alphabet[(frame * 7 + index * 11) % alphabet.length]).join('');
          if (nextWord !== heroWordRef.current) { heroWordRef.current = nextWord; setHeroWord(nextWord); }
          const count = paragraphEntryTimes.filter(time => this.time() >= time).length;
          if (count !== visibleParagraphsRef.current) {
            visibleParagraphsRef.current = count;
            setVisibleParagraphs(count);
          }
          carousel.current?.setProgress(carouselPosition.progress);
          workCarousel.current?.setProgress(carouselPosition.progress);
        },
        scrollTrigger: {
          id: 'home-sequence',
          trigger: panel,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * carouselScreens * sequenceDuration / carouselSpan)}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: self => {
            measureStory();
            // Navigation lands after the expansion, at the first full-size project.
            requestAnimationFrame(() => {
              if (disposed || !window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 620px)').matches || ScrollTrigger.getById('home-sequence') !== self) return;
              const scrollAt = (time: number) => self.start + (self.end - self.start) * time / timeline.duration();
              work.dataset.scrollPosition = String(scrollAt(expandedAt));
              work.dataset.projectPositions = JSON.stringify(introCarouselItems.map((_, index) => scrollAt(index === 0 ? expandedAt : swipeStart + slideDuration + (index - 1) * slideStep)));
            });
          },
        },
      });
      timeline.fromTo(title, {x: 0, y: 0, scaleX: 1, scaleY: 1, autoAlpha: 1}, {
        x: () => box(target).x - box(title).x,
        y: () => box(target).y - box(title).y,
        scaleX: () => box(target).width / box(title).width,
        scaleY: () => box(target).height / box(title).height,
        transformOrigin: '0 0',
        duration: 1,
        ease: 'power2.inOut',
      }, 0)
        .to(panel.querySelectorAll('.cover-subtitle, .cover-meta'), {autoAlpha: 0, y: -12, duration: 0.22}, 0)
        .to(panel.querySelector('.home-cover__background'), {opacity: 0, duration: 0.7}, 0)
        .fromTo(label, {y: 20}, {y: 0, autoAlpha: 1, duration: 0.15}, 0.95)
        .to(title, {autoAlpha: 0, duration: 0.14}, 1.1)
        .to(target, {autoAlpha: 1, duration: 0.14}, 1.1)
        .fromTo(body, {y: 24}, {y: 0, autoAlpha: 1, duration: 0.1}, 1.1)
        .fromTo(aboutLink, {y: 12}, {y: 0, autoAlpha: 1, duration: 0.15}, 1.2)
        .fromTo(carouselPanel, {y: 28}, {y: 0, autoAlpha: 1, duration: 0.25}, 1.15)
        // Only the story moves during this chapter; the name and preview hold.
        .fromTo(story, {y: 0}, {y: () => -measureStory(), duration: storyDuration, ease: 'none'}, storyStart)
        .set(work, {autoAlpha: 1}, expandStart)
        .fromTo(work, {clipPath: collapsedClip}, {clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: 0.9, ease: 'power2.inOut'}, expandStart)
        .to([introCopy, title], {autoAlpha: 0, y: '-=28', duration: 0.45, ease: 'power2.inOut'}, expandStart)
        .to(carouselPanel, {
          x: () => -box(carouselPanel as HTMLElement).x,
          y: () => -box(carouselPanel as HTMLElement).y,
          scaleX: () => panel.offsetWidth / box(carouselPanel as HTMLElement).width,
          scaleY: () => panel.offsetHeight / box(carouselPanel as HTMLElement).height,
          transformOrigin: '0 0', duration: 0.9, ease: 'power2.inOut',
        }, expandStart)
        .to(carouselPanel, {autoAlpha: 0, duration: 0.4}, expandStart + 0.45)
        .fromTo(workContent, {autoAlpha: 0, scale: 0.94}, {autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power2.inOut'}, expandStart + 0.45);

      // The first card has a reading pause, then each swipe gets its own short hold.
      for (let index = 1; index < introCarouselItems.length; index++) {
        timeline.to(carouselPosition, {
          progress: index / (introCarouselItems.length - 1),
          duration: slideDuration,
          ease: 'power1.inOut',
        }, swipeStart + (index - 1) * slideStep);
      }
      timeline.to({}, {duration: departureHold}, carouselEnd)
        // Keep the last project on screen while the next section covers it.
        .to(workContent, {scale: 0.96, y: -32, opacity: 0.6, duration: departureSpan - departureHold, ease: 'power2.out'});
      return () => {
        delete work.dataset.scrollPosition;
        delete work.dataset.projectPositions;
      };
    }, panel);

    media.add('(prefers-reduced-motion: reduce), (max-height: 619px)', () => {
      heroWordRef.current = 'AGBK';
      setHeroWord('AGBK');
      setVisibleParagraphs(copy.introStory.length);
      const work = panel.querySelector<HTMLElement>('#work');
      if (work) {
        delete work.dataset.scrollPosition;
        delete work.dataset.projectPositions;
      }
    });

    document.fonts.ready.then(() => {
      if (!disposed) ScrollTrigger.refresh();
    });
    return () => {
      disposed = true;
      media.revert();
    };
  }, []);

  return <section ref={stage} className="home-cover" id="top" aria-labelledby="hero-title">
    <div className="home-cover__background" aria-hidden="true">
      <LetterGlitch
        key={theme}
        glitchColors={theme === 'light' ? lightBackgroundColors : backgroundColors}
        baseColor={theme === 'light' ? '#8a796b' : '#7c89c9'}
        lightMode={theme === 'light'}
        fontSize={14}
        density={0.85}
        baseOpacity={0.22}
        glitchAmount={0.35}
        speed={0.6}
        centerFade={0.2}
        interactive
        clickEffect="tear"
        intro={false}
        dpr={1}
      />
    </div>
    <div className="home-cover__content">
      <HeroMetadata ready={entranceReady} />
      <h1 ref={name} id="hero-title" className="cover-name" aria-label="AGBK">
        <TechText
          text={heroWord}
          fontFamily="Anton, sans-serif"
          fontWeight={400}
          fontSize={2000}
          letterSpacing={0}
          accentColor="currentColor"
          sweep={false}
          labels={false}
          specks={0}
          intro="none"
          stretch={!isMobile}
        />
      </h1>
      <p className="cover-subtitle">{entranceReady ? <HeroLabel text="Creative Developer · Co-Founder" align="right" /> : 'Creative Developer · Co-Founder'}</p>
    </div>
    <section className="name-intro" id="introduction" aria-labelledby="name-intro-title">
      <div className="name-intro__copy">
        <h2 id="name-intro-title" aria-label="My name is Silas">
          <span className="name-intro__label">MY NAME IS</span>
          <span ref={destination} className="name-intro__destination">SILAS</span>
        </h2>
        <div className="name-intro__body intro-statement intro-story-window">
          <div className="intro-story">
            {copy.introStory.map((text, index) => <div className="intro-story__paragraph" key={text}>
              <AnimatedParagraph text={text} reveal={visibleParagraphs > index} />
            </div>)}
          </div>
        </div>
        <a className="intro-about-link" href="/about">More about me <span aria-hidden="true">↗</span></a>
      </div>
      <IntroCarousel controllerRef={carousel} onActiveChange={setActiveProject} onSelect={onSelect} />
    </section>
    <ExpandedWork controllerRef={workCarousel} active={activeProject} onActiveChange={setActiveProject} onSelect={onSelect} />
  </section>;
}
