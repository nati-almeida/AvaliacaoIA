import { TriangleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { STATUS_LABELS, type TaskStatus } from "@/lib/tasks/types";
import { cn } from "@/lib/utils";

import { STATUS_ICONS } from "./status-meta";

export function StatusBadge({ status, className }: { status: TaskStatus; className?: string }) {
  const Icon = STATUS_ICONS[status];
  return (
    <Badge variant={status} className={className}>
      <Icon aria-hidden="true" />
      {STATUS_LABELS[status]}
    </Badge>
  );
}

export function OverdueBadge({ className }: { className?: string }) {
  return (
    <Badge variant="overdue" className={cn(className)}>
      <TriangleAlert aria-hidden="true" />
      Atrasada
    </Badge>
  );
}
