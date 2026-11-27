import { useId, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useTasks } from "@/lib/tasks/store";
import { toDateKey, validateTaskInput, type TaskFormErrors } from "@/lib/tasks/rules";
import { STATUS_LABELS, TASK_STATUSES, type Task, type TaskInput, type TaskStatus } from "@/lib/tasks/types";

import { StatusBadge } from "./StatusBadge";

export function TaskFormDialog() {
  const { form, closeForm, getTask, createTask, updateTask, today } = useTasks();
  const editing = form?.mode === "edit" ? getTask(form.taskId) : undefined;
  const open = form?.mode === "create" || Boolean(editing);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && closeForm()}>
      <DialogContent className="max-h-[92svh] overflow-y-auto sm:max-w-lg">
        {open && (
          <TaskForm
            key={editing?.id ?? "new"}
            task={editing}
            todayKey={toDateKey(today)}
            onCancel={closeForm}
            onSubmit={(values) => {
              if (editing) updateTask(editing.id, values);
              else createTask(values);
              closeForm();
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

const FIELD_ORDER: (keyof TaskFormErrors)[] = ["title", "startDate", "endDate"];

function TaskForm({
  task,
  todayKey,
  onCancel,
  onSubmit,
}: {
  task?: Task | undefined;
  todayKey: string;
  onCancel: () => void;
  onSubmit: (values: TaskInput) => void;
}) {
  const uid = useId();
  const ids = {
    title: `${uid}-title`,
    description: `${uid}-description`,
    startDate: `${uid}-start`,
    endDate: `${uid}-end`,
    status: `${uid}-status`,
  };
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<TaskInput>(() =>
    task
      ? {
          title: task.title,
          description: task.description,
          startDate: task.startDate,
          endDate: task.endDate,
          status: task.status,
        }
      : { title: "", description: "", startDate: todayKey, endDate: todayKey, status: "open" },
  );
  const [submitted, setSubmitted] = useState(false);
  const errors: TaskFormErrors = submitted ? validateTaskInput(values) : {};
  const errorCount = Object.keys(errors).length;

  const set = <K extends keyof TaskInput>(key: K, value: TaskInput[K]) =>
    setValues((v) => ({ ...v, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validateTaskInput(values);
    const first = FIELD_ORDER.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(ids[first])}`)?.focus();
      return;
    }
    onSubmit(values);
  };

  const fieldProps = (key: keyof TaskFormErrors) => ({
    id: ids[key],
    "aria-required": true,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${ids[key]}-error` : undefined,
  });

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
      <DialogHeader>
        <DialogTitle>{task ? "Editar tarefa" : "Nova tarefa"}</DialogTitle>
        <DialogDescription>
          Campos marcados com <span aria-hidden="true">*</span>
          <span className="sr-only">asterisco</span> são obrigatórios.
        </DialogDescription>
      </DialogHeader>

      {errorCount > 0 && (
        <p role="alert" className="rounded-md bg-overdue-soft px-3 py-2 text-sm text-overdue">
          {errorCount === 1 ? "Corrija o campo destacado para salvar." : `Corrija os ${errorCount} campos destacados para salvar.`}
        </p>
      )}

      <Field label="Título" required htmlFor={ids.title} error={errors.title}>
        <Input
          {...fieldProps("title")}
          value={values.title}
          onChange={(e) => set("title", e.target.value)}
          placeholder="Ex.: Pagar conta de internet"
          maxLength={120}
          autoFocus
        />
      </Field>

      <Field label="Descrição" htmlFor={ids.description}>
        <Textarea
          id={ids.description}
          value={values.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Detalhes, observações ou próximos passos (opcional)"
          rows={3}
          maxLength={600}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Data de início" required htmlFor={ids.startDate} error={errors.startDate}>
          <Input
            {...fieldProps("startDate")}
            type="date"
            value={values.startDate}
            onChange={(e) => set("startDate", e.target.value)}
          />
        </Field>
        <Field label="Data de término" required htmlFor={ids.endDate} error={errors.endDate}>
          <Input
            {...fieldProps("endDate")}
            type="date"
            min={values.startDate || undefined}
            value={values.endDate}
            onChange={(e) => set("endDate", e.target.value)}
          />
        </Field>
      </div>

      {task ? (
        <Field label="Status" htmlFor={ids.status}>
          <Select value={values.status} onValueChange={(v) => set("status", v as TaskStatus)}>
            <SelectTrigger id={ids.status}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TASK_STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {STATUS_LABELS[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      ) : (
        <div className="space-y-1.5">
          <p className="text-sm font-medium">Status</p>
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <StatusBadge status="open" />
            <span>Definido automaticamente ao cadastrar.</span>
          </div>
        </div>
      )}

      <DialogFooter className="gap-2 pt-2 sm:gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">Salvar</Button>
      </DialogFooter>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor} className={error ? "text-destructive" : undefined}>
        {label}
        {required && (
          <span className="ml-0.5 text-destructive" aria-hidden="true">
            *
          </span>
        )}
      </Label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
