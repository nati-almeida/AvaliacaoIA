import { CalendarDays, Clock, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { durationInDays, formatDate, formatDateTime } from "@/lib/tasks/format";
import { isOverdue } from "@/lib/tasks/rules";
import { useTasks } from "@/lib/tasks/store";

import { OverdueBadge, StatusBadge } from "./StatusBadge";
import { StatusSelect } from "./StatusSelect";

export function TaskDetailsDialog() {
  const { detailsId, getTask, closeDetails, openEdit, requestDelete, today } = useTasks();
  const task = getTask(detailsId);
  const overdue = task ? isOverdue(task, today) : false;

  return (
    <Dialog open={Boolean(task)} onOpenChange={(o) => !o && closeDetails()}>
      <DialogContent className="max-h-[92svh] overflow-y-auto sm:max-w-lg">
        {task && (
          <>
            <DialogHeader className="space-y-3 text-left">
              <div className="flex flex-wrap gap-2">
                <StatusBadge status={task.status} />
                {overdue && <OverdueBadge />}
              </div>
              <DialogTitle className="text-xl leading-snug">{task.title}</DialogTitle>
              <DialogDescription className="whitespace-pre-line">
                {task.description || "Sem descrição."}
              </DialogDescription>
            </DialogHeader>

            <dl className="grid grid-cols-2 gap-4 rounded-lg bg-surface p-4 text-sm">
              <div>
                <dt className="flex items-center gap-1.5 text-muted-foreground">
                  <CalendarDays className="size-4" aria-hidden="true" /> Início
                </dt>
                <dd className="nums mt-1 font-medium">{formatDate(task.startDate)}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-muted-foreground">
                  <CalendarDays className="size-4" aria-hidden="true" /> Término
                </dt>
                <dd className={`nums mt-1 font-medium ${overdue ? "text-overdue" : ""}`}>
                  {formatDate(task.endDate)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Duração</dt>
                <dd className="nums mt-1 font-medium">
                  {durationInDays(task.startDate, task.endDate)}{" "}
                  {durationInDays(task.startDate, task.endDate) === 1 ? "dia" : "dias"}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="size-4" aria-hidden="true" /> Criada em
                </dt>
                <dd className="nums mt-1 font-medium">{formatDateTime(task.createdAt)}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium">Alterar status</span>
              <StatusSelect task={task} />
            </div>

            <DialogFooter className="gap-2 sm:justify-between sm:gap-2">
              <Button variant="ghost" className="text-destructive hover:bg-overdue-soft hover:text-destructive" onClick={() => requestDelete(task.id)}>
                <Trash2 aria-hidden="true" /> Excluir
              </Button>
              <div className="flex flex-col-reverse gap-2 sm:flex-row">
                <Button variant="outline" onClick={closeDetails}>
                  Fechar
                </Button>
                <Button onClick={() => openEdit(task.id)}>
                  <Pencil aria-hidden="true" /> Editar
                </Button>
              </div>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
