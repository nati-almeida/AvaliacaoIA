import { CalendarDays } from "lucide-react";

import { formatPeriod } from "@/lib/tasks/format";
import { isOverdue } from "@/lib/tasks/rules";
import { useTasks } from "@/lib/tasks/store";
import type { Task } from "@/lib/tasks/types";
import { cn } from "@/lib/utils";

import { OverdueBadge, StatusBadge } from "./StatusBadge";
import { TaskActionsMenu } from "./TaskActionsMenu";

/** Linha compacta usada nas listas da visão geral e do painel do calendário. */
export function TaskCompactItem({ task }: { task: Task }) {
  const { openDetails, today } = useTasks();
  const overdue = isOverdue(task, today);
  return (
    <li
      className={cn(
        "flex items-start gap-3 border-l-2 py-3 pl-3 pr-1",
        overdue ? "border-overdue" : "border-transparent",
      )}
    >
      <div className="min-w-0 flex-1">
        <button
          type="button"
          onClick={() => openDetails(task.id)}
          className="block max-w-full truncate rounded-sm text-left text-sm font-medium hover:underline"
        >
          {task.title}
        </button>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className={cn("nums inline-flex items-center gap-1 text-xs", overdue ? "text-overdue" : "text-muted-foreground")}>
            <CalendarDays className="size-3.5" aria-hidden="true" />
            <span className="sr-only">Período:</span>
            {formatPeriod(task.startDate, task.endDate)}
          </span>
          <StatusBadge status={task.status} />
          {overdue && <OverdueBadge />}
        </div>
      </div>
      <TaskActionsMenu task={task} />
    </li>
  );
}
