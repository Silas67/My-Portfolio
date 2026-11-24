import {useEffect, useRef, useState, type ReactNode} from 'react';
import {flushSync} from 'react-dom';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import './page-navigation.css';

const pagePath = (url: URL) => url.pathname.replace(/\/$/, '') || '/';
const frame = () => new Promise<void>(resolve => requestAnimationFrame(() => resolve()));

export function PageNavigation({children}: {children: (about: boolean, navigated: boolean) => ReactNode}) {
  const [page, setPage] = useState<{about: boolean; navigated: boolean} | null>(() => ({about: pagePath(new URL(location.href)) === '/about', navigated: false}));
  const curtain = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = curtain.current!;
    const panels = dialog.querySelectorAll('.page-navigation__step');
    const positions = new Map<string, number>();
    let current = location.href;
    let busy = false;
    let disposed = false;
    let queued: {url: URL; pop: boolean} | null = null;
    let animation: gsap.core.Tween | null = null;
    let oldOverflow = '';
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';

    const animate = (from: number, to: number, cover: boolean) => new Promise<void>(resolve => {
      animation = gsap.fromTo(panels, {y: 0, yPercent: from}, {y: 0, yPercent: to, duration: 0.44,
        stagger: {each: 0.04, from: cover ? 'end' : 'start'},
        ease: 'power3.inOut', onComplete: resolve, onInterrupt: resolve});
    });

    const navigate = async (url: URL, pop = false) => {
      if (busy) { if (pop) queued = {url, pop}; return; }
      busy = true;
      positions.set(current, scrollY);
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      oldOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      dialog.showModal();
      if (!reduced) await animate(100, 0, true);
      if (disposed) return;
      if (!pop) history.pushState(null, '', url.href);
      current = url.href;
      // Finish every outgoing pin/observer cleanup before the next page creates its triggers.
      flushSync(() => setPage(null));
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      ScrollTrigger.clearScrollMemory();
      window.scrollTo(0, 0);
      await frame();
      if (disposed) return;
      flushSync(() => setPage({about: pagePath(url) === '/about', navigated: true}));
      await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 300))]);
      await frame(); await frame();
      if (disposed) return;
      ScrollTrigger.refresh();
      let target: HTMLElement | null = null;
      try { target = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null; } catch { /* Invalid fragments still open the page. */ }
      const position = pop ? positions.get(url.href) : undefined;
      if (position !== undefined) window.scrollTo(0, position);
      else if (target?.dataset.scrollPosition) window.scrollTo(0, Number(target.dataset.scrollPosition));
      else if (target) target.scrollIntoView({behavior: 'instant'});
      ScrollTrigger.update();
      if (!reduced) await animate(0, -100, false);
      if (disposed) return;
      dialog.close();
      document.documentElement.style.overflow = oldOverflow;
      const focus = target || document.querySelector<HTMLElement>('main h1, main');
      if (focus) {
        const previous = focus.getAttribute('tabindex');
        focus.setAttribute('tabindex', '-1');
        focus.focus({preventScroll: true});
        focus.addEventListener('blur', () => {
          if (previous === null) focus.removeAttribute('tabindex'); else focus.setAttribute('tabindex', previous);
        }, {once: true});
      }
      busy = false;
      if (queued) { const next = queued; queued = null; void navigate(next.url, next.pop); }
    };

    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || !['/', '/about'].includes(pagePath(url)) || pagePath(url) === pagePath(new URL(current))) return;
      event.preventDefault();
      event.stopPropagation();
      void navigate(url);
    };
    const pop = () => { void navigate(new URL(location.href), true); };
    const cancel = (event: Event) => event.preventDefault();
    document.addEventListener('click', click, true);
    window.addEventListener('popstate', pop);
    dialog.addEventListener('cancel', cancel);
    return () => {
      disposed = true;
      animation?.kill();
      document.removeEventListener('click', click, true);
      window.removeEventListener('popstate', pop);
      dialog.removeEventListener('cancel', cancel);
      if (dialog.open) { dialog.close(); document.documentElement.style.overflow = oldOverflow; }
      history.scrollRestoration = previousRestoration;
    };
  }, []);

  return <>
    {page && children(page.about, page.navigated)}
    <dialog ref={curtain} className="page-navigation" aria-label="Opening page" aria-busy="true">
      <div className="page-navigation__steps" aria-hidden="true">
        {Array.from({length: 5}, (_, index) => <div className="page-navigation__step" key={index} />)}
      </div>
    </dialog>
  </>;
}
