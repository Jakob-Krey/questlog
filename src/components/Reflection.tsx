import { useEffect, useState } from 'preact/hooks';
import { saveReflection, watchAllReflections, watchQuests, watchSessionsInRange } from '../lib/db';
import { useLive, useNow } from '../lib/hooks';
import { reportError } from '../lib/notify';
import { pastReflections, sessionsWithTasks, weekLabel, type WeekSession } from '../lib/reflection';
import { totalsByQuest, withRunningTimer } from '../lib/stats';
import { formatDuration, isoWeek, periodRange, workedMs } from '../lib/time';
import { fetchCompletedTasks, plainContent, proxyUrl, tasksForLabel, useTodoist, type TodoistTask } from '../lib/todoist';
import type { Quest, Reflection as R, Session } from '../lib/types';
import Loading from './Loading';
import { ProjectGroups } from './TaskStatus';
import PeriodNav from './PeriodNav';
import Shell, { type PageProps } from './Shell';

export default function ReflectionPage() {
  return <Shell page="reflexion">{(p) => <Reflection {...p} />}</Shell>;
}

function Reflection({ uid, timer }: PageProps) {
  const [refDate, setRefDate] = useState(new Date());
  const now = useNow(30_000);
  const week = periodRange('week', refDate);
  const kw = isoWeek(week.from);
  const quests = useLive<Quest[]>((cb) => watchQuests(uid, cb), [uid]);
  const sessions = useLive<Session[]>((cb) => watchSessionsInRange(uid, week.from, week.to, cb), [uid, week.from]);
  // Alle Reflexionen: die dieser Woche zum Schreiben, frühere für den Rückblick.
  const allReflections = useLive<R[]>((cb) => watchAllReflections(uid, cb), [uid]);
  // In dieser Woche abgehakte Todoist-Aufgaben (ein Abruf für alle Quests).
  const done = useTodoist(() => fetchCompletedTasks(week.from, week.to), [kw], !!proxyUrl);

  if (!quests || !sessions || !allReflections) return <Loading />;

  const reflections = allReflections.filter((r) => r.isoWeek === kw);
  // Gespeicherte Sitzungen plus laufender Timer (ohne id) als Sitzung „läuft“.
  const entries: WeekSession[] = [
    ...sessions,
    ...withRunningTimer([], timer, now).map((e) => ({ ...e, running: true })),
  ];
  const totals = totalsByQuest(entries, week.from, week.to);
  const doneFor = (q: Quest) => (done && done !== 'error' ? tasksForLabel(done, q.todoistLabel) : []);
  // Aktive Quests plus alle, zu denen es in dieser Woche Zeit, eine Reflexion oder erledigte Aufgaben gibt.
  const shown = quests.filter(
    (q) =>
      q.status === 'active' ||
      (totals.get(q.id) ?? 0) > 0 ||
      reflections.some((r) => r.questId === q.id) ||
      doneFor(q).length > 0,
  );

  return (
    <>
      <h1>Wochenreflexion</h1>
      <PeriodNav kind="week" refDate={refDate} onChange={setRefDate} />
      {shown.length === 0 && <p class="muted">Keine aktiven Quests.</p>}
      {shown.map((q) => (
        <ReflectionCard
          key={`${q.id}_${kw}`}
          uid={uid}
          quest={q}
          kw={kw}
          actualMs={totals.get(q.id) ?? 0}
          reflection={reflections.find((r) => r.questId === q.id)}
          past={pastReflections(allReflections, q.id, kw)}
          sessions={entries.filter((e) => e.questId === q.id)}
          doneTasks={proxyUrl && q.todoistLabel ? (done === 'error' ? 'error' : done && doneFor(q)) : null}
        />
      ))}
    </>
  );
}

interface CardProps {
  uid: string;
  quest: Quest;
  kw: string;
  actualMs: number;
  reflection?: R;
  /** Frühere Reflexionen dieser Quest, neueste zuerst. */
  past: R[];
  /** Sitzungen dieser Quest in der Woche (inkl. laufendem Timer). */
  sessions: WeekSession[];
  /** null = kein Todoist-Label, undefined = lädt, 'error' = nicht erreichbar. */
  doneTasks: TodoistTask[] | 'error' | undefined | null;
}

