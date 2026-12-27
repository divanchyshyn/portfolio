import { describe, expect, it } from 'vitest';
import { aiPractice, experience, profile, projects, skills } from './cv';

// Only rules the type checker cannot see. Repeating the content here would make
// every wording change a test change.

const duplicates = (items: string[]) => items.filter((item, i) => items.indexOf(item) !== i);

describe('experience', () => {
  it('runs from the current role backwards, without overlaps', () => {
    expect(experience[0].end).toBeUndefined();
    for (const [i, role] of experience.slice(1).entries()) {
      expect(role.end, `${role.company} needs an end month`).toBeDefined();
      expect(role.start < role.end!, `${role.company} ends before it starts`).toBe(true);
      expect(role.end! <= experience[i].start, `${role.company} overlaps the next role`).toBe(true);
    }
  });

  it('lists each technology once per role', () => {
    for (const role of experience) expect(duplicates(role.tech), role.company).toEqual([]);
  });
});

describe('skills', () => {
  it('lists each skill once across all groups', () => {
    expect(duplicates(skills.flatMap((group) => group.items))).toEqual([]);
  });
});

describe('links', () => {
  it('uses https everywhere', () => {
    const urls = [
      profile.linkedin,
      profile.github,
      aiPractice.link.url,
      ...experience.flatMap((role) => role.companyUrl ?? []),
      ...projects.flatMap((project) => [project.url, project.sourceUrl]),
    ];
    for (const url of urls) expect(url).toMatch(/^https:\/\//);
  });
});

describe('description', () => {
  it('fits in a search result', () => {
    expect(profile.description.length).toBeLessThanOrEqual(160);
  });
});
