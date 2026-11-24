import {useEffect} from 'react';
import {SiteHeader} from './SiteHeader';
import {ThemeToggle} from './theme';
import {StickyCursor} from './StickyCursor';
import {useSmoothScroll} from './useSmoothScroll';
import {ResumeFolder} from './ResumeFolder';
import {PrintableResume} from './PrintableResume';
import {AboutStory} from './AboutStory';
import './about-page.css';

export function AboutPage() {
  useSmoothScroll(false);
  useEffect(() => { document.title = 'About Silas · AGBK'; }, []);
  return <>
    <ThemeToggle /><SiteHeader /><StickyCursor /><ResumeFolder /><PrintableResume />
    <AboutStory />
  </>;
}
