import {useCallback, useEffect, useState} from 'react';
import {copy, projects, site} from './content';
import {ResumeFolder} from './ResumeFolder';
import {PrintableResume} from './PrintableResume';
import {ThemeToggle} from './theme';
import {SiteHeader} from './SiteHeader';
import {HomeHero} from './HomeHero';
import {HowIWork} from './HowIWork';
import {AnimatedParagraph} from './AnimatedParagraph';
import DecryptedText from './components/DecryptedText';
import {useSmoothScroll} from './useSmoothScroll';
import {AboutPage} from './AboutPage';
import {StickyCursor} from './StickyCursor';
import {LogoContact} from './LogoContact';
import {PageEntrance} from './PageEntrance';
import {ContactHeading} from './ContactHeading';
import {ProjectSheet} from './ProjectSheet';
import {PageNavigation} from './PageNavigation';

function AnimatedHeading({text}: {text: string}) {
  return <DecryptedText
    text={text}
    animateOn="inViewHover"
    speed={35}
    maxIterations={12}
    scrambleColor="#d4a757"
  />;
}

export function App() {
  return <PageNavigation>{(about, navigated) => about ? <AboutPage /> : <Portfolio skipEntrance={navigated} />}</PageNavigation>;
}

function Portfolio({skipEntrance}: {skipEntrance: boolean}) {
  const [entering, setEntering] = useState(() => !skipEntrance && (!window.location.hash || window.location.hash === '#top'));
  const finishEntrance = useCallback(() => setEntering(false), []);
  const [selected, setSelected] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const project = projects.find(p => p.id === selected);
  const emailIsPlaceholder = site.email.includes('[PLACEHOLDER');
  useSmoothScroll(selected !== null || entering);

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    let cancelled = false;
    let frame = 0;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      frame = requestAnimationFrame(() => {
        if (target.dataset.scrollPosition) window.scrollTo(0, Number(target.dataset.scrollPosition));
        else target.scrollIntoView({behavior: 'instant'});
      });
    });
    return () => { cancelled = true; cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    document.title = 'Silas · Full-stack developer · Abuja / Remote';
  }, []);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 6000);
    return () => clearTimeout(timer);
  }, [notice]);

  async function copyEmail() {
    try { await navigator.clipboard.writeText(site.email); setNotice(copy.copied); }
    catch { setNotice(copy.copyFailed); }
  }

  return <>
    {entering && <PageEntrance onComplete={finishEntrance} />}
    <ThemeToggle />
    <StickyCursor />
    <a className="skip-link" href="#work">{copy.skip}</a>
    <div className="screen-content" inert={entering}>
      <SiteHeader />
      {!entering && <ResumeFolder />}
      <main>
        <HomeHero onSelect={setSelected} entranceReady={!entering} />

        <HowIWork />

        <LogoContact>
        <section className="contact-section section-shell" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <ContactHeading />
          <div className="contact-layout">
            <div>
              <h3><AnimatedHeading text={copy.contactTitleA} /><br /><span className="contact-reply"><AnimatedHeading text={copy.contactTitleB} /></span><span className="contact-star" aria-hidden="true">✳</span></h3>
              <AnimatedParagraph text={copy.contactBody} />
            </div>
            <div className="contact-details">
              <span className="contact-email">{site.email}</span>
              <div className="contact-links">
                <a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a>
                <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              </div>
              <button className="primary-action" onClick={copyEmail} disabled={emailIsPlaceholder} title={emailIsPlaceholder ? 'Set your email in src/content.ts' : undefined}>
                {copy.copyEmail}<span aria-hidden="true">↗</span>
              </button>

            </div>
          </div>
        </section>
        </LogoContact>
      </main>
    </div>

    <PrintableResume />

    <ProjectSheet project={project} onClose={() => setSelected(null)} onNavigate={setSelected} />
    <div className={'toast ' + (notice ? 'is-visible' : '')} role="status" aria-live="polite">{notice}</div>
  </>;
}
