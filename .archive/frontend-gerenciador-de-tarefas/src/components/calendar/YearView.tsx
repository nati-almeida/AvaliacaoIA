import { format, isSameMonth } from "date-fns";
import { ptBR } from "date-fns/locale";

import { capitalize } from "@/lib/tasks/format";
import { isOverdue, tasksInMonth } from "@/lib/tasks/rules";
import { useTasks } from "@/lib/tasks/store";
import { cn } from "@/lib/utils";

export function YearView({ year, onOpenMonth }: { year: number; onOpenMonth: (monthIndex: number) => void }) {
  const { tasks, today } = useTasks();

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 12 }, (_, m) => {
        const date = new Date(year, m, 1);
        const monthTasks = tasksInMonth(tasks, year, m);
        const count = monthTasks.length;
        const done = monthTasks.filter((t) => t.status === "done").length;
        const overdue = monthTasks.filter((t) => isOverdue(t, today)).length;
        const current = isSameMonth(date, today);
        const name = capitalize(format(date, "MMMM", { locale: ptBR }));
        return (
          <li key={m}>
            <button
              type="button"
              onClick={() => onOpenMonth(m)}
              aria-label={`${name} de ${year}: ${count} ${count === 1 ? "tarefa" : "tarefas"}. Abrir visualização mensal`}
              className={cn(
                "flex h-full w-full flex-col rounded-xl border bg-card p-4 text-left shadow-card transition-colors hover:border-primary/40",
                count > 0 && "bg-accent/50",
                current && "ring-2 ring-primary/50",
              )}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="font-semibold">{name}</span>
                {current && <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-medium text-primary-foreground">Atual</span>}
              </span>
              <span className={cn("nums mt-3 text-2xl font-semibold", count === 0 && "text-muted-foreground")}>{count}</span>
              <span className="text-xs text-muted-foreground">{count === 1 ? "tarefa" : "tarefas"}</span>
              {count > 0 && (
                <span className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <span className="block h-full rounded-full bg-status-done" style={{ width: `${(done / count) * 100}%` }} />
                </span>
              )}
              <span className="nums mt-2 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
                {count > 0 ? <span>{done} concluídas</span> : <span>Sem atividades</span>}
                {overdue > 0 && <span className="font-medium text-overdue">{overdue} atrasadas</span>}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
