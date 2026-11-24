import {useLayoutEffect, useRef, useState, type RefObject} from 'react';
import FlexCarousel, {type FlexCarouselController} from './components/FlexCarousel';
import {introCarouselItems} from './IntroCarousel';
import {projects} from './content';
import DecryptedText from './components/DecryptedText';

export function ExpandedWork({controllerRef, active, onActiveChange, onSelect}: {
  controllerRef: RefObject<FlexCarouselController | null>;
  active: number;
  onActiveChange: (index: number) => void;
  onSelect: (id: string) => void;
}) {
  const project = projects[active];
  const viewport = useRef<HTMLDivElement>(null);
  const [cardHeight, setCardHeight] = useState(0.8);
  useLayoutEffect(() => {
    if (!viewport.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const {width, height} = entry.contentRect;
      // Keep landscape screenshots fully visible on narrow screens.
      if (height > 0) setCardHeight(Math.min(0.8, width * 0.84 / 1.84 / height));
    });
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);
  return <section className="expanded-work" id="work" aria-labelledby="work-title" tabIndex={-1}>
    <div className="expanded-work__content">
      <header className="expanded-work__header">
        <h2 id="work-title">A few things I’ve shipped<span>.</span></h2>
        <span className="expanded-work__index">SELECTED WORK / {String(active + 1).padStart(2, '0')}—{String(projects.length).padStart(2, '0')}</span>
      </header>
      <div ref={viewport} className="expanded-work__viewport">
        <FlexCarousel controllerRef={controllerRef} items={introCarouselItems} preset="liquid" intro="none"
          cardHeight={cardHeight} fit="natural" gap={48} radius={12} captions={false}
          captureWheel={false} focusOnClick={false} onChange={onActiveChange}
          onSelect={index => onSelect(projects[index].id)} />
      </div>
      <div className="expanded-work__details">
        <div className="expanded-work__description">
          <span className="expanded-work__category">{project.category === 'product' ? 'PRODUCT' : 'CLIENT WORK'} / {project.year}</span>
          <h3><DecryptedText text={project.name} animateOn="inViewHover" speed={30} maxIterations={10} /></h3>
          <p>{project.headline}</p>
        </div>
        <button className="expanded-work__case" type="button" onClick={() => onSelect(project.id)}>
          Explore the project <span aria-hidden="true">↗</span>
        </button>
      </div>
      <footer className="expanded-work__footer">
        <span>SCROLL TO EXPLORE</span>
        <div className="expanded-work__steps" aria-label="Choose a project">
          {projects.map((item, index) => <button key={item.id} type="button" data-work-project={index} aria-label={`Show ${item.name}`}
            aria-pressed={active === index} onClick={event => {
              if (!event.currentTarget.closest<HTMLElement>('#work')?.dataset.projectPositions) {
                controllerRef.current?.setProgress(index / (projects.length - 1));
              }
            }}>
            <span>{String(index + 1).padStart(2, '0')}</span>
          </button>)}
        </div>
      </footer>
    </div>
  </section>;
}
