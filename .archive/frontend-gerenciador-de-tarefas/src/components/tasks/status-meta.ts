import { Circle, CircleCheck, CircleDot, type LucideIcon } from "lucide-react";

import type { TaskStatus } from "@/lib/tasks/types";

export const STATUS_ICONS: Record<TaskStatus, LucideIcon> = {
  open: Circle,
  in_progress: CircleDot,
  done: CircleCheck,
};

/** Classes de chip/realce por status (tokens do design system). */
export const STATUS_CHIP: Record<TaskStatus, string> = {
  open: "bg-status-open-soft text-status-open border-status-open",
  in_progress: "bg-status-progress-soft text-status-progress border-status-progress",
  done: "bg-status-done-soft text-status-done border-status-done",
};

export const STATUS_DOT: Record<TaskStatus, string> = {
  open: "bg-status-open",
  in_progress: "bg-status-progress",
  done: "bg-status-done",
};

export const OVERDUE_CHIP = "bg-overdue-soft text-overdue border-overdue";
