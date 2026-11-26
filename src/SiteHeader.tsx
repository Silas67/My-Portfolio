import {useEffect, useLayoutEffect, useRef, useState, type CSSProperties} from 'react';
import {copy, site} from './content';
import {ThemeToggle} from './theme';
import {AnimatedParagraph} from './AnimatedParagraph';
import './stairs-menu.css';

const sections = ['work', 'how', 'about', 'contact'];

export function SiteHeader() {
  const home = window.location.pathname === '/';
  const homeLink = (id: string) => id === 'about' ? '/about' : `${home ? '' : '/'}#${id}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const [cornerReady, setCornerReady] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const previousOverflow = useRef<string | null>(null);

  useEffect(() => {
    if (!menuOpen) { setCornerReady(false); return; }
    const timer = window.setTimeout(() => setCornerReady(true), 360);
    return () => window.clearTimeout(timer);
  }, [menuOpen]);

  useLayoutEffect(() => {
    const dialog = menu.current;
    if (!dialog) return;
    if (menuOpen) {
      if (previousOverflow.current === null) previousOverflow.current = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      if (!dialog.open) dialog.showModal();
      return;
    }
    if (!dialog.open) return;
    // Keep the modal mounted until every column has descended again.
    const close = () => {
      dialog.close();
      if (previousOverflow.current !== null) document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
      menuButton.current?.focus({preventScroll: true});
    };
    const timer = window.setTimeout(close, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 160 : 620);
    return () => window.clearTimeout(timer);
  }, [menuOpen]);

  useEffect(() => () => {
    if (previousOverflow.current !== null) document.body.style.overflow = previousOverflow.current;
    menu.current?.close();
  }, []);

  return <header className="cover-header">
    <a className="cover-wordmark" href={homeLink('top')} aria-label="AGBK — home" onClick={() => setMenuOpen(false)}>
      <img src="/identity/silas-logo.jpg" alt="" />
    </a>
    <button ref={menuButton} className="cover-menu-toggle" type="button"
      aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
      aria-expanded={menuOpen} aria-controls="stairs-menu" aria-haspopup="dialog" onClick={() => setMenuOpen(open => !open)}>
      <span /><span /><span />
    </button>
    <dialog ref={menu} id="stairs-menu" className="stairs-menu" data-open={menuOpen} data-lenis-prevent
      aria-label="Site navigation" onCancel={event => { event.preventDefault(); setMenuOpen(false); }}>
      <div className="stairs-menu__panels" aria-hidden="true">
        {Array.from({length: 5}, (_, index) => <div className="stairs-menu__panel" key={index}
          style={{'--step': index, '--reverse-step': 4 - index} as CSSProperties} />)}
      </div>
      <div className="stairs-menu__content" inert={!menuOpen}>
        <div className="stairs-menu__heading"><AnimatedParagraph text="TAKE A LOOK AROUND" reveal={cornerReady} /><AnimatedParagraph text="ABUJA, NG / AVAILABLE REMOTELY" reveal={cornerReady} /></div>
        <nav className="stairs-menu__links" aria-label="Main navigation">
          {sections.map((id, index) => <a className="stairs-menu__row" key={id} style={{'--link': index} as CSSProperties}
            href={homeLink(id)} data-magnetic-skip onClick={() => setMenuOpen(false)}>
            <span className="stairs-menu__number">0{index + 1}</span>
            <span className="stairs-menu__label" data-magnetic-target>{copy.nav[index]}</span>
            <span className="stairs-menu__arrow" aria-hidden="true">↗</span>
          </a>)}
        </nav>
        <div className="stairs-menu__note"><AnimatedParagraph className="stairs-menu__caption" text="Thoughtful design. Shipped with care." reveal={cornerReady} /><a href={site.github} target="_blank" rel="noreferrer"><AnimatedParagraph text="GITHUB ↗" reveal={cornerReady} /></a></div>
      </div>
      <div className="stairs-menu__bar">
        <a className="cover-wordmark" href={homeLink('top')} aria-label="AGBK — home" onClick={() => setMenuOpen(false)}>
          <img src="/identity/silas-logo.jpg" alt="" />
        </a>
        <button className="cover-menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Reopen navigation'}
          aria-expanded={menuOpen} aria-controls="stairs-menu" onClick={() => setMenuOpen(open => !open)} autoFocus>
          <span /><span /><span />
        </button>
      </div>
      <ThemeToggle />
    </dialog>
  </header>;
}
