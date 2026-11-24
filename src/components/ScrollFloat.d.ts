import type {ComponentType, ReactNode} from 'react';
interface ScrollFloatProps {
  children: ReactNode;
  tag?: 'h2' | 'h3' | 'div' | 'span';
  containerClassName?: string;
  textClassName?: string;
  effect?: 'float' | 'flip' | 'scatter' | 'blur';
  splitBy?: 'chars' | 'words';
  direction?: 'up' | 'down';
  animationDuration?: number;
  ease?: string;
  scrollStart?: string;
  scrollEnd?: string;
  stagger?: number;
  distance?: number;
  stretch?: number;
  smoothing?: number;
}
declare const ScrollFloat: ComponentType<ScrollFloatProps>;
export default ScrollFloat;
