import type { TimedEntry } from './stats';
import type { TodoistTask } from './todoist';
import type { Reflection } from './types';

export interface WeekSession extends TimedEntry {
  note?: string;
  /** true für den gerade laufenden Timer. */
  running?: boolean;
}

export interface SessionWithTasks {
  session: WeekSession;
  /** Todoist-Aufgaben, die während dieser Sitzung abgehakt wurden. */
  tasks: TodoistTask[];
}

/**
 * Ordnet abgehakte Aufgaben den Sitzungen zu, in deren Zeitspanne [start, end] sie erledigt wurden
 * (Pausen zählen mit, damit beim Pausieren Abgehaktes nicht verloren geht). Übrige Aufgaben landen in `other`.
 * Sitzungen chronologisch, Aufgaben in ihrer Erledigungsreihenfolge.
 */
export function sessionsWithTasks(
  sessions: WeekSession[],
  tasks: TodoistTask[],
): { sessions: SessionWithTasks[]; other: TodoistTask[] } {
  const sorted = [...sessions].sort((a, b) => a.start - b.start);
  const result = sorted.map((session) => ({ session, tasks: [] as TodoistTask[] }));
  const other: TodoistTask[] = [];
  for (const t of tasks) {
    const at = t.completedAt ? Date.parse(t.completedAt) : NaN;
    const hit = Number.isNaN(at) ? undefined : result.find((r) => at >= r.session.start && at <= r.session.end);
    if (hit) hit.tasks.push(t);
    else other.push(t);
  }
  return { sessions: result, other };
}

/** Frühere Reflexionen einer Quest (vor `beforeWeek`, mit Text), neueste zuerst. */
export function pastReflections(all: Reflection[], questId: string, beforeWeek: string): Reflection[] {
  return all
    .filter((r) => r.questId === questId && r.isoWeek < beforeWeek && r.text.trim() !== '')
    .sort((a, b) => b.isoWeek.localeCompare(a.isoWeek));
}

/** „2026-W49“ → „KW 49 / 2026“. */
export function weekLabel(isoWeek: string): string {
  const m = /^(\d{4})-W(\d{2})$/.exec(isoWeek);
  return m ? `KW ${Number(m[2])} / ${m[1]}` : isoWeek;
}
