import { useEffect, useState } from 'preact/hooks';
import { auth } from './firebase';

/** Präfix der Todoist-Labels, über die Aufgaben einer Quest zugeordnet werden. */
export const LABEL_PREFIX = 'quest-';

export interface TodoistTask {
  id: string;
  content: string;
  priority: number;
  due: { date: string; string: string; isRecurring: boolean } | null;
  url: string;
  /** Todoist-Projekt der Aufgabe (leer, wenn unbekannt). */
  projectId?: string;
  project?: string;
  /** Nur bei erledigten Aufgaben: Zeitpunkt des Abhakens (ISO 8601). */
  completedAt?: string;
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

/**
 * Eigene Reihenfolge aus Questlog anwenden: Aufgaben aus `order` zuerst in dieser Reihenfolge,
 * neue (noch nicht einsortierte) danach in der Reihenfolge des Proxys (Fälligkeit).
 */
export function applyOrder(tasks: TodoistTask[], order: string[] | undefined): TodoistTask[] {
  if (!order?.length) return tasks;
  const pos = new Map(order.map((id, i) => [id, i]));
  const known = tasks.filter((t) => pos.has(t.id)).sort((a, b) => pos.get(a.id)! - pos.get(b.id)!);
  return [...known, ...tasks.filter((t) => !pos.has(t.id))];
}

/**
 * Verschiebt die Aufgabe an Position i um einen Platz (delta ±1) innerhalb ihres Projekts
 * und gibt die neue ID-Reihenfolge zurück. Ohne Nachbarn im selben Projekt bleibt alles gleich.
 */
export function moveTask(tasks: TodoistTask[], i: number, delta: number): string[] {
  const ids = tasks.map((t) => t.id);
  const key = projectKey(tasks[i]);
  let j = i + delta;
  while (j >= 0 && j < tasks.length && projectKey(tasks[j]) !== key) j += delta;
  if (j < 0 || j >= tasks.length) return ids;
  [ids[i], ids[j]] = [ids[j], ids[i]];
  return ids;
}

/**
 * Drag and Drop: setzt die Aufgabe `fromId` vor `beforeId` bzw. ans Ende ihres Projekts (`beforeId` null)
 * und gibt die neue ID-Reihenfolge zurück. Über Projektgrenzen hinweg passiert nichts.
 */
export function placeTask(tasks: TodoistTask[], fromId: string, beforeId: string | null): string[] {
  const ids = tasks.map((t) => t.id);
  const from = tasks.find((t) => t.id === fromId);
  if (!from || beforeId === fromId) return ids;
  const key = projectKey(from);
  if (beforeId !== null) {
    const before = tasks.find((t) => t.id === beforeId);
    if (!before || projectKey(before) !== key) return ids;
  }
  const rest = tasks.filter((t) => t.id !== fromId);
  let at: number;
  if (beforeId !== null) at = rest.findIndex((t) => t.id === beforeId);
  else {
    const last = rest.map((t) => projectKey(t)).lastIndexOf(key);
    at = last < 0 ? rest.length : last + 1;
  }
  const out = rest.map((t) => t.id);
  out.splice(at, 0, fromId);
  return out;
}

/** Ob die Aufgabe an Position i im eigenen Projekt nach oben (-1) bzw. unten (+1) rücken kann. */
export function canMove(tasks: TodoistTask[], i: number, delta: number): boolean {
  return moveTask(tasks, i, delta).some((id, k) => id !== tasks[k].id);
}

/** Schlüssel des Todoist-Projekts einer Aufgabe (ID, sonst Name). */
export const projectKey = (t: TodoistTask | undefined) => t?.projectId || t?.project || '';

export interface ProjectGroup {
  /** Projektname; leer, wenn Todoist ihn nicht liefert (z. B. archiviertes Projekt). */
  project: string;
  tasks: TodoistTask[];
}

/**
 * Gruppiert nach Todoist-Projekt; Gruppen alphabetisch (ohne Namen zuletzt), damit sie beim Umsortieren
 * nicht springen. Aufgaben behalten ihre Reihenfolge.
 */
export function groupByProject(tasks: TodoistTask[]): ProjectGroup[] {
  const groups = new Map<string, ProjectGroup>();
  for (const t of tasks) {
    const key = projectKey(t);
    let g = groups.get(key);
    if (!g) groups.set(key, (g = { project: t.project ?? '', tasks: [] }));
    g.tasks.push(t);
  }
  return [...groups.values()].sort((a, b) =>
    !a.project ? 1 : !b.project ? -1 : a.project.localeCompare(b.project, 'de'),
  );
}

async function request(params = ''): Promise<TasksByLabel> {
  const user = auth.currentUser;
  if (!proxyUrl || !user) throw new Error('Todoist ist nicht eingerichtet.');
  const token = await user.getIdToken();
  const res = await fetch(proxyUrl + params, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`Todoist-Proxy antwortet mit ${res.status}.`);
  const data = (await res.json()) as { labels?: TasksByLabel };
  return data.labels ?? {};
}

/** Holt alle offenen Aufgaben mit Quest-Label über den Proxy (mit Firebase-ID-Token). */
export function fetchQuestTasks(): Promise<TasksByLabel> {
  return request();
}

/** Holt die im Zeitraum [from, to) abgehakten Aufgaben mit Quest-Label. */
export function fetchCompletedTasks(from: number, to: number): Promise<TasksByLabel> {
  const iso = (ms: number) => new Date(ms).toISOString();
  return request(`?completed=1&since=${encodeURIComponent(iso(from))}&until=${encodeURIComponent(iso(to - 1000))}`);
}

/**
 * Lädt Aufgaben über den Proxy: beim Öffnen, bei Änderung von `deps` und bei Rückkehr zur Seite.
 * undefined = lädt, 'error' = nicht erreichbar (bereits geladene Daten bleiben bei späteren Fehlern stehen).
 */
export function useTodoist(load: () => Promise<TasksByLabel>, deps: unknown[], enabled = true): TasksByLabel | 'error' | undefined {
  const [all, setAll] = useState<TasksByLabel | 'error' | undefined>(undefined);
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    setAll(undefined);
    const run = () =>
      load()
        .then((t) => alive && setAll(t))
        .catch((e) => {
          console.error(e);
          if (alive) setAll((prev) => (prev && prev !== 'error' ? prev : 'error'));
        });
    run();
    const onVisible = () => document.visibilityState === 'visible' && run();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      alive = false;
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [enabled, ...deps]);
  return all;
}
