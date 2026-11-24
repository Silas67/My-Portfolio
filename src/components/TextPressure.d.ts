import type {ComponentType} from 'react';

export interface TextPressureProps {
  as?: 'h1' | 'h2' | 'h3' | 'span';
  id?: string;
  text?: string;
  fontFamily?: string;
  fontUrl?: string;
  width?: boolean;
  weight?: boolean;
  italic?: boolean;
  alpha?: boolean;
  flex?: boolean;
  stroke?: boolean;
  scale?: boolean;
  radius?: number;
  smoothing?: number;
  idle?: 'none' | 'wave' | 'pulse';
  idleSpeed?: number;
  clickRipple?: boolean;
  textColor?: string;
  pressureColor?: string;
  strokeColor?: string;
  strokeWidth?: number;
  className?: string;
  minFontSize?: number;
}
declare const TextPressure: ComponentType<TextPressureProps>;
export default TextPressure;
