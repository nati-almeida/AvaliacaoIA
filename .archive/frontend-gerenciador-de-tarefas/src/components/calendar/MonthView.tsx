import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { ptBR } from "date-fns/locale";

import { STATUS_DOT } from "@/components/tasks/status-meta";
import { isOverdue, tasksOnDay, toDateKey } from "@/lib/tasks/rules";
import { useTasks } from "@/lib/tasks/store";
import { cn } from "@/lib/utils";

import { CalendarTaskChip } from "./CalendarTaskChip";
import { WEEK_OPTIONS } from "./WeekView";

const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const MAX_CHIPS = 2;

export function MonthView({
  cursor,
  selectedKey,
  onSelect,
}: {
  cursor: Date;
  selectedKey: string;
  onSelect: (key: string) => void;
}) {
  const { tasks, today } = useTasks();
  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(cursor), WEEK_OPTIONS),
    end: endOfWeek(endOfMonth(cursor), WEEK_OPTIONS),
  });

  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-card">
      <div className="grid grid-cols-7 border-b bg-surface" aria-hidden="true">
        {WEEKDAYS.map((d) => (
          <div key={d} className="px-1 py-2 text-center text-xs font-medium uppercase tracking-wide text-muted-foreground sm:px-2 sm:text-left">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((day) => {
          const key = toDateKey(day);
          const dayTasks = tasksOnDay(tasks, key);
          const inMonth = isSameMonth(day, cursor);
          const isToday = isSameDay(day, today);
          const selected = key === selectedKey;
          const hasOverdue = dayTasks.some((t) => isOverdue(t, today));
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelect(key)}
              aria-pressed={selected}
              aria-label={`${format(day, "d 'de' MMMM", { locale: ptBR })}${isToday ? ", hoje" : ""}: ${dayTasks.length} ${dayTasks.length === 1 ? "tarefa" : "tarefas"}`}
              className={cn(
                "relative flex min-h-16 flex-col gap-1 border-b border-r p-1 text-left transition-colors hover:bg-muted/60 focus-visible:z-10 sm:min-h-28 sm:p-1.5 [&:nth-child(7n)]:border-r-0",
                !inMonth && "bg-surface/60 text-muted-foreground",
                selected && "bg-accent hover:bg-accent",
              )}
            >
              <span
                className={cn(
                  "nums flex size-7 items-center justify-center self-center rounded-full text-xs font-medium sm:self-start sm:text-sm",
                  isToday && "bg-primary text-primary-foreground",
                  selected && !isToday && "ring-2 ring-primary",
                )}
              >
                {format(day, "d")}
              </span>
              {/* Celular: pontos por status */}
              {dayTasks.length > 0 && (
                <span className="flex flex-wrap justify-center gap-0.5 sm:hidden" aria-hidden="true">
                  {dayTasks.slice(0, 4).map((t) => (
                    <span key={t.id} className={cn("size-1.5 rounded-full", isOverdue(t, today) ? "bg-overdue" : STATUS_DOT[t.status])} />
                  ))}
                </span>
              )}
              {/* Telas maiores: etiquetas */}
              <span className="hidden min-w-0 flex-col gap-1 sm:flex" aria-hidden="true">
                {dayTasks.slice(0, MAX_CHIPS).map((t) => (
                  <CalendarTaskChip key={t.id} task={t} interactive={false} />
                ))}
                {dayTasks.length > MAX_CHIPS && (
                  <span className="px-1 text-xs font-medium text-muted-foreground">+{dayTasks.length - MAX_CHIPS} mais</span>
                )}
              </span>
              {hasOverdue && <span className="sr-only">Contém tarefa atrasada</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
