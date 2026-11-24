import {useEffect, useState} from 'react';
import MorphSlider from './components/MorphSlider';

const portraits = [
  {image: '/identity/silas-about.jpg', caption: 'Portrait of Silas Ejimonye'},
  {image: '/identity/silas-working.jpg', caption: 'Silas at work'},
  {image: '/identity/silas-suited.jpg', caption: 'Silas in a suit'},
  {image: '/identity/silas-camera.jpg', caption: 'Silas with his camera'},
];

export function AboutPortrait({section}: {section: number}) {
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return <figure className="about-page__portrait" aria-label={portraits[section].caption}>
    <div className="about-page__portrait-frame">
      {reduced ? <img src={portraits[section].image} alt={portraits[section].caption} width="1472" height="1908" /> :
        <MorphSlider items={portraits} activeIndex={section} transition="melt" duration={1.1}
          intensity={0.35} aberration={0} drift={0} radius={0}
          showCaptions={false} showControls={false} showIndicators={false} />}
    </div>
  </figure>;
}
