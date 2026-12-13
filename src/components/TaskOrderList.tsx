import { useEffect, useRef, useState } from 'preact/hooks';
import { updateQuest } from '../lib/db';
import { reportError } from '../lib/notify';
import { applyOrder, moveTask, plainContent, reorderTask, type TodoistTask } from '../lib/todoist';
import Icon from './Icon';
import { ProjectGroups } from './TaskStatus';

const dateFmt = new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });

/**
 * Offene Todoist-Aufgaben einer Quest, per Drag and Drop am Griff sortierbar (Maus und Touch über
 * Pointer Events, per Tastatur mit Pfeiltasten), nur innerhalb ihres Projekts. Erledigte Aufgaben
 * stehen durchgestrichen am Ende ihres Projekts und lassen sich nicht verschieben.
 * Speichert die Reihenfolge als `todoistOrder` an der Quest; sie gilt nur in Questlog.
 */
export default function TaskOrderList({
  uid,
  questId,
  tasks,
  done = [],
  onReorder,
}: {
  uid: string;
  questId: string;
  tasks: TodoistTask[];
  done?: TodoistTask[];
  /** Ersetzt das Speichern in Firestore (für Tests). */
  onReorder?: (order: string[]) => void;
}) {
  const [drag, setDrag] = useState<{ id: string; over: string } | null>(null);
  // Aktueller Stand für die Fenster-Listener (die sonst alte Werte sähen).
  const latest = useRef({ drag, tasks });
  latest.current = { drag, tasks };

  const save = (order: string[]) => {
    if (onReorder) return onReorder(order);
    updateQuest(uid, questId, { todoistOrder: order }).catch((e) => reportError('Speichern der Reihenfolge', e));
  };

  // Während des Ziehens am Fenster lauschen: Die Zeile wandert in der Vorschau durchs DOM,
  // Pointer-Capture am Griff ginge dabei verloren.
  useEffect(() => {
    if (!drag) return;
    const move = (e: PointerEvent) => {
      e.preventDefault();
      const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-task-id]') as HTMLElement | null;
      const over = el?.dataset.taskId;
      const cur = latest.current.drag;
      // Über der gezogenen Zeile selbst nichts ändern, sonst springt die Vorschau hin und her.
      if (cur && over && over !== cur.id && over !== cur.over) setDrag({ id: cur.id, over });
    };
    const up = () => {
      const { drag: cur, tasks: list } = latest.current;
      if (cur && cur.id !== cur.over) save(reorderTask(list, cur.id, cur.over));
      setDrag(null);
    };
    const cancel = () => setDrag(null);
    window.addEventListener('pointermove', move, { passive: false });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', cancel);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', cancel);
    };
  }, [drag?.id]);

  // Vorschau während des Ziehens: Aufgabe steht schon an der Stelle, über der der Zeiger ist.
  const shown = drag ? applyOrder(tasks, reorderTask(tasks, drag.id, drag.over)) : tasks;

  return (
    <ProjectGroups
      tasks={[...shown, ...done]}
      renderList={(group) => (
        <ul class="plain todoist-order">
          {group.map((t) => {
            const name = plainContent(t.content);
            if (t.completedAt)
              return (
                <li key={`done_${t.id}_${t.completedAt}`} class="task-row is-done">
                  <span class="task-check" aria-hidden="true">
                    <Icon name="check" size={13} />
                  </span>
                  <a href={t.url} target="_blank" rel="noopener noreferrer" class="task-text">
                    {name}
                  </a>
                  <span class="muted task-due">{dateFmt.format(new Date(t.completedAt))}</span>
                </li>
              );
            const i = tasks.indexOf(t);
            return (
              <li key={t.id} data-task-id={t.id} class={`task-row${drag?.id === t.id ? ' is-dragging' : ''}`}>
                <button
                  type="button"
                  class="drag-handle"
                  title="Ziehen zum Sortieren"
                  aria-label={`„${name}“ verschieben (Pfeiltasten)`}
                  onPointerDown={(e) => {
                    if (e.button !== 0) return;
                    e.preventDefault();
                    // Touch: implizites Capture lösen, sonst landen Moves nur am Griff.
                    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
                    setDrag({ id: t.id, over: t.id });
                  }}
                  onKeyDown={(e) => {
                    const delta = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
                    if (!delta) return;
                    e.preventDefault();
                    save(moveTask(tasks, i, delta));
                  }}
                >
                  <Icon name="grip" />
                </button>
                <a href={t.url} target="_blank" rel="noopener noreferrer" class="task-text">
                  {name}
                </a>
                {t.due && <span class="muted task-due">{t.due.string || t.due.date}</span>}
              </li>
            );
          })}
        </ul>
      )}
    />
  );
}
