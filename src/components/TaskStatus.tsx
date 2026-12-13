import type { TasksByLabel } from '../lib/todoist';

/** Lade-, Fehler- und Leerzustand einer Todoist-Liste. */
export default function TaskStatus({
  all,
  label,
  empty,
  emptyText,
}: {
  all: TasksByLabel | 'error' | undefined;
  label: string;
  empty: boolean;
  emptyText?: string;
}) {
  if (all === undefined) return <p class="muted">Lade Aufgaben aus Todoist …</p>;
  if (all === 'error') return <p class="muted">Todoist ist gerade nicht erreichbar.</p>;
  if (empty) return <p class="muted">{emptyText ?? `Keine offenen Aufgaben mit @${label}.`}</p>;
  return null;
}
