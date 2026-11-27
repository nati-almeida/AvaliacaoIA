import { addDays, endOfMonth, format, startOfMonth } from "date-fns";

import type { Task, TaskFilters, TaskInput } from "./types";

export const toDateKey = (date: Date) => format(date, "yyyy-MM-dd");

/** Atrasada: término antes de hoje e status diferente de concluído. */
export function isOverdue(task: Pick<Task, "status" | "endDate">, today: Date) {
  return task.status !== "done" && task.endDate < toDateKey(today);
}

export interface TaskStats {
  total: number;
  open: number;
  inProgress: number;
  done: number;
  overdue: number;
}

export function computeStats(tasks: Task[], today: Date): TaskStats {
  return {
    total: tasks.length,
    open: tasks.filter((t) => t.status === "open").length,
    inProgress: tasks.filter((t) => t.status === "in_progress").length,
    done: tasks.filter((t) => t.status === "done").length,
    overdue: tasks.filter((t) => isOverdue(t, today)).length,
  };
}

export type TaskFormErrors = Partial<Record<"title" | "startDate" | "endDate", string>>;

export function validateTaskInput(input: TaskInput): TaskFormErrors {
  const errors: TaskFormErrors = {};
  if (!input.title.trim()) errors.title = "Informe um título para a tarefa.";
  if (!input.startDate) errors.startDate = "Informe a data de início.";
  if (!input.endDate) errors.endDate = "Informe a data de término.";
  else if (input.startDate && input.endDate < input.startDate)
    errors.endDate = "A data de término não pode ser anterior à data de início.";
  return errors;
}

/** Nova tarefa sempre nasce "Em aberto", com data de criação automática. */
export function buildNewTask(input: TaskInput, now: Date, id: string): Task {
  return {
    id,
    title: input.title.trim(),
    description: input.description.trim(),
    startDate: input.startDate,
    endDate: input.endDate,
    status: "open",
    createdAt: now.toISOString(),
  };
}

export const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();

/** A tarefa aparece no período quando seu intervalo cruza o intervalo do filtro. */
export function overlapsRange(task: Pick<Task, "startDate" | "endDate">, from: string, to: string) {
  if (from && task.endDate < from) return false;
  if (to && task.startDate > to) return false;
  return true;
}

export function matchesFilters(task: Task, filters: TaskFilters) {
  const query = normalizeText(filters.query);
  if (query) {
    const haystack = normalizeText(`${task.title} ${task.description}`);
    if (!haystack.includes(query)) return false;
  }
  if (filters.status !== "all" && task.status !== filters.status) return false;
  return overlapsRange(task, filters.from, filters.to);
}

export function filterTasks(tasks: Task[], filters: TaskFilters) {
  return tasks.filter((t) => matchesFilters(t, filters));
}

export const hasActiveFilters = (f: TaskFilters) =>
  Boolean(f.query.trim() || f.status !== "all" || f.from || f.to);

export const sortByStart = (tasks: Task[]) =>
  [...tasks].sort(
    (a, b) => a.startDate.localeCompare(b.startDate) || a.endDate.localeCompare(b.endDate),
  );

/** Tarefas de vários dias aparecem em todos os dias do intervalo. */
export const isTaskOnDay = (task: Pick<Task, "startDate" | "endDate">, dayKey: string) =>
  task.startDate <= dayKey && dayKey <= task.endDate;

export const tasksOnDay = (tasks: Task[], dayKey: string) =>
  sortByStart(tasks.filter((t) => isTaskOnDay(t, dayKey)));

export function tasksInMonth(tasks: Task[], year: number, monthIndex: number) {
  const ref = new Date(year, monthIndex, 1);
  return tasks.filter((t) =>
    overlapsRange(t, toDateKey(startOfMonth(ref)), toDateKey(endOfMonth(ref))),
  );
}

export const ATTENTION_WINDOW_DAYS = 3;

export function selectDashboard(tasks: Task[], today: Date, limit = 5) {
  const todayKey = toDateKey(today);
  const windowEnd = toDateKey(addDays(today, ATTENTION_WINDOW_DAYS));
  const pending = tasks.filter((t) => t.status !== "done");

  return {
    recent: [...tasks].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit),
    upcoming: sortByStart(pending.filter((t) => t.startDate > todayKey)).slice(0, limit),
    overdue: [...pending.filter((t) => isOverdue(t, today))].sort((a, b) =>
      a.endDate.localeCompare(b.endDate),
    ),
    /** Pendentes que terminam hoje ou nos próximos dias. */
    attention: [...pending.filter((t) => t.endDate >= todayKey && t.endDate <= windowEnd)].sort(
      (a, b) => a.endDate.localeCompare(b.endDate),
    ),
  };
}