function ReflectionCard({ uid, quest, kw, actualMs, reflection, past, sessions, doneTasks }: CardProps) {
  const [text, setText] = useState(reflection?.text ?? '');
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);

  // Stand von anderen Geräten übernehmen, solange hier nichts ungespeichert ist.
  useEffect(() => {
    if (!dirty) setText(reflection?.text ?? '');
  }, [reflection?.text]);

  const target = quest.weeklyHours * 3_600_000;
  const diff = actualMs - target;
  const tasks = Array.isArray(doneTasks) ? doneTasks : [];
  const matched = sessionsWithTasks(sessions, tasks);

  return (
    <form
      class="panel stack"
      onSubmit={(e) => {
        e.preventDefault();
        saveReflection(uid, quest.id, kw, text).catch((err) => reportError(`Speichern der Reflexion „${quest.name}“`, err));
        setDirty(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 1500);
      }}
    >
      <div class="row spread">
        <h2>{quest.name}</h2>
        <span class={diff >= 0 ? 'ok' : 'muted'}>
          Ist {formatDuration(actualMs)} / Soll {quest.weeklyHours} h
        </span>
      </div>

      <WeekSessions items={matched.sessions} />
      {doneTasks !== null && (
        <DoneTasks
          tasks={Array.isArray(doneTasks) ? matched.other : doneTasks}
          title={matched.sessions.some((s) => s.tasks.length > 0) ? 'Außerhalb der Sitzungen erledigt' : 'Erledigt in Todoist'}
        />
      )}

      <textarea
        rows={3}
        value={text}
        placeholder="Wie lief die Woche für diese Quest?"
        aria-label={`Reflexion ${quest.name}`}
        onInput={(e) => {
          setText(e.currentTarget.value);
          setDirty(true);
        }}
      />
      <div class="row">
        <button type="submit" class="primary" disabled={!dirty}>
          Speichern
        </button>
        {saved && (
          <span class="muted" role="status">
            Gespeichert
          </span>
        )}
      </div>

      {past.length > 0 && (
        <details class="past-reflections">
          <summary>Frühere Reflexionen ({past.length})</summary>
          <ul class="plain">
            {past.map((r) => (
              <li key={r.id}>
                <span class="muted hint">{weekLabel(r.isoWeek)}</span>
                <p class="past-text">{r.text}</p>
              </li>
            ))}
          </ul>
        </details>
      )}
    </form>
  );
}

const dayFmt = new Intl.DateTimeFormat('de-DE', { weekday: 'short' });
const timeFmt = new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit' });
const day = (ms: number) => dayFmt.format(new Date(ms)).replace('.', '');

/** Sitzungen der Woche, darunter jeweils die währenddessen in Todoist abgehakten Aufgaben. */
function WeekSessions({ items }: { items: ReturnType<typeof sessionsWithTasks>['sessions'] }) {
  if (items.length === 0) return <p class="muted hint">Diese Woche keine Sitzungen.</p>;
  return (
    <div>
      <p class="muted hint">Sitzungen ({items.length})</p>
      <ul class="week-sessions">
        {items.map(({ session: s, tasks }) => (
          <li key={s.start}>
            <div class="session-line">
              <span class="muted task-day">{day(s.start)}</span>
              <span>
                {timeFmt.format(s.start)}–{s.running ? 'läuft' : timeFmt.format(s.end)}
                <span class="muted"> · {formatDuration(workedMs(s))}</span>
                {s.note && <span class="muted"> · {s.note}</span>}
              </span>
            </div>
            {tasks.length > 0 && (
              <ul class="session-tasks">
                {tasks.map((t) => (
                  <li key={`${t.id}_${t.completedAt}`}>
                    <a href={t.url} target="_blank" rel="noopener noreferrer">
                      {plainContent(t.content)}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Abgehakte Todoist-Aufgaben der Quest (ohne die schon bei Sitzungen gezeigten), mit Wochentag. */
function DoneTasks({ tasks, title }: { tasks: TodoistTask[] | 'error' | undefined; title: string }) {
  if (tasks === undefined) return <p class="muted hint">Lade erledigte Aufgaben aus Todoist …</p>;
  if (tasks === 'error') return <p class="muted hint">Todoist ist gerade nicht erreichbar.</p>;
  if (tasks.length === 0) return null;
  return (
    <div>
      <p class="muted hint">
        {title} ({tasks.length})
      </p>
      <ProjectGroups
        tasks={tasks}
        renderList={(group) => (
          <ul class="done-tasks">
            {group.map((t) => (
              <li key={`${t.id}_${t.completedAt}`}>
                <span class="muted task-day">{t.completedAt ? day(Date.parse(t.completedAt)) : ''}</span>
                <a href={t.url} target="_blank" rel="noopener noreferrer">
                  {plainContent(t.content)}
                </a>
              </li>
            ))}
          </ul>
        )}
      />
    </div>
  );
}
