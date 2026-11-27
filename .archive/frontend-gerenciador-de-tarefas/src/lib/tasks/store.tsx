import { createContext, useCallback, useContext, useMemo, useReducer, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { createMockTasks } from "./mock";
import { buildNewTask } from "./rules";
import { STATUS_LABELS, type Task, type TaskInput, type TaskStatus } from "./types";

export type TaskAction =
  | { type: "create"; task: Task }
  | { type: "update"; id: string; input: TaskInput }
  | { type: "delete"; id: string }
  | { type: "setStatus"; id: string; status: TaskStatus };

export function tasksReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case "create":
      return [action.task, ...state];
    case "update":
      return state.map((t) =>
        t.id === action.id
          ? {
              ...t,
              title: action.input.title.trim(),
              description: action.input.description.trim(),
              startDate: action.input.startDate,
              endDate: action.input.endDate,
              status: action.input.status,
            }
          : t,
      );
    case "delete":
      return state.filter((t) => t.id !== action.id);
    case "setStatus":
      return state.map((t) => (t.id === action.id ? { ...t, status: action.status } : t));
  }
}

type FormState = { mode: "create" } | { mode: "edit"; taskId: string } | null;

interface TasksContextValue {
  tasks: Task[];
  today: Date;
  getTask: (id: string | null) => Task | undefined;
  createTask: (input: TaskInput) => void;
  updateTask: (id: string, input: TaskInput) => void;
  deleteTask: (id: string) => void;
  setStatus: (id: string, status: TaskStatus) => void;
  // Interface: formulário, detalhes e confirmação de exclusão
  form: FormState;
  detailsId: string | null;
  deleteId: string | null;
  openCreate: () => void;
  openEdit: (id: string) => void;
  closeForm: () => void;
  openDetails: (id: string) => void;
  closeDetails: () => void;
  requestDelete: (id: string) => void;
  cancelDelete: () => void;
}

const TasksContext = createContext<TasksContextValue | null>(null);

let idCounter = 0;
const nextId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `task-${Date.now()}-${++idCounter}`;

export function TasksProvider({ children }: { children: ReactNode }) {
  const [today] = useState(() => new Date());
  const [tasks, dispatch] = useReducer(tasksReducer, today, createMockTasks);
  const [form, setForm] = useState<FormState>(null);
  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const getTask = useCallback((id: string | null) => tasks.find((t) => t.id === id), [tasks]);

  const value = useMemo<TasksContextValue>(
    () => ({
      tasks,
      today,
      getTask,
      createTask: (input) => {
        dispatch({ type: "create", task: buildNewTask(input, new Date(), nextId()) });
        toast.success("Tarefa cadastrada", { description: input.title.trim() });
      },
      updateTask: (id, input) => {
        dispatch({ type: "update", id, input });
        toast.success("Alterações salvas", { description: input.title.trim() });
      },
      deleteTask: (id) => {
        const task = tasks.find((t) => t.id === id);
        dispatch({ type: "delete", id });
        setDetailsId((current) => (current === id ? null : current));
        toast.success("Tarefa excluída", { description: task?.title });
      },
      setStatus: (id, status) => {
        const task = tasks.find((t) => t.id === id);
        if (!task || task.status === status) return;
        dispatch({ type: "setStatus", id, status });
        toast.success(`Status alterado para "${STATUS_LABELS[status]}"`, {
          description: task.title,
        });
      },
      form,
      detailsId,
      deleteId,
      openCreate: () => setForm({ mode: "create" }),
      openEdit: (id) => {
        setDetailsId(null);
        setForm({ mode: "edit", taskId: id });
      },
      closeForm: () => setForm(null),
      openDetails: (id) => setDetailsId(id),
      closeDetails: () => setDetailsId(null),
      requestDelete: (id) => setDeleteId(id),
      cancelDelete: () => setDeleteId(null),
    }),
    [tasks, today, getTask, form, detailsId, deleteId],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks deve ser usado dentro de <TasksProvider>");
  return ctx;
}
