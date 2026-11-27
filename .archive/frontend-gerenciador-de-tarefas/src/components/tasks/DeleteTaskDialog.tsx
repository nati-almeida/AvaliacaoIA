import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { buttonVariants } from "@/components/ui/button";
import { useTasks } from "@/lib/tasks/store";

export function DeleteTaskDialog() {
  const { deleteId, getTask, cancelDelete, deleteTask } = useTasks();
  const task = getTask(deleteId);

  return (
    <AlertDialog open={Boolean(task)} onOpenChange={(o) => !o && cancelDelete()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir esta tarefa?</AlertDialogTitle>
          <AlertDialogDescription>
            A tarefa <strong className="font-medium text-foreground">“{task?.title}”</strong> será
            removida da sua lista e do calendário. Esta ação não pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2 sm:gap-2">
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            className={buttonVariants({ variant: "destructive" })}
            onClick={() => {
              if (task) deleteTask(task.id);
              cancelDelete();
            }}
          >
            Confirmar exclusão
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
