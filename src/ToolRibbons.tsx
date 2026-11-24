import {useId, useLayoutEffect, useRef} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {copy} from './content';
import './tool-ribbons.css';

gsap.registerPlugin(ScrollTrigger);

const tools = copy.skillGroups[0][1].split(' · ');
const rows = [tools.slice(0, 3), tools.slice(3, 5), tools.slice(5)];
const curves = [
  'M-1440 130 Q-1080 35 -720 130 T0 130 T720 130 T1440 130 T2160 130 T2880 130 T3600 130',
  'M-1440 125 Q-1080 220 -720 125 T0 125 T720 125 T1440 125 T2160 125 T2880 125 T3600 125',
  'M-1440 140 Q-1080 70 -720 140 T0 140 T720 140 T1440 140 T2160 140 T2880 140 T3600 140',
];

export function ToolRibbons() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!section.current) return;
    const root = section.current;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({scrollTrigger: {
        id: 'tool-ribbons', trigger: root, start: 'top bottom', end: 'bottom top',
        scrub: 0.55, invalidateOnRefresh: true,
      }});
      root.querySelectorAll('.tool-ribbons__row').forEach((row, index) => {
        const from = [60, -340, 120][index];
        const to = [-380, 220, -520][index];
        timeline.fromTo(row.querySelectorAll('textPath'), {
          attr: {startOffset: (_: number, element: SVGTextPathElement) => Number(element.dataset.offset) + from},
        }, {
          attr: {startOffset: (_: number, element: SVGTextPathElement) => Number(element.dataset.offset) + to},
          ease: 'none', duration: 1,
        }, 0);
      });
    }, root);
    return () => media.revert();
  }, []);

  return <section ref={section} className="tool-ribbons" aria-labelledby={`${id}-title`}>
    <div className="tool-ribbons__heading section-shell"><h3 id={`${id}-title`}>Tools I build with</h3></div>
    <ul className="tool-ribbons__list" aria-label="Core technologies">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
    <div className="tool-ribbons__visual" aria-hidden="true">
      {rows.map((row, index) => {
        const tile = row.join('  ✦  ') + '  ✦  ';
        const length = row.reduce((sum, tool) => sum + tool.length * 36 + 80, 0);
        return <svg className="tool-ribbons__row" key={index} viewBox="0 0 1440 200" preserveAspectRatio="xMidYMid slice" focusable="false">
          <defs><path id={`${id}-curve-${index}`} d={curves[index]} /></defs>
          <text>
            {Array.from({length: 8}, (_, repeat) => <textPath key={repeat} href={`#${id}-curve-${index}`}
              data-offset={(repeat - 1) * length} startOffset={(repeat - 1) * length}
              textLength={length - 32} lengthAdjust="spacingAndGlyphs">{tile}</textPath>)}
          </text>
        </svg>;
      })}
    </div>
  </section>;
}
