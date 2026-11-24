import {describe, it, expect} from 'vitest';
import {copy, projects, site, type Category} from '../src/content';
import {buildResume, filterProjects, surfacePoint} from '../src/model';

describe('portfolio content', () => {
  it('has five distinct, complete case studies', () => {
    expect(projects).toHaveLength(5);
    expect(new Set(projects.map(p => p.id)).size).toBe(5);
    for (const p of projects) {
      expect(p.problem.length).toBeGreaterThan(40);
      expect(p.built.length).toBeGreaterThanOrEqual(3);
      expect(p.stack.length).toBeGreaterThanOrEqual(3);
      expect(p.change.length).toBeGreaterThan(20); // "One thing I'd change" on every project
      expect(p.result.length).toBeGreaterThan(0);
      // OurHouseHelp must never claim Silas founded it
      if (p.id === 'ourhousehelp') expect(p.role).toMatch(/^Software engineer/);
    }
  });
  for (const category of ['all', 'product', 'client', 'tool'] as Category[]) {
    it('filters ' + category, () => {
      const selected = filterProjects(projects, category);
      expect(selected.length).toBe(category === 'all' ? 5 : projects.filter(p => p.category === category).length);
      if (category !== 'all') expect(selected.every(p => p.category === category)).toBe(true);
    });
  }
  it('downloads a complete resume', () => {
    const text = buildResume();
    expect(text).toContain(site.email);
    projects.forEach(p => expect(text).toContain(p.name));
    copy.skillGroups.forEach(g => expect(text).toContain(g[0]));
    expect(text).toContain(copy.consulting);
  });
  it('never invents metrics — results are placeholders or user-supplied', () => {
    projects.forEach(p => expect(p.result).not.toMatch(/\d+%/));
  });
});

describe('sculpture geometry', () => {
  it('surface wraps continuously', () => {
    for (const form of [0, 1]) {
      const first = surfacePoint(0, 0, form), last = surfacePoint(Math.PI * 2, Math.PI * 2, form);
      first.forEach((v, i) => expect(v).toBeCloseTo(last[i], 8));
    }
  });
  it('both forms produce finite bounded geometry', () => {
    for (const form of [0, 1]) for (let u = 0; u < 6.3; u += .1) for (let v = 0; v < 6.3; v += .3)
      for (const value of surfacePoint(u, v, form)) { expect(Number.isFinite(value)).toBe(true); expect(Math.abs(value)).toBeLessThan(1.7); }
  });
  it('switching form changes the geometry', () => {
    expect(surfacePoint(.7, .4, 0)).not.toEqual(surfacePoint(.7, .4, 1));
  });
});
