import { createFileRoute } from "@tanstack/react-router";
import { Eye, ListTodo, Pencil, Search, SearchX, Trash2, X } from "lucide-react";
import { useId, useMemo, useState } from "react";

import { PageHeader } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/tasks/EmptyState";
import { NewTaskButton } from "@/components/tasks/NewTaskButton";
import { OverdueBadge } from "@/components/tasks/StatusBadge";
import { StatusSelect } from "@/components/tasks/StatusSelect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { APP_NAME } from "@/lib/brand";
import { formatDate, formatDateTime } from "@/lib/tasks/format";
import { filterTasks, hasActiveFilters, isOverdue, sortByStart } from "@/lib/tasks/rules";
import { useTasks } from "@/lib/tasks/store";
import { EMPTY_FILTERS, STATUS_LABELS, TASK_STATUSES, type Task, type TaskFilters } from "@/lib/tasks/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/tarefas")({
  head: () => ({
    meta: [
      { title: `Minhas tarefas — ${APP_NAME}` },
      { name: "description", content: "Pesquise, filtre por status e período, edite e acompanhe todas as suas tarefas." },
      { property: "og:title", content: `Minhas tarefas — ${APP_NAME}` },
      { property: "og:description", content: "Pesquise, filtre, edite e acompanhe todas as suas tarefas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TasksPage,
});

function TasksPage() {
  const { tasks, openCreate } = useTasks();
  const [filters, setFilters] = useState<TaskFilters>(EMPTY_FILTERS);
  const results = useMemo(() => sortByStart(filterTasks(tasks, filters)), [tasks, filters]);
  const active = hasActiveFilters(filters);
  const invalidRange = Boolean(filters.from && filters.to && filters.to < filters.from);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Minhas tarefas"
        description={`${tasks.length} ${tasks.length === 1 ? "tarefa cadastrada" : "tarefas cadastradas"}`}
        actions={<NewTaskButton />}
      />

      {tasks.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title="Nenhuma tarefa por aqui ainda"
          description="Quando você cadastrar tarefas, elas aparecerão nesta lista."
          action={<Button onClick={openCreate}>Cadastrar primeira tarefa</Button>}
        />
      ) : (
        <>
          <FiltersBar filters={filters} onChange={setFilters} active={active} invalidRange={invalidRange} />

          <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
            {active
              ? `${results.length} ${results.length === 1 ? "tarefa encontrada" : "tarefas encontradas"}`
              : `Mostrando todas as ${results.length} tarefas`}
          </p>

          {results.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="Nenhuma tarefa encontrada"
              description="Tente outros termos de pesquisa ou ajuste os filtros de status e período."
              action={
                <Button variant="outline" onClick={() => setFilters(EMPTY_FILTERS)}>
                  <X aria-hidden="true" /> Limpar filtros
                </Button>
              }
            />
          ) : (
            <>
              <TasksTable tasks={results} />
              <ul className="space-y-3 lg:hidden" aria-label="Lista de tarefas">
                {results.map((t) => (
                  <TaskCard key={t.id} task={t} />
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </div>
  );
}

function FiltersBar({
  filters,
  onChange,
  active,
  invalidRange,
}: {
  filters: TaskFilters;
  onChange: (f: TaskFilters) => void;
  active: boolean;
  invalidRange: boolean;
}) {
  const uid = useId();
  const set = <K extends keyof TaskFilters>(k: K, v: TaskFilters[K]) => onChange({ ...filters, [k]: v });

  return (
    <section aria-label="Pesquisa e filtros" className="rounded-xl border bg-card p-4 shadow-card">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto] xl:items-end">
        <div className="space-y-1.5 md:col-span-2 xl:col-span-1">
          <Label htmlFor={`${uid}-q`}>Pesquisar</Label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              id={`${uid}-q`}
              type="search"
              placeholder="Título ou descrição"
              value={filters.query}
              onChange={(e) => set("query", e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${uid}-status`}>Status</Label>
          <Select value={filters.status} onValueChange={(v) => set("status", v as TaskFilters["status"])}>
            <SelectTrigger id={`${uid}-status`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os status</SelectItem>
              {TASK_STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {STATUS_LABELS[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-3 md:col-span-1 xl:col-span-2">
          <div className="space-y-1.5">
            <Label htmlFor={`${uid}-from`}>Período: de</Label>
            <Input id={`${uid}-from`} type="date" value={filters.from} onChange={(e) => set("from", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`${uid}-to`}>até</Label>
            <Input
              id={`${uid}-to`}
              type="date"
              value={filters.to}
              min={filters.from || undefined}
              onChange={(e) => set("to", e.target.value)}
              aria-invalid={invalidRange || undefined}
              aria-describedby={invalidRange ? `${uid}-range-error` : undefined}
            />
          </div>
        </div>
        <Button
          variant="ghost"
          onClick={() => onChange(EMPTY_FILTERS)}
          disabled={!active}
          className="md:col-span-2 md:justify-self-start xl:col-span-1"
        >
          <X aria-hidden="true" /> Limpar filtros
        </Button>
      </div>
      {invalidRange && (
        <p id={`${uid}-range-error`} className="mt-3 text-sm text-destructive">
          A data final do período é anterior à inicial — nenhuma tarefa pode ser encontrada.
        </p>
      )}
    </section>
  );
}

function RowActions({ task }: { task: Task }) {
  const { openDetails, openEdit, requestDelete } = useTasks();
  const actions = [
    { label: "Visualizar detalhes", icon: Eye, onClick: () => openDetails(task.id) },
    { label: "Editar", icon: Pencil, onClick: () => openEdit(task.id) },
    { label: "Excluir", icon: Trash2, onClick: () => requestDelete(task.id), danger: true },
  ];
  return (
    <div className="flex items-center gap-0.5">
      {actions.map((a) => (
        <Tooltip key={a.label}>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={a.onClick}
              aria-label={`${a.label}: ${task.title}`}
              className={a.danger ? "text-muted-foreground hover:bg-overdue-soft hover:text-destructive" : "text-muted-foreground"}
            >
              <a.icon aria-hidden="true" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>{a.label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

function TitleCell({ task, overdue }: { task: Task; overdue: boolean }) {
  const { openDetails } = useTasks();
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => openDetails(task.id)}
          className="rounded-sm text-left font-medium hover:underline"
        >
          {task.title}
        </button>
        {overdue && <OverdueBadge />}
      </div>
      {task.description && (
        <p className="mt-0.5 line-clamp-1 text-sm text-muted-foreground">{task.description}</p>
      )}
    </div>
  );
}

function TasksTable({ tasks }: { tasks: Task[] }) {
  const { today } = useTasks();
  return (
    <div className="hidden overflow-hidden rounded-xl border bg-card shadow-card lg:block">
      <table className="w-full text-sm">
        <caption className="sr-only">Tarefas cadastradas</caption>
        <thead className="bg-surface text-left text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">Tarefa</th>
            <th scope="col" className="px-3 py-3 font-medium">Início</th>
            <th scope="col" className="px-3 py-3 font-medium">Término</th>
            <th scope="col" className="px-3 py-3 font-medium">Status</th>
            <th scope="col" className="px-3 py-3 font-medium">Criada em</th>
            <th scope="col" className="px-3 py-3 text-right font-medium">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {tasks.map((t) => {
            const overdue = isOverdue(t, today);
            return (
              <tr key={t.id} className={cn("align-middle", overdue && "bg-overdue-soft/40")}>
                <td className={cn("max-w-[22rem] border-l-2 px-4 py-3", overdue ? "border-overdue" : "border-transparent")}>
                  <TitleCell task={t} overdue={overdue} />
                </td>
                <td className="nums whitespace-nowrap px-3 py-3">{formatDate(t.startDate)}</td>
                <td className={cn("nums whitespace-nowrap px-3 py-3", overdue && "font-medium text-overdue")}>
                  {formatDate(t.endDate)}
                </td>
                <td className="px-3 py-3">
                  <StatusSelect task={t} />
                </td>
                <td className="nums whitespace-nowrap px-3 py-3 text-muted-foreground">{formatDate(t.createdAt.slice(0, 10))}</td>
                <td className="px-3 py-3">
                  <div className="flex justify-end">
                    <RowActions task={t} />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function TaskCard({ task }: { task: Task }) {
  const { today } = useTasks();
  const overdue = isOverdue(task, today);
  return (
    <li className={cn("rounded-xl border border-l-4 bg-card p-4 shadow-card", overdue ? "border-l-overdue" : "border-l-transparent")}>
      <TitleCell task={task} overdue={overdue} />
      <dl className="nums mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-xs text-muted-foreground">Início</dt>
          <dd>{formatDate(task.startDate)}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Término</dt>
          <dd className={overdue ? "font-medium text-overdue" : undefined}>{formatDate(task.endDate)}</dd>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <dt className="text-xs text-muted-foreground">Criada em</dt>
          <dd>{formatDateTime(task.createdAt)}</dd>
        </div>
      </dl>
      <div className="mt-3 flex items-center justify-between gap-2 border-t pt-3">
        <StatusSelect task={task} />
        <RowActions task={task} />
      </div>
    </li>
  );
}
