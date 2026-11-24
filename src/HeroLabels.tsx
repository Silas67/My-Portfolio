import {useEffect, useState} from 'react';
import SplitText from './components/SplitText';

export function HeroLabel({text, align = 'left'}: {text: string; align?: 'left' | 'right'}) {
  return <SplitText text={text} tag="span" effect="flip" splitType="chars" trigger="view"
    hoverEffect="wave" delay={50} duration={1.25} staggerFrom="start" mask={false} loop={false}
    textAlign={align} color="currentColor" accentColor="currentColor" rootMargin="0px" />;
}

const abujaTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
});

function AbujaClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let timer = 0;
    const update = () => {
      setNow(new Date());
      timer = window.setTimeout(update, 1000 - Date.now() % 1000);
    };
    update();
    return () => window.clearTimeout(timer);
  }, []);
  return <time dateTime={now.toISOString()} aria-label={`Current time in Abuja: ${abujaTime.format(now)}`}>
    {abujaTime.format(now)} <span className="cover-location__zone">WAT</span>
  </time>;
}

export function HeroMetadata({ready}: {ready: boolean}) {
  return <div className="cover-meta">
    <div className="cover-location">
      {ready ? <HeroLabel text="ABUJA, NG" /> : <span>ABUJA, NG</span>}
      <span className="cover-location__divider" aria-hidden="true">/</span>
      <AbujaClock />
    </div>
    <a className="cover-availability" href="#contact">
      <span className="cover-availability__dot" aria-hidden="true" />
      {ready ? <HeroLabel text="Available remotely ↗" align="right" /> : <span>Available remotely ↗</span>}
    </a>
  </div>;
}
