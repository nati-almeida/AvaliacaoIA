import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTasks } from "@/lib/tasks/store";
import { STATUS_LABELS, TASK_STATUSES, type Task } from "@/lib/tasks/types";
import { cn } from "@/lib/utils";

import { STATUS_CHIP, STATUS_ICONS } from "./status-meta";

/** Alteração de status direto na listagem ou nos detalhes. */
export function StatusSelect({ task, className }: { task: Task; className?: string }) {
  const { setStatus } = useTasks();
  return (
    <Select value={task.status} onValueChange={(v) => setStatus(task.id, v as Task["status"])}>
      <SelectTrigger
        aria-label={`Status da tarefa ${task.title}`}
        className={cn("h-9 w-[160px] border-transparent font-medium shadow-none", STATUS_CHIP[task.status], className)}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {TASK_STATUSES.map((status) => {
          const Icon = STATUS_ICONS[status];
          return (
            <SelectItem key={status} value={status}>
              <span className="flex items-center gap-2">
                <Icon className="size-4" aria-hidden="true" />
                {STATUS_LABELS[status]}
              </span>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}
