import {useLayoutEffect, useRef, useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {copy, projects, type Category} from './content';
import {filterProjects} from './model';
import {AnimatedParagraph} from './AnimatedParagraph';
import DecryptedText from './components/DecryptedText';
import './selected-work.css';

gsap.registerPlugin(ScrollTrigger);

function WorkArrow({diagonal = false}: {diagonal?: boolean}) {
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    {diagonal ? <path d="M5 19 19 5M5 5h14v14" /> : <path d="M4 12h16m-7-7 7 7-7 7" />}
  </svg>;
}

export function SelectedWork({onSelect}: {onSelect: (id: string) => void}) {
  const [category, setCategory] = useState<Category>('all');
  const section = useRef<HTMLElement>(null);
  const items = filterProjects(projects, category);
  const categories = (['all', 'product', 'client'] as Category[]).filter(key => key === 'all' || projects.some(project => project.category === key));

  useLayoutEffect(() => {
    if (!section.current) return;
    const root = section.current;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const arrival = gsap.timeline({scrollTrigger: {
        id: 'work-arrival',
        trigger: root,
        start: 'top bottom',
        end: 'top 18%',
        scrub: 0.55,
        invalidateOnRefresh: true,
      }});
      arrival.fromTo(root.querySelector('.work-heading'), {y: 80, opacity: 0}, {y: 0, opacity: 1, ease: 'none'}, 0)
        .fromTo(root.querySelector('.work-toolbar'), {y: 32, opacity: 0}, {y: 0, opacity: 1, ease: 'none'}, 0.15);
      const intro = document.querySelector('.name-intro');
      if (intro) arrival.fromTo(intro, {y: 0, opacity: 1}, {y: -56, opacity: 0, ease: 'none'}, 0);
    }, root);
    return () => media.revert();
  }, []);

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [category]);

  return <section ref={section} className="selected-work" id="work" aria-labelledby="work-title">
    <div className="work-shell">
      <div className="work-heading">
        <h2 id="work-title">Selected <span>work</span><span className="work-title-stop">.</span></h2>
        <div className="work-heading__note">
          <AnimatedParagraph text={copy.selectedSub} />
          <span className="work-heading__arrow"><WorkArrow diagonal /></span>
        </div>
      </div>
      <div className="work-toolbar">
        <div className="work-filters" role="group" aria-label="Project categories">
          {categories.map(key => <button type="button" key={key} onClick={() => setCategory(key)} aria-pressed={category === key}>
            {key === 'all' ? 'All work' : key === 'product' ? 'Products' : 'Client work'}
            <span>{String(key === 'all' ? projects.length : projects.filter(project => project.category === key).length).padStart(2, '0')}</span>
          </button>)}
        </div>
        <span className="work-count" role="status" aria-live="polite">{String(items.length).padStart(2, '0')} projects</span>
      </div>
      <div className="work-projects">
        {items.map(project => <article key={project.id} className="work-project" aria-labelledby={`work-${project.id}`}>
          <button type="button" className="work-project__media" onClick={() => onSelect(project.id)} aria-label={`View ${project.name} case study`}>
            <div className="work-project__image-wrap">
              <img src={project.image} alt={`${project.name} website screenshot`} width="1830" height="1000" loading="lazy" decoding="async" />
            </div>
            <span className="work-project__image-action" aria-hidden="true"><WorkArrow diagonal /></span>
          </button>
          <div className="work-project__details">
            <div className="work-project__meta"><span>{project.number} / {project.category === 'product' ? 'PRODUCT' : 'CLIENT WORK'}</span><span>{project.year}</span></div>
            <h3 id={`work-${project.id}`}><DecryptedText text={project.name} animateOn="inViewHover" speed={30} maxIterations={10} scrambleColor="var(--display-accent)" /></h3>
            <p className="work-project__headline">{project.headline}</p>
            <AnimatedParagraph text={project.summary} className="work-project__summary" />
            <ul className="work-project__tags" aria-label="Project specialties">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            <button type="button" className="work-project__link" onClick={() => onSelect(project.id)} aria-label={`Read ${project.name} case study`}>
              <span>Explore the project</span><WorkArrow />
            </button>
          </div>
        </article>)}
      </div>
      <div className="work-end"><span>Good work starts with a conversation.</span><a href="#contact">Let’s talk <WorkArrow diagonal /></a></div>
    </div>
  </section>;
}
