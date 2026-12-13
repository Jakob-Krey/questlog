import { updateQuest } from '../lib/db';
import { reportError } from '../lib/notify';
import { canMove, moveTask, plainContent, type TodoistTask } from '../lib/todoist';
import Icon from './Icon';
import { ProjectGroups } from './TaskStatus';

/**
 * Todoist-Aufgaben einer Quest mit Pfeilen zum Umsortieren (innerhalb ihres Projekts).
 * Speichert die neue Reihenfolge als `todoistOrder` an der Quest; gilt nur in Questlog.
 */
export default function TaskOrderList({ uid, questId, tasks }: { uid: string; questId: string; tasks: TodoistTask[] }) {
  const move = (i: number, delta: number) =>
    updateQuest(uid, questId, { todoistOrder: moveTask(tasks, i, delta) }).catch((e) =>
      reportError('Speichern der Reihenfolge', e),
    );

  return (
    <ProjectGroups
      tasks={tasks}
      renderList={(group) => (
        <ul class="plain todoist-order">
          {group.map((t) => {
            // Position in der Gesamtliste; verschoben wird nur innerhalb des Projekts.
            const i = tasks.indexOf(t);
            const name = plainContent(t.content);
            return (
              <li key={t.id} class="milestone-row">
                <a href={t.url} target="_blank" rel="noopener noreferrer" class="task-text">
                  {name}
                </a>
                <span class="row tight">
                  <button
                    type="button"
                    class="icon"
                    title="Nach oben"
                    aria-label={`„${name}“ nach oben`}
                    disabled={!canMove(tasks, i, -1)}
                    onClick={() => move(i, -1)}
                  >
                    <Icon name="arrow-up" />
                  </button>
                  <button
                    type="button"
                    class="icon"
                    title="Nach unten"
                    aria-label={`„${name}“ nach unten`}
                    disabled={!canMove(tasks, i, 1)}
                    onClick={() => move(i, 1)}
                  >
                    <Icon name="arrow-down" />
                  </button>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    />
  );
}
