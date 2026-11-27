import { describe, expect, it } from "vitest";

import { createMockTasks } from "./mock";
import {
  buildNewTask,
  computeStats,
  filterTasks,
  isOverdue,
  selectDashboard,
  tasksInMonth,
  tasksOnDay,
  validateTaskInput,
} from "./rules";
import { tasksReducer } from "./store";
import { EMPTY_FILTERS, type Task, type TaskInput } from "./types";

const today = new Date(2026, 10, 18); // 18/11/2026

const task = (over: Partial<Task>): Task => ({
  id: "t",
  title: "Tarefa",
  description: "",
  startDate: "2026-11-10",
  endDate: "2026-11-12",
  status: "open",
  createdAt: "2026-11-01T10:00:00.000Z",
  ...over,
});

const input = (over: Partial<TaskInput> = {}): TaskInput => ({
  title: "Pagar boleto",
  description: "",
  startDate: "2026-11-18",
  endDate: "2026-11-20",
  status: "in_progress",
  ...over,
});

describe("tarefas atrasadas", () => {
  it("é atrasada quando o término é antes de hoje e não está concluída", () => {
    expect(isOverdue(task({ endDate: "2026-11-17", status: "in_progress" }), today)).toBe(true);
  });
  it("não é atrasada quando está concluída", () => {
    expect(isOverdue(task({ endDate: "2026-11-17", status: "done" }), today)).toBe(false);
  });
  it("não é atrasada quando termina hoje", () => {
    expect(isOverdue(task({ endDate: "2026-11-18" }), today)).toBe(false);
  });
});

describe("validação do formulário", () => {
  it("exige título, início e término", () => {
    const errors = validateTaskInput(input({ title: "  ", startDate: "", endDate: "" }));
    expect(Object.keys(errors).sort()).toEqual(["endDate", "startDate", "title"]);
  });
  it("não aceita término antes do início", () => {
    expect(validateTaskInput(input({ startDate: "2026-11-20", endDate: "2026-11-19" })).endDate).toBe(
      "A data de término não pode ser anterior à data de início.",
    );
  });
  it("aceita início e término no mesmo dia", () => {
    expect(validateTaskInput(input({ startDate: "2026-11-20", endDate: "2026-11-20" }))).toEqual({});
  });
});

describe("criação", () => {
  it("nova tarefa sempre nasce Em aberto com data de criação automática", () => {
    const now = new Date("2026-11-18T12:00:00.000Z");
    const created = buildNewTask(input({ status: "done" }), now, "x");
    expect(created.status).toBe("open");
    expect(created.createdAt).toBe("2026-11-18T12:00:00.000Z");
  });
});

describe("pesquisa e filtros", () => {
  const list = [
    task({ id: "a", title: "Consulta médica", description: "Levar exames", status: "open", startDate: "2026-11-01", endDate: "2026-11-05" }),
    task({ id: "b", title: "Mercado", description: "Comprar café", status: "done", startDate: "2026-11-20", endDate: "2026-11-20" }),
    task({ id: "c", title: "Curso", description: "Módulo de exames práticos", status: "in_progress", startDate: "2026-11-03", endDate: "2026-12-10" }),
  ];
  const ids = (r: Task[]) => r.map((t) => t.id);

  it("pesquisa no título ignorando acentos e maiúsculas", () => {
    expect(ids(filterTasks(list, { ...EMPTY_FILTERS, query: "MEDICA" }))).toEqual(["a"]);
  });
  it("pesquisa na descrição", () => {
    expect(ids(filterTasks(list, { ...EMPTY_FILTERS, query: "café" }))).toEqual(["b"]);
  });
  it("filtra por status", () => {
    expect(ids(filterTasks(list, { ...EMPTY_FILTERS, status: "done" }))).toEqual(["b"]);
  });
  it("filtra por período incluindo tarefas que cruzam o intervalo", () => {
    expect(ids(filterTasks(list, { ...EMPTY_FILTERS, from: "2026-11-06", to: "2026-11-19" }))).toEqual(["c"]);
  });
  it("combina pesquisa e status", () => {
    expect(ids(filterTasks(list, { ...EMPTY_FILTERS, query: "exames", status: "in_progress" }))).toEqual(["c"]);
  });
});

describe("calendário", () => {
  it("tarefa de vários dias aparece em cada dia do intervalo", () => {
    const t = task({ startDate: "2026-11-10", endDate: "2026-11-12" });
    expect(tasksOnDay([t], "2026-11-10")).toHaveLength(1);
    expect(tasksOnDay([t], "2026-11-11")).toHaveLength(1);
    expect(tasksOnDay([t], "2026-11-12")).toHaveLength(1);
    expect(tasksOnDay([t], "2026-11-13")).toHaveLength(0);
  });
  it("conta no mês tarefas que atravessam a virada do mês", () => {
    const t = task({ startDate: "2026-10-28", endDate: "2026-11-02" });
    expect(tasksInMonth([t], 2026, 9)).toHaveLength(1);
    expect(tasksInMonth([t], 2026, 10)).toHaveLength(1);
    expect(tasksInMonth([t], 2026, 11)).toHaveLength(0);
  });
});

describe("indicadores e operações", () => {
  it("indicadores refletem exclusão e mudança de status", () => {
    let state = [
      task({ id: "a", status: "open", endDate: "2026-11-10" }),
      task({ id: "b", status: "in_progress", endDate: "2026-11-30" }),
      task({ id: "c", status: "done" }),
    ];
    expect(computeStats(state, today)).toEqual({ total: 3, open: 1, inProgress: 1, done: 1, overdue: 1 });
    state = tasksReducer(state, { type: "setStatus", id: "a", status: "done" });
    expect(computeStats(state, today)).toEqual({ total: 3, open: 0, inProgress: 1, done: 2, overdue: 0 });
    state = tasksReducer(state, { type: "delete", id: "b" });
    expect(computeStats(state, today).total).toBe(2);
  });

  it("dados demonstrativos incluem tarefas futuras, atuais, concluídas e atrasadas", () => {
    const mocks = createMockTasks(today);
    const d = selectDashboard(mocks, today);
    expect(d.upcoming.length).toBeGreaterThan(0);
    expect(d.overdue.length).toBeGreaterThan(0);
    expect(mocks.some((t) => t.status === "done")).toBe(true);
    expect(tasksOnDay(mocks, "2026-11-18").length).toBeGreaterThan(0);
  });
});
