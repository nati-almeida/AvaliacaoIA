import { Eye, MoreHorizontal, Pencil, RefreshCw, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTasks } from "@/lib/tasks/store";
import { STATUS_LABELS, TASK_STATUSES, type Task, type TaskStatus } from "@/lib/tasks/types";

export function TaskActionsMenu({ task }: { task: Task }) {
  const { openDetails, openEdit, requestDelete, setStatus } = useTasks();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={`Ações da tarefa ${task.title}`}>
          <MoreHorizontal aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuItem onSelect={() => openDetails(task.id)}>
          <Eye aria-hidden="true" /> Visualizar detalhes
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => openEdit(task.id)}>
          <Pencil aria-hidden="true" /> Editar
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <RefreshCw aria-hidden="true" className="size-4" /> Alterar status
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuRadioGroup
              value={task.status}
              onValueChange={(v) => setStatus(task.id, v as TaskStatus)}
            >
              {TASK_STATUSES.map((s) => (
                <DropdownMenuRadioItem key={s} value={s}>
                  {STATUS_LABELS[s]}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() => requestDelete(task.id)}
          className="text-destructive focus:bg-overdue-soft focus:text-destructive"
        >
          <Trash2 aria-hidden="true" /> Excluir
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
