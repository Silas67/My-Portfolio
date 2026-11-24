import {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import {gsap} from 'gsap';
import {projects, site, type Project} from './content';
import './project-sheet.css';

type Panel = 'overview' | 'build' | 'stack';
const panels: Panel[] = ['overview', 'build', 'stack'];
const panelLabels: Record<Panel, string> = {overview: 'Overview', build: 'Build', stack: 'Stack'};
const publishable = (text: string) => text && !text.includes('[PLACEHOLDER');

function DockIcon({name}: {name: Panel | 'visit' | 'request'}) {
  return <svg className="project-sheet__dock-icon" viewBox="0 0 24 24" width="24" height="24" fill="none"
    stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'overview' && <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 9v11" /></>}
    {name === 'build' && <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 18" /></>}
    {name === 'stack' && <><path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5" /></>}
    {name === 'visit' && <><path d="M14 3h7v7m0-7L10 14M10 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-5" /></>}
    {name === 'request' && <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>}
  </svg>;
}

function Arrow({back = false}: {back?: boolean}) {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d={back ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'} strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export function ProjectSheet({project, onClose, onNavigate}: {
  project: Project | undefined;
  onClose: () => void;
  onNavigate: (id: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const animation = useRef<gsap.core.Tween | null>(null);
  const [active, setActive] = useState<Panel>('overview');
  const open = Boolean(project);
  const index = projects.findIndex(item => item.id === project?.id);

  useLayoutEffect(() => {
    const sheet = dialog.current;
    if (!sheet || !open) return;
    const previousOverflow = document.body.style.overflow;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    closing.current = false;
    sheet.showModal();
    sheet.dataset.visible = 'true';
    const context = gsap.context(() => {
      animation.current = gsap.fromTo(sheet, {yPercent: 100}, {yPercent: 0,
        duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.7,
        ease: 'power3.inOut', clearProps: 'transform',
      });
    }, sheet);
    return () => {
      animation.current?.kill();
      context.revert();
      if (sheet.open) sheet.close();
      delete sheet.dataset.visible;
      document.body.style.overflow = previousOverflow;
      if (trigger?.isConnected) trigger.focus({preventScroll: true});
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!project) return;
    viewport.current?.scrollTo({top: 0, behavior: 'instant'});
    setActive('overview');
    const previousTitle = document.title;
    document.title = `${project.name} · Selected work · AGBK`;
    return () => { document.title = previousTitle; };
  }, [project?.id]);

  useEffect(() => {
    const root = viewport.current;
    if (!root || !project) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive((visible.target as HTMLElement).dataset.panel as Panel);
    }, {root, rootMargin: '-5% 0px -50% 0px', threshold: [0, 0.2, 0.5]});
    root.querySelectorAll('[data-panel]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [project?.id]);

  const requestClose = useCallback(() => {
    const sheet = dialog.current;
    if (!sheet?.open || closing.current) return;
    closing.current = true;
    sheet.dataset.visible = 'false';
    animation.current?.kill();
    animation.current = gsap.to(sheet, {yPercent: 100,
      duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.45,
      ease: 'power3.inOut', onComplete: () => { sheet.close(); },
    });
  }, []);

  function navigate(panel: Panel) {
    const root = viewport.current;
    const section = root?.querySelector<HTMLElement>(`[data-panel="${panel}"]`);
    if (!root || !section) return;
    setActive(panel);
    root.scrollTo({top: section.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - 24,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }

  return <dialog ref={dialog} className="project-sheet" aria-labelledby="project-sheet-title" data-lenis-prevent
    onCancel={event => { event.preventDefault(); requestClose(); }} onClose={onClose}
    onClick={event => {
      if (event.target === event.currentTarget && event.clientY < event.currentTarget.getBoundingClientRect().top) requestClose();
    }}>
    {project && <>
      <header className="project-sheet__topbar">
        <div className="project-sheet__identity"><strong>{project.name}</strong><span>by</span>
          <a href="/about"><img src="/identity/silas-profile.png" alt="" width="28" height="28" />Silas Ejimonye</a>
        </div>
        <div className="project-sheet__paging" aria-label="Browse projects">
          <span>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
          <button type="button" aria-label="Previous project" onClick={() => onNavigate(projects[(index - 1 + projects.length) % projects.length].id)}><Arrow back /></button>
          <button type="button" aria-label="Next project" onClick={() => onNavigate(projects[(index + 1) % projects.length].id)}><Arrow /></button>
        </div>
      </header>

      <div ref={viewport} className="project-sheet__viewport" tabIndex={0} aria-label="Project details">
        <section className="project-sheet__overview" data-panel="overview" id="project-overview">
          <div className="project-sheet__intro">
            <p className="project-sheet__context">{project.category === 'client' ? 'Client project' : 'Product development'} <span> / </span> {project.year}</p>
            <h2 id="project-sheet-title">{project.name}</h2>
            <p className="project-sheet__headline">{project.headline}</p>
          </div>
          <figure className="project-sheet__preview"><img key={project.image} src={project.image} alt={`${project.name} website preview`} width="1830" height="1000" /></figure>
          <div className="project-sheet__brief project-sheet__section">
            <div><p className="project-sheet__section-label">The brief</p><h3>{project.summary}</h3></div>
            <div><p>{project.problem}</p>{publishable(project.role) && <dl><dt>My role</dt><dd>{project.role}</dd></dl>}</div>
          </div>
        </section>

        <section className="project-sheet__section project-sheet__build" data-panel="build" id="project-build">
          <div><p className="project-sheet__section-label">From idea to production</p><h3>What I built.</h3><p>{project.context}</p></div>
          <div><ul>{project.built.map(item => <li key={item}>{item}</li>)}</ul>
            {publishable(project.result) && <div className="project-sheet__note"><h4>The result</h4><p>{project.result}</p></div>}
            {publishable(project.change) && <div className="project-sheet__note"><h4>Looking back</h4><p>{project.change}</p></div>}
          </div>
        </section>

        <section className="project-sheet__section project-sheet__stack" data-panel="stack" id="project-stack">
          <div><p className="project-sheet__section-label">Under the hood</p><h3>Built with purpose.</h3></div>
          <div><ul>{project.stack.filter(publishable).map(tool => <li key={tool}>{tool}</li>)}</ul>
            {!project.linkUrl && <p className="project-sheet__private">Live link available on request.</p>}
          </div>
        </section>
      </div>

      <div className="project-sheet__controls">
        <nav className="project-sheet__dock" aria-label="Project navigation">
          <button className="project-sheet__brand" aria-label="Back to project overview" onClick={() => navigate('overview')}>AGBK<span>.</span></button>
          {panels.map(panel => <button key={panel} type="button" aria-current={active === panel ? 'location' : undefined}
            onClick={() => navigate(panel)} aria-controls={`project-${panel}`} aria-label={panelLabels[panel]} data-tooltip={panelLabels[panel]}>
            <DockIcon name={panel} />
          </button>)}
          <a className="project-sheet__visit" href={project.linkUrl || `mailto:${site.email}?subject=${encodeURIComponent(`I'd like to see ${project.name}`)}`}
            aria-label={project.linkUrl ? 'Visit site' : 'Request access'} data-tooltip={project.linkUrl ? 'Visit site' : 'Request access'}
            target={project.linkUrl ? '_blank' : undefined} rel={project.linkUrl ? 'noreferrer' : undefined}>
            <DockIcon name={project.linkUrl ? 'visit' : 'request'} />
          </a>
        </nav>
        <button className="project-sheet__close" type="button" onClick={requestClose} aria-label="Close project" autoFocus>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" /></svg>
        </button>
      </div>
    </>}
  </dialog>;
}
