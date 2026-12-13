import { describe, expect, it, vi } from 'vitest';

vi.mock('../../src/lib/firebase', () => ({ auth: { currentUser: null } }));

const { applyOrder, canMove, groupByProject, moveTask, normalizeLabel, plainContent, placeTask, tasksForLabel } = await import('../../src/lib/todoist');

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

describe('applyOrder / moveTask', () => {
  const t = (id: string) => ({ id, content: id, priority: 1, due: null, url: '' });
  const tasks = [t('a'), t('b'), t('c'), t('d')];
  it('ohne Reihenfolge unverändert', () => expect(applyOrder(tasks, undefined).map((x) => x.id)).toEqual(['a', 'b', 'c', 'd']));
  it('einsortierte zuerst, neue dahinter in Proxy-Reihenfolge', () =>
    expect(applyOrder(tasks, ['c', 'x', 'a']).map((x) => x.id)).toEqual(['c', 'a', 'b', 'd']));
  it('verschiebt und liefert IDs', () => {
    expect(moveTask(tasks, 1, -1)).toEqual(['b', 'a', 'c', 'd']);
    expect(moveTask(tasks, 3, 1)).toEqual(['a', 'b', 'c', 'd']);
  });
});

describe('Projekte', () => {
  const t = (id: string, p: string) => ({ id, content: id, priority: 1, due: null, url: '', projectId: p, project: p.toUpperCase() });
  const tasks = [t('a', 'x'), t('b', 'y'), t('c', 'x'), t('d', 'y')];
  it('gruppiert alphabetisch nach Projekt', () =>
    expect(groupByProject(tasks).map((g) => [g.project, g.tasks.map((x) => x.id)])).toEqual([
      ['X', ['a', 'c']],
      ['Y', ['b', 'd']],
    ]));
  it('verschiebt nur innerhalb des Projekts', () => {
    expect(moveTask(tasks, 2, -1)).toEqual(['c', 'b', 'a', 'd']);
    expect(moveTask(tasks, 0, -1)).toEqual(['a', 'b', 'c', 'd']);
    expect(canMove(tasks, 1, -1)).toBe(false);
    expect(canMove(tasks, 1, 1)).toBe(true);
  });
});

describe('placeTask', () => {
  const t = (id: string, p: string) => ({ id, content: id, priority: 1, due: null, url: '', projectId: p });
  const tasks = [t('a', 'x'), t('b', 'x'), t('c', 'y'), t('d', 'x')];
  it('vor ein Ziel weiter unten', () => expect(placeTask(tasks, 'a', 'd')).toEqual(['b', 'c', 'a', 'd']));
  it('vor ein Ziel weiter oben', () => expect(placeTask(tasks, 'd', 'a')).toEqual(['d', 'a', 'b', 'c']));
  it('ans Ende des Projekts', () => expect(placeTask(tasks, 'a', null)).toEqual(['b', 'c', 'd', 'a']));
  it('nicht über Projektgrenzen', () => expect(placeTask(tasks, 'a', 'c')).toEqual(['a', 'b', 'c', 'd']));
  it('vor sich selbst ändert nichts', () => expect(placeTask(tasks, 'b', 'b')).toEqual(['a', 'b', 'c', 'd']));
});
