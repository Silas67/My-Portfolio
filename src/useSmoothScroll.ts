import {useEffect, useRef} from 'react';
import Lenis from 'lenis';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {gsap} from 'gsap';

export function useSmoothScroll(paused: boolean) {
  const instance = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      smoothWheel: true,
      syncTouch: false,
      respectReducedMotion: true,
      lerp: 0.1,
    });
    instance.current = lenis;
    const navigateWork = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      const projectButton = event.target instanceof Element ? event.target.closest<HTMLElement>('button[data-work-project]') : null;
      const work = document.getElementById(projectButton ? 'work' : link?.hash.slice(1) || 'work');
      if ((!link && !projectButton) || !work?.dataset.scrollPosition || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      // Let the navigation's own click handler close its menu before Lenis runs.
      const positions: number[] = JSON.parse(work.dataset.projectPositions || '[]');
      lenis.scrollTo(projectButton ? positions[Number(projectButton.dataset.workProject)] : Number(work.dataset.scrollPosition));
      if (link) work.focus({preventScroll: true});
      history.replaceState(null, '', `#${work.id}`);
    };
    document.addEventListener('click', navigateWork);
    lenis.on('scroll', ScrollTrigger.update);
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
      document.removeEventListener('click', navigateWork);
      lenis.destroy();
      instance.current = null;
    };
  }, []);

  useEffect(() => {
    if (paused) instance.current?.stop();
    else instance.current?.start();
  }, [paused]);
}
