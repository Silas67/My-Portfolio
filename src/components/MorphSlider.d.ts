import type {HTMLAttributes} from 'react';

export interface MorphSliderItem {
  image: string;
  caption?: string;
}

export interface MorphSliderProps extends HTMLAttributes<HTMLDivElement> {
  items?: MorphSliderItem[];
  startIndex?: number;
  activeIndex?: number;
  transition?: 'melt' | 'ripple' | 'shear' | 'swirl';
  duration?: number;
  ease?: string;
  intensity?: number;
  scale?: number;
  aberration?: number;
  drift?: number;
  autoplay?: boolean;
  autoplayDelay?: number;
  loop?: boolean;
  radius?: number;
  overlayColor?: string;
  showCaptions?: boolean;
  showControls?: boolean;
  showIndicators?: boolean;
}

export default function MorphSlider(props: MorphSliderProps): import('react').ReactElement;
