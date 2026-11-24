import {copy, projects, site} from './content';

export function PrintableResume() {
  return <section className="print-resume" aria-label={copy.printable}>
      <h1>{site.fullName}</h1>
      <h2>{site.role}</h2>
      <p>{site.location} · {site.email} · {site.github}</p>
      <p>{copy.available}</p>
      <p>{copy.intro}</p>
      <h2>{copy.selected}</h2>
      {projects.map(p => <article key={p.id}>
        <h3>{p.name} — {p.headline}</h3>
        <p>{p.role}</p>
        <p>{p.summary}</p>
        <p>Stack: {p.stack.join(', ')}</p>
        <p>{p.result}</p>
      </article>)}
      <h2>{copy.skillsLabel}</h2>
      {copy.skillGroups.map(g => <p key={g[0]}>{g.join(': ')}</p>)}
      <h2>{copy.aboutLabel}</h2>
      <p>{copy.aboutBody}</p>
      <p>{copy.consulting}</p>
    </section>;
}
