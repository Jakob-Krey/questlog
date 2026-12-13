import type { ComponentChildren } from 'preact';
import { groupByProject, type TasksByLabel, type TodoistTask } from '../lib/todoist';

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

/**
 * Aufgaben nach Todoist-Projekt gruppiert. Überschriften nur, wenn mehr als ein Projekt vorkommt.
 * `renderList` zeichnet die Liste einer Gruppe.
 */
export function ProjectGroups({
  tasks,
  renderList,
}: {
  tasks: TodoistTask[];
  renderList: (group: TodoistTask[]) => ComponentChildren;
}) {
  const groups = groupByProject(tasks);
  if (groups.length <= 1) return <>{renderList(tasks)}</>;
  return (
    <>
      {groups.map((g) => (
        <div class="task-group" key={g.project || '_'}>
          <h3 class="task-project">{g.project || 'Anderes Projekt'}</h3>
          {renderList(g.tasks)}
        </div>
      ))}
    </>
  );
}
