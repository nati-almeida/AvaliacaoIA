import { eachDayOfInterval, endOfWeek, format, isSameDay, startOfWeek } from "date-fns";
import { ptBR } from "date-fns/locale";

import { capitalize } from "@/lib/tasks/format";
import { tasksOnDay, toDateKey } from "@/lib/tasks/rules";
import { useTasks } from "@/lib/tasks/store";
import { cn } from "@/lib/utils";

import { CalendarTaskChip } from "./CalendarTaskChip";

export const WEEK_OPTIONS = { weekStartsOn: 0 as const };

export function WeekView({ cursor }: { cursor: Date }) {
  const { tasks, today } = useTasks();
  const days = eachDayOfInterval({ start: startOfWeek(cursor, WEEK_OPTIONS), end: endOfWeek(cursor, WEEK_OPTIONS) });

  return (
    <ol className="grid gap-2 md:grid-cols-7">
      {days.map((day) => {
        const dayTasks = tasksOnDay(tasks, toDateKey(day));
        const isToday = isSameDay(day, today);
        return (
          <li
            key={day.toISOString()}
            aria-label={`${format(day, "EEEE, d 'de' MMMM", { locale: ptBR })}${isToday ? " (hoje)" : ""}, ${dayTasks.length} ${dayTasks.length === 1 ? "tarefa" : "tarefas"}`}
            className={cn(
              "flex flex-col rounded-xl border bg-card p-2.5 shadow-card md:min-h-72",
              isToday && "border-primary/40 ring-1 ring-primary/30",
            )}
          >
            <div className="mb-2 flex items-center justify-between gap-2 px-0.5 md:flex-col md:items-start md:gap-1">
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {capitalize(format(day, "EEE", { locale: ptBR }).replace(".", ""))}
              </span>
              <span
                className={cn(
                  "nums flex size-8 items-center justify-center rounded-full text-sm font-semibold",
                  isToday && "bg-primary text-primary-foreground",
                )}
              >
                {format(day, "d")}
              </span>
            </div>
            {dayTasks.length === 0 ? (
              <p className="px-0.5 pb-1 text-xs text-muted-foreground">Sem tarefas</p>
            ) : (
              <ul className="space-y-1.5">
                {dayTasks.map((t) => (
                  <li key={t.id}>
                    <CalendarTaskChip task={t} />
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ol>
  );
}
