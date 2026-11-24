import type {ComponentType, CSSProperties, Ref} from 'react';

export interface FlexCarouselItem {
  src: string;
  title?: string;
  subtitle?: string;
  alt?: string;
}

export interface FlexCarouselController {
  setProgress: (progress: number) => void;
}

export interface FlexCarouselProps {
  items: FlexCarouselItem[];
  controllerRef?: Ref<FlexCarouselController>;
  preset?: string;
  intro?: 'none' | 'rise' | 'bloom' | 'spin' | 'deal' | 'fade';
  cardHeight?: number;
  gap?: number;
  radius?: number;
  fit?: 'natural' | 'portrait' | 'square' | 'landscape';
  squeeze?: number;
  focusOnClick?: boolean;
  autoplay?: boolean;
  captions?: boolean;
  captureWheel?: boolean;
  onChange?: (index: number, item: FlexCarouselItem) => void;
  onSelect?: (index: number, item: FlexCarouselItem) => void;
  className?: string;
  style?: CSSProperties;
}

declare const FlexCarousel: ComponentType<FlexCarouselProps>;
export default FlexCarousel;
