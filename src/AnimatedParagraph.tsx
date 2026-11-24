import {useSyncExternalStore} from 'react';
import BlurText from './components/BlurText';

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const subscribe = (update: () => void) => {
  motionPreference.addEventListener('change', update);
  return () => motionPreference.removeEventListener('change', update);
};
const getReducedMotion = () => motionPreference.matches;

export function AnimatedParagraph({text, className = '', reveal}: {
  text: string;
  className?: string;
  reveal?: boolean;
}) {
  const reducedMotion = useSyncExternalStore(subscribe, getReducedMotion);
  const classes = `blur-paragraph ${className}`.trim();
  if (reducedMotion) return <p className={classes}>{text}</p>;
  // Preserve the paragraph's full space until the pinned intro reaches its reveal.
  if (reveal === false) return <p className={classes} style={{visibility: 'hidden'}}>{text}</p>;
  return <BlurText
    key={text}
    text={text}
    className={classes}
    animateBy="words"
    direction="bottom"
    delay={25}
    stepDuration={0.22}
    distance={16}
    blur={8}
    trigger={reveal === true ? 'load' : 'view'}
  />;
}
