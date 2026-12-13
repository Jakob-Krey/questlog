import { describe, expect, it } from 'vitest';
import { pastReflections, sessionsWithTasks, weekLabel } from '../../src/lib/reflection';

const task = (id: string, completedAt?: string) => ({ id, content: id, priority: 1, due: null, url: '', completedAt });
const t = (iso: string) => Date.parse(iso);

describe('sessionsWithTasks', () => {
  const sessions = [
    { questId: 'q', start: t('2026-12-08T13:00:00Z'), end: t('2026-12-08T15:00:00Z') },
    { questId: 'q', start: t('2026-12-07T08:00:00Z'), end: t('2026-12-07T10:00:00Z'), note: 'früh' },
  ];
  const tasks = [
    task('a', '2026-12-07T09:30:00Z'),
    task('b', '2026-12-08T15:00:00Z'),
    task('c', '2026-12-09T09:00:00Z'),
    task('d'),
  ];
  const r = sessionsWithTasks(sessions, tasks);
  it('Sitzungen chronologisch', () => expect(r.sessions.map((s) => s.session.note ?? '')).toEqual(['früh', '']));
  it('Aufgaben in ihrer Sitzung (Ende inklusive)', () =>
    expect(r.sessions.map((s) => s.tasks.map((x) => x.id))).toEqual([['a'], ['b']]));
  it('übrige Aufgaben separat', () => expect(r.other.map((x) => x.id)).toEqual(['c', 'd']));
});

describe('pastReflections', () => {
  const r = (questId: string, isoWeek: string, text: string) => ({ id: `${questId}_${isoWeek}`, questId, isoWeek, text, updatedAt: 0 });
  const all = [r('q', '2026-W48', 'alt'), r('q', '2026-W50', 'aktuell'), r('q', '2026-W49', 'neuer'), r('x', '2026-W49', 'fremd'), r('q', '2026-W47', ' ')];
  it('nur frühere mit Text, neueste zuerst', () =>
    expect(pastReflections(all, 'q', '2026-W50').map((x) => x.text)).toEqual(['neuer', 'alt']));
  it('Jahreswechsel', () => expect(pastReflections([r('q', '2025-W52', 'x')], 'q', '2026-W01')).toHaveLength(1));
});

describe('weekLabel', () => {
  it('formatiert', () => expect(weekLabel('2026-W07')).toBe('KW 7 / 2026'));
});
