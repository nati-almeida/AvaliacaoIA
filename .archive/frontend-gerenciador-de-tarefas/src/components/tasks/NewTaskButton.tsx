import { Plus } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { useTasks } from "@/lib/tasks/store";

export function NewTaskButton({ label = "Nova tarefa", ...props }: ButtonProps & { label?: string }) {
  const { openCreate } = useTasks();
  return (
    <Button onClick={openCreate} {...props}>
      <Plus aria-hidden="true" />
      {label}
    </Button>
  );
}
