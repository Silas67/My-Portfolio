import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {gsap} from 'gsap';
import {springValue, type MotionValue} from 'motion';
import './sticky-cursor.css';

type MagneticTarget = {
  element: HTMLElement;
  offset: {x: number; y: number};
  originalTranslate: string;
  rect: {left: number; top: number; width: number; height: number};
  surface: {x: number; y: number; angle: number; stretchX: number; stretchY: number};
  x: MotionValue<number>;
  y: MotionValue<number>;
};

// Spring settings from the supplied cursor and magnetic wrapper examples.
const cursorSpring = {damping: 20, stiffness: 300, mass: 0.5};
const magnetSpring = {damping: 5, stiffness: 350, mass: 0.5};
const magneticSelector = '[data-magnetic-target], a[href]:not([aria-disabled="true"]):not([data-magnetic-skip]), button:not(:disabled):not([aria-disabled="true"])';
const attractionRadius = 64;

export function StickyCursor() {
  const [host, setHost] = useState<HTMLElement>(() => document.body);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateHost = () => {
      const dialogs = Array.from(document.querySelectorAll<HTMLDialogElement>('dialog[open]'));
      setHost(dialogs.at(-1) || document.body);
    };
    const observer = new MutationObserver(updateHost);
    observer.observe(document.body, {subtree: true, attributes: true, attributeFilter: ['open']});
    updateHost();
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const element = cursor.current;
    if (!element) return;
    const media = gsap.matchMedia();
    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      gsap.set(element, {xPercent: -50, yPercent: -50, autoAlpha: 0});
      const mouseX = springValue<number>(0, cursorSpring);
      const mouseY = springValue<number>(0, cursorSpring);
      const setX = gsap.quickSetter(element, 'x', 'px');
      const setY = gsap.quickSetter(element, 'y', 'px');
      mouseX.on('change', value => setX(value));
      mouseY.on('change', value => setY(value));
      const targets = new Map<HTMLElement, MagneticTarget>();
      let active: MagneticTarget | null = null;
      let shown = false;
      let measuredAt = -Infinity;
      let candidates: {element: HTMLElement; rect: MagneticTarget['rect']}[] = [];
      const nearbyTarget = (x: number, y: number) => {
        // Batch layout reads before any spring/style updates, and reuse the bounds
        // between measurements rather than scanning the page on every mouse move.
        if (performance.now() - measuredAt > 150) {
          candidates = [];
          host.querySelectorAll<HTMLElement>(magneticSelector).forEach(candidate => {
            if (candidate.closest('[inert], [hidden]') || !candidate.getClientRects().length) return;
            const style = getComputedStyle(candidate);
            if (style.visibility !== 'visible' || style.display === 'none' || Number(style.opacity) === 0) return;
            const box = candidate.getBoundingClientRect();
            const offset = targets.get(candidate)?.offset;
            const rect = {left: box.left - (offset?.x || 0), top: box.top - (offset?.y || 0), width: box.width, height: box.height};
            if (rect.width && rect.height && rect.left < innerWidth && rect.top < innerHeight && rect.left + rect.width > 0 && rect.top + rect.height > 0) candidates.push({element: candidate, rect});
          });
          measuredAt = performance.now();
        }
        let nearest: HTMLElement | null = null;
        let nearestDistance = attractionRadius;
        candidates.forEach(candidate => {
          const r = candidate.rect;
          const dx = Math.max(r.left - x, 0, x - r.left - r.width);
          const dy = Math.max(r.top - y, 0, y - r.top - r.height);
          const distance = Math.hypot(dx, dy);
          const score = distance - (active?.element === candidate.element ? 8 : 0);
          if (distance > attractionRadius || score >= nearestDistance) return;
          // Don't attract to controls hidden behind a sheet, a clipped carousel,
          // or another section, even when their layout bounds are nearby.
          const offset = targets.get(candidate.element)?.offset;
          const hitLeft = r.left + (offset?.x || 0);
          const hitTop = r.top + (offset?.y || 0);
          const hit = document.elementFromPoint(
            gsap.utils.clamp(0, innerWidth - 1, gsap.utils.clamp(hitLeft + 1, hitLeft + r.width - 1, x)),
            gsap.utils.clamp(0, innerHeight - 1, gsap.utils.clamp(hitTop + 1, hitTop + r.height - 1, y)),
          );
          if (!hit || !candidate.element.contains(hit)) return;
          nearest = candidate.element;
          nearestDistance = score;
        });
        return nearest;
      };
      const apply = (target: MagneticTarget) => {
        target.element.style.translate = active !== target && Math.abs(target.offset.x) < 0.01 && Math.abs(target.offset.y) < 0.01
          ? target.originalTranslate : `${target.offset.x}px ${target.offset.y}px`;
      };
      const applySurface = (target: MagneticTarget) => {
        const {x, y, angle, stretchX, stretchY} = target.surface;
        target.element.style.setProperty('--magnet-x', `${x}px`);
        target.element.style.setProperty('--magnet-y', `${y}px`);
        target.element.style.setProperty('--magnet-angle', `${angle}rad`);
        target.element.style.setProperty('--magnet-stretch-x', String(stretchX));
        target.element.style.setProperty('--magnet-stretch-y', String(stretchY));
      };
      const release = () => {
        if (!active) return;
        const target = active;
        active = null;
        delete target.element.dataset.magneticActive;
        gsap.to(target.surface, {x: 0, y: 0, angle: 0, stretchX: 1, stretchY: 1,
          duration: 0.35, ease: 'elastic.out(1, 0.5)', overwrite: true, onUpdate: () => applySurface(target)});
        target.x.set(0);
        target.y.set(0);
      };
      const activate = (target: HTMLElement) => {
        if (active?.element === target) return active;
        release();
        let record = targets.get(target);
        const rect = target.getBoundingClientRect();
        if (!record) {
          record = {element: target, offset: {x: 0, y: 0}, surface: {x: 0, y: 0, angle: 0, stretchX: 1, stretchY: 1}, originalTranslate: target.style.translate, rect,
            x: springValue<number>(0, magnetSpring), y: springValue<number>(0, magnetSpring)};
          const current = record;
          record.x.on('change', value => { current.offset.x = value; apply(current); });
          record.y.on('change', value => { current.offset.y = value; apply(current); });
          targets.set(target, record);
          target.dataset.magneticKind = target.tagName === 'A' || target.matches('.cover-menu-toggle, [data-magnetic-target]') ? 'link' : 'button';
        }
        record.rect = {left: rect.left - record.offset.x, top: rect.top - record.offset.y, width: rect.width, height: rect.height};
        const compact = rect.width <= 110 && rect.height <= 80;
        target.dataset.magneticCompact = String(compact);
        target.style.setProperty('--magnet-width', `${compact ? Math.max(60, rect.width + 16, rect.height + 16) : rect.width + 16}px`);
        target.style.setProperty('--magnet-height', `${compact ? Math.max(60, rect.width + 16, rect.height + 16) : rect.height + 16}px`);
        target.dataset.magneticActive = 'true';
        active = record;
        return record;
      };
      const hide = () => {
        release();
        shown = false;
        delete document.documentElement.dataset.stickyCursor;
        delete element.dataset.stuck;
        mouseX.jump(mouseX.get());
        mouseY.jump(mouseY.get());
        gsap.set(element, {autoAlpha: 0});
      };
      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        if (!shown) {
          mouseX.jump(event.clientX);
          mouseY.jump(event.clientY);
          gsap.set(element, {x: event.clientX, y: event.clientY, autoAlpha: 1});
          document.documentElement.dataset.stickyCursor = 'true';
          shown = true;
        }
        const direct = event.target instanceof Element ? event.target.closest<HTMLElement>(magneticSelector) : null;
        const editing = event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable="true"], [role="button"]');
        const target = direct || (!editing ? nearbyTarget(event.clientX, event.clientY) : null);
        mouseX.set(event.clientX); mouseY.set(event.clientY);
        if (target) {
          const record = activate(target);
          const rect = record.rect;
          const dx = event.clientX - (rect.left + rect.width / 2);
          const dy = event.clientY - (rect.top + rect.height / 2);
          const distance = Math.max(Math.abs(dx), Math.abs(dy));
          const compact = target.dataset.magneticCompact === 'true';
          const stretchX = gsap.utils.clamp(0, 1, distance / Math.max(1, rect.height / 2));
          const stretchY = gsap.utils.clamp(0, 1, distance / Math.max(1, rect.width / 2));
          // An ellipse repeats every half-turn. Take the shortest rotation so crossing
          // the atan2 seam doesn't spin the highlight all the way around.
          const angle = Math.atan2(dy, dx);
          const delta = angle - record.surface.angle;
          const nearestAngle = record.surface.angle + Math.atan2(Math.sin(2 * delta), Math.cos(2 * delta)) / 2;
          gsap.to(record.surface, {x: dx * 0.1, y: dy * 0.1,
            angle: compact ? nearestAngle : 0,
            stretchX: 1 + stretchX * (compact ? 0.3 : 0.04), stretchY: 1 - stretchY * (compact ? 0.2 : 0.06),
            duration: 0.12, ease: 'power2.out', overwrite: true, onUpdate: () => applySurface(record)});
          record.x.set(gsap.utils.clamp(-20, 20, dx * 0.22));
          record.y.set(gsap.utils.clamp(-18, 18, dy * 0.22));
          // The control supplies the solid highlight, keeping its content above it.
          gsap.set(element, {autoAlpha: !direct || target.matches('.stairs-menu__links .stairs-menu__label') ? 1 : 0});
          element.dataset.stuck = 'true';
        } else {
          release();
          gsap.set(element, {autoAlpha: 1});
          delete element.dataset.stuck;
        }
      };
      const key = (event: KeyboardEvent) => { if (event.key === 'Tab') hide(); };
      const scroll = () => { measuredAt = -Infinity; release(); delete element.dataset.stuck; if (shown) gsap.set(element, {autoAlpha: 1}); };
      const resize = () => { measuredAt = -Infinity; hide(); };
      document.addEventListener('pointermove', move, {passive: true});
      document.addEventListener('scroll', scroll, {passive: true, capture: true});
      document.documentElement.addEventListener('pointerleave', hide);
      window.addEventListener('blur', hide);
      window.addEventListener('resize', resize);
      document.addEventListener('keydown', key);
      return () => {
        hide();
        mouseX.destroy();
        mouseY.destroy();
        targets.forEach(target => {
          target.x.destroy();
          target.y.destroy();
          gsap.killTweensOf(target.surface);
          target.element.style.translate = target.originalTranslate;
          delete target.element.dataset.magneticKind;
          delete target.element.dataset.magneticActive;
          delete target.element.dataset.magneticCompact;
          ['x', 'y', 'angle', 'stretch-x', 'stretch-y', 'width', 'height'].forEach(property => target.element.style.removeProperty(`--magnet-${property}`));
        });
        document.removeEventListener('pointermove', move);
        document.removeEventListener('scroll', scroll, {capture: true});
        document.documentElement.removeEventListener('pointerleave', hide);
        window.removeEventListener('blur', hide);
        window.removeEventListener('resize', resize);
        document.removeEventListener('keydown', key);
      };
    });
    return () => media.revert();
  }, [host]);

  return createPortal(<div ref={cursor} className="sticky-cursor" aria-hidden="true" />, host);
}
