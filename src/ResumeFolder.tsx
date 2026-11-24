import {useLayoutEffect, useRef, useState} from 'react';
import {gsap} from 'gsap';
import Folder from './components/Folder';
import {site} from './content';
import {buildResume} from './model';
import {useTheme} from './theme';
import './resume-folder.css';

const documents = [
  {title: 'CV · PDF', description: 'Download my CV'},
  {title: 'Resume · TXT', description: 'A plain text copy'},
  {title: 'Print resume', description: 'Print or save as PDF'},
];

export function ResumeFolder() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const position = useRef<HTMLDivElement>(null);
  const {theme} = useTheme();

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      gsap.fromTo(root.current, {autoAlpha: 0, y: -12}, {autoAlpha: 1, y: 0,
        duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.15, ease: 'power3.out'});
    }, root);
    return () => context.revert();
  }, []);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add({mobile: '(max-width: 600px)', desktop: '(min-width: 601px)', reduced: '(prefers-reduced-motion: reduce)'}, context => {
      const {mobile, reduced} = context.conditions!;
      gsap.to(position.current, {scale: open ? (mobile ? 0.45 : 0.6) : 0.2,
        x: open ? (mobile ? -38 : -75) : 0, y: open ? 125 : 0,
        duration: reduced ? 0 : 0.4, ease: 'power3.out', overwrite: true});
    });
    return () => media.revert();
  }, [open]);

  function activate(_: unknown, index: number) {
    if (index === 2) { window.print(); return; }
    const link = document.createElement('a');
    const url = index === 1 ? URL.createObjectURL(new Blob(['\uFEFF' + buildResume()], {type: 'text/plain;charset=utf-8'})) : site.cvUrl;
    link.href = url;
    link.download = index === 1 ? 'silas-resume.txt' : 'Ejimonye Silas Chibuike - CV.pdf';
    document.body.append(link); link.click(); link.remove();
    if (index === 1) window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <aside ref={root} className="resume-folder" aria-label="Resume documents" data-open={open}>
    <div ref={position} className="resume-folder__position">
      <Folder items={documents} label="Resume" mode="flap" variant="solid" layout="spread"
        color="#f26060" paperColor="#ffffff" tabPosition="right" size={1.3} openOn="click"
        open={open} onOpenChange={setOpen} onItemClick={activate} tilt={0.5} speed={1} bounce={0.4}
        peek intro draggable zoomOnClick theme={theme} />
    </div>
    <span className="resume-folder__caption" aria-hidden="true">{open ? 'Choose a document' : 'CV / RESUME'}</span>
  </aside>;
}
