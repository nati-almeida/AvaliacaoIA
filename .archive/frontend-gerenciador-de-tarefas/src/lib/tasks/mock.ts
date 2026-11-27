import { addDays, setHours, setMinutes } from "date-fns";

import { toDateKey } from "./rules";
import type { Task, TaskStatus } from "./types";

type Seed = [title: string, description: string, start: number, end: number, status: TaskStatus, createdOffset: number];

/** Dias relativos a hoje: há tarefas futuras, atuais, concluídas e atrasadas. */
const SEEDS: Seed[] = [
  ["Revisar orçamento mensal", "Conferir gastos do cartão e ajustar a planilha de despesas fixas.", -2, 1, "in_progress", -3],
  ["Consulta com o dentista", "Limpeza semestral às 14h. Levar a carteirinha do plano.", 3, 3, "open", -6],
  ["Renovar seguro do carro", "Comparar três cotações antes do vencimento da apólice.", -10, -3, "open", -12],
  ["Curso de inglês — módulo 4", "Assistir às aulas da semana e entregar os exercícios de listening.", -14, 14, "in_progress", -15],
  ["Organizar documentos do imposto de renda", "Separar informes de rendimentos e recibos médicos.", -20, -5, "done", -22],
  ["Planejar viagem de fim de ano", "Definir roteiro, reservar hospedagem e pesquisar passagens.", 5, 12, "open", -2],
  ["Pagar conta de energia", "Boleto disponível no aplicativo da distribuidora.", -6, -1, "in_progress", -7],
  ["Treino de corrida — preparação 10 km", "Três treinos por semana seguindo a planilha do treinador.", -7, 21, "in_progress", -8],
  ["Comprar presente de aniversário da Ana", "Ideias: livro de receitas ou kit de jardinagem.", 1, 2, "open", -1],
  ["Ler livro do clube de leitura", "Terminar os capítulos finais antes do encontro.", -30, -8, "done", -31],
  ["Agendar revisão do notebook", "Bateria descarregando rápido; ver assistência autorizada.", 0, 0, "open", 0],
  ["Arrumar o home office", "Organizar cabos, prateleira e trocar a lâmpada da luminária.", -4, -2, "done", -5],
  ["Reunião de condomínio", "Pauta: reforma da fachada e novo regulamento interno.", 9, 9, "open", -4],
  ["Montar cardápio das próximas semanas", "Planejar refeições e lista de compras do mercado.", 20, 22, "open", -1],
  ["Atualizar currículo", "Incluir os projetos recentes e revisar o perfil profissional.", -40, -35, "done", -42],
  ["Exame de rotina", "Pedido médico já emitido; jejum de 8 horas.", 45, 45, "open", -3],
  ["Renovar passaporte", "Agendar atendimento e separar a documentação necessária.", 70, 75, "open", -9],
  ["Doar roupas de inverno", "Separar peças e levar ao ponto de coleta do bairro.", -62, -58, "done", -65],
];

export function createMockTasks(today: Date): Task[] {
  return SEEDS.map(([title, description, start, end, status, created], index) => ({
    id: `demo-${index + 1}`,
    title,
    description,
    startDate: toDateKey(addDays(today, start)),
    endDate: toDateKey(addDays(today, end)),
    status,
    createdAt: setMinutes(setHours(addDays(today, created), 8 + (index % 10)), (index * 7) % 60).toISOString(),
  }));
}
