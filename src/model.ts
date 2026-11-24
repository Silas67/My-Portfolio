import {copy, projects, site, type Category, type Project} from './content';

export function filterProjects(items: Project[], category: Category) {
  return category === 'all' ? items : items.filter(item => item.category === category);
}

export function buildResume() {
  return [
    site.fullName,
    site.role + ' — ' + site.location,
    site.email + ' · ' + site.github,
    copy.available,
    '',
    copy.nowLabel + ': ' + copy.now,
    '',
    copy.selected,
    ...projects.map(p =>
      [p.name + ' — ' + p.headline, 'Role: ' + p.role, p.summary, 'Stack: ' + p.stack.join(', '), 'Result: ' + p.result].join('\n'),
    ),
    '',
    copy.skillsLabel,
    ...copy.skillGroups.map(g => g.join(': ')),
    '',
    copy.aboutLabel,
    copy.aboutBody,
    copy.consulting,
  ].join('\n\n');
}

/** Parametric surface used by the hero wire sculpture. */
export function surfacePoint(u: number, v: number, form: number): [number, number, number] {
  const tube = 0.39 + (form === 1 ? 0.11 * Math.cos(3 * u) : 0.075 * Math.sin(3 * u));
  const radius = 0.95 + tube * Math.cos(v);
  return [radius * Math.cos(u), radius * Math.sin(u), tube * Math.sin(v) + (form === 1 ? 0.18 * Math.sin(2 * u) : 0.07 * Math.cos(3 * u))];
}
