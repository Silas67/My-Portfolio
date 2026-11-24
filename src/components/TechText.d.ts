import type {CSSProperties, ComponentType} from 'react';

export interface TechTextProps {
  fitMode?: 'contain' | 'native';
  maxDpr?: number;
  onBoundsChange?: (bounds: {right: number; bottom: number}) => void;
  imageFill?: {
    src: string;
    sourceRect?: [number, number, number, number];
    /** Position and width as fractions of the word's ink bounds. */
    placement?: [number, number, number];
  };
  stretch?: boolean;
  text?: string;
  fontFamily?: string;
  fontWeight?: number;
  fontSize?: number;
  letterSpacing?: number;
  color?: string;
  accentColor?: string;
  align?: 'left' | 'center' | 'right';
  reach?: number;
  softness?: number;
  dashLength?: number;
  dashGap?: number;
  strokeWidth?: number;
  lineStyle?: 'dashed' | 'solid';
  reveal?: 'letter' | 'area';
  specks?: number;
  selection?: boolean;
  labels?: boolean;
  draggable?: boolean;
  bounce?: number;
  sweep?: boolean;
  speed?: number;
  clickKick?: boolean;
  intro?: 'none' | 'type' | 'assemble' | 'metrics';
  introDuration?: number;
  guides?: boolean;
  className?: string;
  style?: CSSProperties;
}

declare const TechText: ComponentType<TechTextProps>;
export default TechText;
