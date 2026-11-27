import { DeleteTaskDialog } from "./DeleteTaskDialog";
import { TaskDetailsDialog } from "./TaskDetailsDialog";
import { TaskFormDialog } from "./TaskFormDialog";

export function TaskDialogs() {
  return (
    <>
      <TaskFormDialog />
      <TaskDetailsDialog />
      <DeleteTaskDialog />
    </>
  );
}
