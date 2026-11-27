import { createFileRoute } from "@tanstack/react-router";
import {
  addMonths,
  addWeeks,
  addYears,
  endOfWeek,
  format,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { DayTasksPanel } from "@/components/calendar/DayTasksPanel";
import { MonthView } from "@/components/calendar/MonthView";
import { WEEK_OPTIONS, WeekView } from "@/components/calendar/WeekView";
import { YearView } from "@/components/calendar/YearView";
import { PageHeader } from "@/components/layout/PageHeader";
import { NewTaskButton } from "@/components/tasks/NewTaskButton";
import { OverdueBadge, StatusBadge } from "@/components/tasks/StatusBadge";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { APP_NAME } from "@/lib/brand";
import { capitalize } from "@/lib/tasks/format";
import { toDateKey } from "@/lib/tasks/rules";
import { useTasks } from "@/lib/tasks/store";
import { TASK_STATUSES } from "@/lib/tasks/types";

export const Route = createFileRoute("/calendario")({
  head: () => ({
    meta: [
      { title: `Calendário — ${APP_NAME}` },
      { name: "description", content: "Veja suas tarefas no calendário semanal, mensal ou anual e navegue entre os períodos." },
      { property: "og:title", content: `Calendário — ${APP_NAME}` },
      { property: "og:description", content: "Suas tarefas no calendário semanal, mensal ou anual." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CalendarPage,
});

type View = "week" | "month" | "year";
const VIEW_LABELS: Record<View, string> = { week: "Semanal", month: "Mensal", year: "Anual" };

function periodLabel(view: View, cursor: Date) {
  if (view === "year") return format(cursor, "yyyy");
  if (view === "month") return capitalize(format(cursor, "MMMM 'de' yyyy", { locale: ptBR }));
  const start = startOfWeek(cursor, WEEK_OPTIONS);
  const end = endOfWeek(cursor, WEEK_OPTIONS);
  const sameMonth = isSameMonth(start, end);
  return `${format(start, sameMonth ? "d" : "d 'de' MMM", { locale: ptBR })} – ${format(end, "d 'de' MMM 'de' yyyy", { locale: ptBR })}`.replace(/\./g, "");
}

const NAV_UNIT: Record<View, { prev: string; next: string }> = {
  week: { prev: "Semana anterior", next: "Próxima semana" },
  month: { prev: "Mês anterior", next: "Próximo mês" },
  year: { prev: "Ano anterior", next: "Próximo ano" },
};

function CalendarPage() {
  const { today } = useTasks();
  const [view, setView] = useState<View>("month");
  const [cursor, setCursor] = useState(today);
  const [selectedKey, setSelectedKey] = useState(toDateKey(today));

  const moveTo = (next: Date, nextView: View = view) => {
    setCursor(next);
    if (nextView === "month") {
      setSelectedKey(isSameMonth(next, today) ? toDateKey(today) : toDateKey(startOfMonth(next)));
    }
  };

  const shift = (dir: 1 | -1) => {
    if (view === "week") moveTo(addWeeks(cursor, dir));
    else if (view === "month") moveTo(addMonths(cursor, dir));
    else moveTo(addYears(cursor, dir));
  };

  const goToday = () => {
    setCursor(today);
    setSelectedKey(toDateKey(today));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Calendário"
        description="Acompanhe suas tarefas por semana, mês ou ano."
        actions={<NewTaskButton />}
      />

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => shift(-1)} aria-label={NAV_UNIT[view].prev}>
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => shift(1)} aria-label={NAV_UNIT[view].next}>
            <ChevronRight aria-hidden="true" />
          </Button>
          <Button variant="outline" onClick={goToday}>
            Hoje
          </Button>
          <h2 className="nums ml-1 truncate text-lg font-semibold" aria-live="polite">
            {periodLabel(view, cursor)}
          </h2>
        </div>

        <ToggleGroup
          type="single"
          value={view}
          onValueChange={(v) => v && setView(v as View)}
          aria-label="Tipo de visualização"
          className="self-start rounded-lg border bg-card p-1 shadow-card md:self-auto"
        >
          {(Object.keys(VIEW_LABELS) as View[]).map((v) => (
            <ToggleGroupItem
              key={v}
              value={v}
              className="h-9 px-4 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
            >
              {VIEW_LABELS[v]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground" aria-label="Legenda">
        <span>Legenda:</span>
        {TASK_STATUSES.map((s) => (
          <StatusBadge key={s} status={s} />
        ))}
        <OverdueBadge />
      </div>

      {view === "week" && <WeekView cursor={cursor} />}

      {view === "month" && (
        <div className="grid gap-4 2xl:grid-cols-[minmax(0,1fr)_20rem] 2xl:items-start">
          <MonthView
            cursor={cursor}
            selectedKey={selectedKey}
            onSelect={(key) => {
              setSelectedKey(key);
              const d = parseISO(key);
              if (!isSameMonth(d, cursor)) setCursor(d);
            }}
          />
          <DayTasksPanel dayKey={selectedKey} />
        </div>
      )}

      {view === "year" && (
        <YearView
          year={cursor.getFullYear()}
          onOpenMonth={(m) => {
            setView("month");
            moveTo(new Date(cursor.getFullYear(), m, 1), "month");
          }}
        />
      )}
    </div>
  );
}
