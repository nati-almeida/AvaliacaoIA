import { TriangleAlert } from "lucide-react";

import { OVERDUE_CHIP, STATUS_CHIP, STATUS_ICONS } from "@/components/tasks/status-meta";
import { isOverdue } from "@/lib/tasks/rules";
import { useTasks } from "@/lib/tasks/store";
import { STATUS_LABELS, type Task } from "@/lib/tasks/types";
import { cn } from "@/lib/utils";

/** Etiqueta de tarefa no calendário. Interativa (abre detalhes) ou apenas visual. */
export function CalendarTaskChip({ task, interactive = true }: { task: Task; interactive?: boolean }) {
  const { openDetails, today } = useTasks();
  const overdue = isOverdue(task, today);
  const Icon = overdue ? TriangleAlert : STATUS_ICONS[task.status];
  const classes = cn("chip w-full", overdue ? OVERDUE_CHIP : STATUS_CHIP[task.status], task.status === "done" && "opacity-80");
  const label = `${STATUS_LABELS[task.status]}${overdue ? ", atrasada" : ""}`;

  const content = (
    <>
      <Icon className="size-3 shrink-0" aria-hidden="true" />
      <span className={cn("truncate", task.status === "done" && "line-through decoration-1")}>{task.title}</span>
      <span className="sr-only">({label})</span>
    </>
  );

  if (!interactive) return <span className={classes}>{content}</span>;
  return (
    <button type="button" onClick={() => openDetails(task.id)} className={cn(classes, "text-left hover:brightness-95")}>
      {content}
    </button>
  );
}
