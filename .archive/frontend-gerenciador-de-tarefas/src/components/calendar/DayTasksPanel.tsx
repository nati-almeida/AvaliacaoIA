import { CalendarX } from "lucide-react";
import { parseISO } from "date-fns";

import { TaskCompactItem } from "@/components/tasks/TaskCompactItem";
import { formatLong } from "@/lib/tasks/format";
import { tasksOnDay } from "@/lib/tasks/rules";
import { useTasks } from "@/lib/tasks/store";

export function DayTasksPanel({ dayKey }: { dayKey: string }) {
  const { tasks } = useTasks();
  const dayTasks = tasksOnDay(tasks, dayKey);
  return (
    <aside aria-labelledby="dia-selecionado" className="rounded-xl border bg-card shadow-card 2xl:sticky 2xl:top-20">
      <header className="border-b px-4 py-3.5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Dia selecionado</p>
        <h2 id="dia-selecionado" className="mt-0.5 font-semibold" aria-live="polite">
          {formatLong(parseISO(dayKey), "EEEE, d 'de' MMMM")}
        </h2>
      </header>
      {dayTasks.length === 0 ? (
        <div className="flex flex-col items-center px-4 py-10 text-center text-sm text-muted-foreground">
          <CalendarX className="mb-2 size-6" aria-hidden="true" />
          Nenhuma atividade neste dia.
        </div>
      ) : (
        <ul className="divide-y px-3">
          {dayTasks.map((t) => (
            <TaskCompactItem key={t.id} task={t} />
          ))}
        </ul>
      )}
    </aside>
  );
}
