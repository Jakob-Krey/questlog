import { describe, expect, it, vi } from 'vitest';

vi.mock('../../src/lib/firebase', () => ({ auth: { currentUser: null } }));

const { normalizeLabel, plainContent, tasksForLabel } = await import('../../src/lib/todoist');

describe('normalizeLabel', () => {
  it('leer bleibt leer', () => expect(normalizeLabel('  ')).toBe(''));
  it('entfernt @ und schreibt klein', () => expect(normalizeLabel(' @Quest-Studium ')).toBe('quest-studium'));
  it('verlangt das Präfix quest-', () => {
    expect(normalizeLabel('studium')).toBeNull();
    expect(normalizeLabel('quest-')).toBeNull();
    expect(normalizeLabel('quest-zwei worte')).toBeNull();
  });
});

describe('tasksForLabel', () => {
  const task = { id: '1', content: 'A', priority: 1, due: null, url: 'u' };
  const all = { 'quest-studium': [task] };
  it('findet Aufgaben unabhängig von der Schreibweise', () => expect(tasksForLabel(all, 'Quest-Studium')).toEqual([task]));
  it('ohne Label oder ohne Treffer leer', () => {
    expect(tasksForLabel(all, undefined)).toEqual([]);
    expect(tasksForLabel(all, 'quest-andere')).toEqual([]);
  });
});

describe('plainContent', () => {
  it('glättet Links und Fettschrift', () =>
    expect(plainContent('**Mail** an [Prof](https://x.de) schreiben')).toBe('Mail an Prof schreiben'));
});
