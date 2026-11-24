import {useCallback, useLayoutEffect, useRef, useState} from 'react';
import {gsap} from 'gsap';
import CountUp from './components/CountUp';
import './page-entrance.css';

export function PageEntrance({onComplete}: {onComplete: () => void}) {
  const overlay = useRef<HTMLDivElement>(null);
  const exit = useRef<gsap.core.Timeline | null>(null);
  const [ready, setReady] = useState(false);
  const finishCount = useCallback(() => { exit.current?.play(); }, []);

  useLayoutEffect(() => {
    if (!overlay.current) return;
    const panel = overlay.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const width = window.innerWidth;
    const height = window.innerHeight;
    const curve = Math.min(300, height * 0.3);
    const path = panel.querySelector('path')!;
    const svg = panel.querySelector('svg')!;
    svg.setAttribute('viewBox', `0 0 ${width} ${height + curve}`);
    panel.style.setProperty('--entrance-curve', `${curve}px`);
    const curved = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height + curve * 2} 0 ${height} Z`;
    const flat = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height} 0 ${height} Z`;
    path.setAttribute('d', curved);
    let disposed = false;
    let fontTimeout = 0;
    const context = gsap.context(() => {
      if (preference.matches) {
        queueMicrotask(() => { if (!disposed) onComplete(); });
        return;
      }
      const timeline = gsap.timeline({paused: true, onComplete});
      exit.current = timeline;
      timeline.to(panel.querySelector('.page-entrance__identity'), {autoAlpha: 0, y: -24, duration: 0.25, ease: 'power2.out'}, 0.15)
        .to(panel, {y: -(height + curve), duration: 0.9, ease: 'power3.inOut'}, 0.3)
        .to(path, {attr: {d: flat}, duration: 0.9, ease: 'power3.inOut'}, 0.35)
        .fromTo(document.querySelector('.home-cover__content'), {y: 48, scale: 0.98, autoAlpha: 0}, {
          y: 0, scale: 1, autoAlpha: 1, duration: 0.9, ease: 'power3.out',
        }, 0.4);

      const timeout = new Promise(resolve => { fontTimeout = window.setTimeout(resolve, 800); });
      Promise.race([document.fonts.load('500 100px "Cabinet Grotesk"').catch(() => undefined), timeout]).then(() => {
        if (!disposed) setReady(true);
      });
    }, panel);
    const skip = (event: KeyboardEvent) => { if (event.key === 'Escape') onComplete(); };
    const preferenceChanged = () => { if (preference.matches) onComplete(); };
    window.addEventListener('keydown', skip);
    window.addEventListener('resize', onComplete);
    preference.addEventListener('change', preferenceChanged);
    return () => {
      disposed = true;
      window.clearTimeout(fontTimeout);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('resize', onComplete);
      preference.removeEventListener('change', preferenceChanged);
      context.revert();
      exit.current = null;
    };
  }, [onComplete]);

  return <div ref={overlay} className="page-entrance" role="status" aria-label="Opening AGBK portfolio">
    <svg className="page-entrance__surface" preserveAspectRatio="none" aria-hidden="true"><path /></svg>
    <div className="page-entrance__identity" aria-hidden="true">
      <span className="page-entrance__brand">AGBK</span>
      <div className="page-entrance__counter"><CountUp from={0} to={1000000} mode="count" easing="spring"
        trigger="view" direction="up" duration={3} delay={0.5} decimals={2} separator="," prefix="$"
        format="standard" replayOnHover={false} startWhen={ready} onEnd={finishCount} /></div>
      <p className="page-entrance__caption">Loading portfolio</p>
    </div>
  </div>;
}
