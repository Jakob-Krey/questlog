import { auth } from './firebase';

/** Präfix der Todoist-Labels, über die Aufgaben einer Quest zugeordnet werden. */
export const LABEL_PREFIX = 'quest-';

export interface TodoistTask {
  id: string;
  content: string;
  priority: number;
  due: { date: string; string: string; isRecurring: boolean } | null;
  url: string;
}

export type TasksByLabel = Record<string, TodoistTask[]>;

/** URL des PHP-Proxys; ohne sie ist die Todoist-Anzeige aus. */
export const proxyUrl = import.meta.env.PUBLIC_TODOIST_PROXY_URL?.trim() || '';

/**
 * Eingabe zum gespeicherten Label: ohne führendes „@“, klein geschrieben.
 * Leer bleibt leer. Ungültig (ohne Präfix oder mit Leerzeichen) ergibt null.
 */
export function normalizeLabel(input: string): string | null {
  const l = input.trim().replace(/^@/, '').toLowerCase();
  if (l === '') return '';
  if (!l.startsWith(LABEL_PREFIX) || l === LABEL_PREFIX || /\s/.test(l)) return null;
  return l;
}

/** Aufgaben zu einem Quest-Label (Groß-/Kleinschreibung egal). */
export function tasksForLabel(all: TasksByLabel, label: string | undefined): TodoistTask[] {
  const key = normalizeLabel(label ?? '');
  return key ? (all[key] ?? []) : [];
}

/** Todoist-Markdown für die Anzeige glätten: [Text](URL) → Text, **fett** → fett. */
export function plainContent(content: string): string {
  return content
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/(\*\*|__)(.+?)\1/g, '$2')
    .trim();
}

/** Holt alle offenen Aufgaben mit Quest-Label über den Proxy (mit Firebase-ID-Token). */
export async function fetchQuestTasks(): Promise<TasksByLabel> {
  const user = auth.currentUser;
  if (!proxyUrl || !user) throw new Error('Todoist ist nicht eingerichtet.');
  const token = await user.getIdToken();
  const res = await fetch(proxyUrl, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`Todoist-Proxy antwortet mit ${res.status}.`);
  const data = (await res.json()) as { labels?: TasksByLabel };
  return data.labels ?? {};
}
