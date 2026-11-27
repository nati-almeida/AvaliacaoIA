export const TASK_STATUSES = ["open", "in_progress", "done"] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const STATUS_LABELS: Record<TaskStatus, string> = {
  open: "Em aberto",
  in_progress: "Em andamento",
  done: "Concluído",
};

/** Datas de calendário usam o formato "yyyy-MM-dd"; createdAt é ISO completo. */
export interface Task {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  status: TaskStatus;
  createdAt: string;
}

export interface TaskInput {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  status: TaskStatus;
}

export interface TaskFilters {
  query: string;
  status: TaskStatus | "all";
  from: string;
  to: string;
}

export const EMPTY_FILTERS: TaskFilters = { query: "", status: "all", from: "", to: "" };
