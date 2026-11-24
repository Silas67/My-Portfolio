import {useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import TechText from './components/TechText';
import SplitText from './components/SplitText';
import {HeroLabel} from './HeroLabels';

function NameWord({text}: {text: string}) {
  const root = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState(0);
  const [entered, setEntered] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const finish = useCallback(() => setEntered(true), []);
  const painted = useCallback(() => { if (root.current) root.current.dataset.rendered = 'true'; }, []);
  const interactive = entered && !reduced && fontSize > 0;

  useLayoutEffect(() => {
    if (!interactive && root.current) delete root.current.dataset.rendered;
  }, [interactive]);

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useLayoutEffect(() => {
    const node = root.current;
    if (!node) return;
    const measure = () => setFontSize(parseFloat(getComputedStyle(node).fontSize));
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    measure();
    return () => observer.disconnect();
  }, []);

  return <span ref={root} className="about-name-word" data-interactive={interactive}>
    <span className="about-name-word__reveal">
      <SplitText text={text} tag="span" effect="flip" splitType="chars" trigger="load"
        delay={50} duration={1.25} staggerFrom="start" mask={false} loop={false} textAlign="left"
        color="currentColor" onLetterAnimationComplete={finish} />
    </span>
    {interactive && <TechText text={text} className="about-name-word__canvas" fontFamily="Anton, sans-serif"
      fontSize={fontSize} fontWeight={400} letterSpacing={-0.025} fitMode="native" align="left"
      maxDpr={1.5} sweep={false} labels={false} specks={0} intro="none" onBoundsChange={painted} />}
  </span>;
}

export function AboutName() {
  return <h1 className="about-page__name" aria-label="Ejimonye Silas Chibuike (AGBK)">
    <span className="about-page__name-line"><NameWord text="EJIMONYE SILAS" /></span>
    <span className="about-page__name-line about-page__name-line--second"><NameWord text="CHIBUIKE" />
      <span className="about-page__alias"><HeroLabel text="(AGBK)" /></span>
    </span>
  </h1>;
}
