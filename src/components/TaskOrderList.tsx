import { useEffect, useRef, useState } from 'preact/hooks';
import { updateQuest } from '../lib/db';
import { reportError } from '../lib/notify';
import { moveTask, placeTask, plainContent, projectKey, type TodoistTask } from '../lib/todoist';
import Icon from './Icon';
import { ProjectGroups } from './TaskStatus';

const dateFmt = new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });

/** Ab dieser Strecke (px) wird aus einem Klick ein Ziehen. */
const DRAG_THRESHOLD = 5;

interface Drag {
  id: string;
  project: string;
  /** Zeigerposition und Abstand zur linken oberen Ecke der Zeile beim Anheben. */
  x: number;
  y: number;
  offX: number;
  offY: number;
  width: number;
  /** Einfügen vor dieser Aufgabe; null = ans Ende des Projekts. */
  before: string | null;
}

/**
 * Offene Todoist-Aufgaben einer Quest, sortierbar wie in Todoist: Die Aufgabe wird angehoben und folgt
 * frei dem Zeiger, ihr alter Platz bleibt als Lücke stehen, eine Linie zeigt, wo sie landen würde.
 * Maus: ganze Zeile ziehen (ein Klick ohne Bewegung öffnet weiter den Link). Touch: am Griff ziehen,
 * damit die Seite sonst normal scrollt. Tastatur: Pfeiltasten am Griff. Nur innerhalb des Projekts.
 * Erledigte Aufgaben stehen durchgestrichen am Ende ihres Projekts und lassen sich nicht verschieben.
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
  const [drag, setDrag] = useState<Drag | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const latest = useRef({ tasks, drag });
  latest.current = { tasks, drag };
  const cleanup = useRef<(() => void) | null>(null);
  useEffect(() => () => cleanup.current?.(), []);

  const save = (order: string[]) => {
    if (onReorder) return onReorder(order);
    updateQuest(uid, questId, { todoistOrder: order }).catch((e) => reportError('Speichern der Reihenfolge', e));
  };

  /** Einfügestelle: vor der ersten Zeile des Projekts, deren Mitte unter dem Zeiger liegt. */
  const dropBefore = (id: string, project: string, y: number): string | null => {
    const rows = listRef.current?.querySelectorAll<HTMLElement>(`[data-task-id][data-project="${CSS.escape(project)}"]`);
    for (const row of rows ?? []) {
      if (row.dataset.taskId === id) continue;
      const r = row.getBoundingClientRect();
      if (y < r.top + r.height / 2) return row.dataset.taskId ?? null;
    }
    return null;
  };

  const start = (e: PointerEvent, t: TodoistTask, immediate: boolean) => {
    if (e.button !== 0) return;
    const row = (e.currentTarget as HTMLElement).closest<HTMLElement>('[data-task-id]');
    if (!row) return;
    const rect = row.getBoundingClientRect();
    const sx = e.clientX;
    const sy = e.clientY;
    const project = projectKey(t);
    let started = false;
    if (immediate) e.preventDefault();

    const begin = (x: number, y: number) => {
      started = true;
      setDrag({ id: t.id, project, x, y, offX: sx - rect.left, offY: sy - rect.top, width: rect.width, before: dropBefore(t.id, project, y) });
    };
    const move = (ev: PointerEvent) => {
      if (ev.pointerId !== e.pointerId) return;
      if (!started) {
        if (!immediate && Math.hypot(ev.clientX - sx, ev.clientY - sy) < DRAG_THRESHOLD) return;
        begin(ev.clientX, ev.clientY);
      }
      ev.preventDefault();
      const before = dropBefore(t.id, project, ev.clientY);
      setDrag((d) => d && { ...d, x: ev.clientX, y: ev.clientY, before });
    };
    const up = (ev: PointerEvent) => {
      if (ev.pointerId !== e.pointerId) return;
      const cur = latest.current.drag;
      if (started && cur) {
        save(placeTask(latest.current.tasks, cur.id, cur.before));
        // Der Klick nach dem Loslassen soll keinen Link öffnen.
        const swallow = (c: MouseEvent) => {
          c.preventDefault();
          c.stopPropagation();
        };
        window.addEventListener('click', swallow, { capture: true, once: true });
        setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 0);
      }
      end();
    };
    const cancel = () => end();
    const end = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', cancel);
      cleanup.current = null;
      setDrag(null);
    };
    window.addEventListener('pointermove', move, { passive: false });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', cancel);
    cleanup.current = end;
    if (immediate) begin(sx, sy);
  };

  const dragged = drag ? tasks.find((t) => t.id === drag.id) : undefined;

  return (
    <div ref={listRef} class={drag ? 'task-sorting' : undefined}>
      <ProjectGroups
        tasks={[...tasks, ...done]}
        renderList={(group) => {
          const open = group.filter((t) => !t.completedAt);
          const last = open[open.length - 1];
          return (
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
                const inGroup = drag && drag.project === projectKey(t);
                const cls = [
                  'task-row',
                  drag?.id === t.id && 'is-placeholder',
                  inGroup && drag.before === t.id && 'drop-before',
                  inGroup && drag.before === null && t === last && 'drop-after',
                ]
                  .filter(Boolean)
                  .join(' ');
                return (
                  <li
                    key={t.id}
                    data-task-id={t.id}
                    data-project={projectKey(t)}
                    class={cls}
                    onPointerDown={(e) => e.pointerType === 'mouse' && start(e, t, false)}
                  >
                    <button
                      type="button"
                      class="drag-handle"
                      title="Ziehen zum Sortieren"
                      aria-label={`„${name}“ verschieben (Pfeiltasten)`}
                      onPointerDown={(e) => {
                        if (e.pointerType === 'mouse') return; // Maus: übernimmt die Zeile
                        e.stopPropagation();
                        start(e, t, true);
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
                    <TaskBody task={t} name={name} />
                  </li>
                );
              })}
            </ul>
          );
        }}
      />
      {drag && dragged && (
        <div
          class="task-row task-ghost"
          aria-hidden="true"
          style={{ left: `${drag.x - drag.offX}px`, top: `${drag.y - drag.offY}px`, width: `${drag.width}px` }}
        >
          <span class="drag-handle">
            <Icon name="grip" />
          </span>
          <TaskBody task={dragged} name={plainContent(dragged.content)} />
        </div>
      )}
    </div>
  );
}

function TaskBody({ task, name }: { task: TodoistTask; name: string }) {
  return (
    <>
      <a href={task.url} target="_blank" rel="noopener noreferrer" class="task-text" draggable={false}>
        {name}
      </a>
      {task.due && <span class="muted task-due">{task.due.string || task.due.date}</span>}
    </>
  );
}
