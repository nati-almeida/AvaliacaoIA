import { createFileRoute } from "@tanstack/react-router";
import {
  AlarmClock,
  CalendarClock,
  Circle,
  CircleCheck,
  CircleDot,
  History,
  ListTodo,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { PageHeader } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/tasks/EmptyState";
import { NewTaskButton } from "@/components/tasks/NewTaskButton";
import { TaskCompactItem } from "@/components/tasks/TaskCompactItem";
import { APP_NAME } from "@/lib/brand";
import { formatLong } from "@/lib/tasks/format";
import { ATTENTION_WINDOW_DAYS, computeStats, selectDashboard } from "@/lib/tasks/rules";
import { useTasks } from "@/lib/tasks/store";
import type { Task } from "@/lib/tasks/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Visão geral — ${APP_NAME}` },
      { name: "description", content: "Resumo das suas tarefas: em aberto, em andamento, concluídas e atrasadas, com próximas atividades." },
      { property: "og:title", content: `Visão geral — ${APP_NAME}` },
      { property: "og:description", content: "Resumo das suas tarefas: em aberto, em andamento, concluídas e atrasadas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const { tasks, today } = useTasks();
  const stats = computeStats(tasks, today);
  const lists = selectDashboard(tasks, today);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Visão geral"
        description={formatLong(today, "EEEE, d 'de' MMMM 'de' yyyy")}
        actions={<NewTaskButton />}
      />

      <section aria-labelledby="indicadores">
        <h2 id="indicadores" className="sr-only">
          Indicadores
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <StatCard label="Total de tarefas" value={stats.total} icon={ListTodo} tone="text-primary" />
          <StatCard label="Em aberto" value={stats.open} icon={Circle} tone="text-status-open" />
          <StatCard label="Em andamento" value={stats.inProgress} icon={CircleDot} tone="text-status-progress" />
          <StatCard label="Concluídas" value={stats.done} icon={CircleCheck} tone="text-status-done" />
          <StatCard
            label="Atrasadas"
            value={stats.overdue}
            icon={TriangleAlert}
            tone="text-overdue"
            highlight={stats.overdue > 0}
          />
        </ul>
      </section>

      {tasks.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title="Você ainda não tem tarefas"
          description="Cadastre sua primeira atividade para começar a organizar sua rotina."
          action={<NewTaskButton label="Cadastrar primeira tarefa" />}
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <TaskSection
            title="Precisam de atenção"
            description={`Pendentes que terminam hoje ou nos próximos ${ATTENTION_WINDOW_DAYS} dias`}
            icon={AlarmClock}
            tasks={lists.attention}
            empty="Nada vencendo nos próximos dias."
          />
          <TaskSection
            title="Prazo vencido"
            description="Término já passou e a tarefa não foi concluída"
            icon={TriangleAlert}
            tasks={lists.overdue}
            empty="Nenhuma tarefa atrasada. Bom trabalho!"
            danger
          />
          <TaskSection
            title="Próximas atividades"
            description="Pendentes que ainda vão começar"
            icon={CalendarClock}
            tasks={lists.upcoming}
            empty="Nenhuma atividade futura cadastrada."
          />
          <TaskSection
            title="Tarefas recentes"
            description="Últimas cadastradas"
            icon={History}
            tasks={lists.recent}
            empty="Nenhuma tarefa cadastrada."
          />
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  tone,
  highlight,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
  tone: string;
  highlight?: boolean;
}) {
  return (
    <li
      className={cn(
        "rounded-xl border bg-card p-4 shadow-card last:col-span-2 sm:last:col-span-1",
        highlight && "border-overdue/30 bg-overdue-soft",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{label}</p>
        <Icon className={cn("size-4", tone)} aria-hidden="true" />
      </div>
      <p className={cn("nums mt-3 text-3xl font-semibold tracking-tight", highlight && "text-overdue")}>
        {value}
      </p>
    </li>
  );
}

function TaskSection({
  title,
  description,
  icon: Icon,
  tasks,
  empty,
  danger,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
  tasks: Task[];
  empty: ReactNode;
  danger?: boolean;
}) {
  const id = title.toLowerCase().replace(/\s+/g, "-");
  return (
    <section aria-labelledby={id} className="rounded-xl border bg-card shadow-card">
      <header className="flex items-start gap-3 border-b px-4 py-3.5">
        <span
          className={cn(
            "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg",
            danger ? "bg-overdue-soft text-overdue" : "bg-accent text-accent-foreground",
          )}
        >
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id={id} className="text-sm font-semibold">
            {title}
            <span className="nums ml-2 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
              {tasks.length}
            </span>
          </h2>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </header>
      {tasks.length === 0 ? (
        <p className="px-4 py-8 text-center text-sm text-muted-foreground">{empty}</p>
      ) : (
        <ul className="divide-y px-3">
          {tasks.map((t) => (
            <TaskCompactItem key={t.id} task={t} />
          ))}
        </ul>
      )}
    </section>
  );
}
