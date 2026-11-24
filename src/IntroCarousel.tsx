import {useState, type RefObject} from 'react';
import FlexCarousel, {type FlexCarouselController} from './components/FlexCarousel';
import {projects} from './content';

export const introCarouselItems = projects.map(project => ({
  src: project.image,
  title: project.name,
  subtitle: project.headline,
  alt: `${project.name} website screenshot`,
}));

export function IntroCarousel({controllerRef, onActiveChange, onSelect}: {
  controllerRef: RefObject<FlexCarouselController | null>;
  onActiveChange?: (index: number) => void;
  onSelect?: (id: string) => void;
}) {
  const [active, setActive] = useState(0);
  return <aside className="intro-carousel" aria-label="A preview of my projects">
    <div className="intro-carousel__eyebrow"><span>A FEW THINGS I’VE SHIPPED</span><span aria-hidden="true">↗</span></div>
    <div className="intro-carousel__viewport">
      <FlexCarousel
        controllerRef={controllerRef}
        items={introCarouselItems}
        preset="liquid"
        intro="none"
        cardHeight={0.54}
        fit="natural"
        gap={24}
        radius={12}
        captureWheel={false}
        focusOnClick={false}
        onSelect={index => onSelect?.(projects[index].id)}
        onChange={index => {
          setActive(index);
          onActiveChange?.(index);
        }}
      />
    </div>
    <div className="intro-carousel__footer">
      <span>SCROLL TO EXPLORE</span>
      <div className="intro-carousel__steps" aria-label="Choose a project">
        {introCarouselItems.map((item, index) => <button
          type="button"
          key={item.src}
          aria-label={`Show ${item.title}`}
          aria-pressed={active === index}
          onClick={() => controllerRef.current?.setProgress(index / Math.max(1, introCarouselItems.length - 1))}
        ><span /></button>)}
      </div>
    </div>
  </aside>;
}
