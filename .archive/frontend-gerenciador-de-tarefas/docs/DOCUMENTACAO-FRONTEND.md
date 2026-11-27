# Rotina — Documentação técnica do front-end

> Dados demonstrativos — ambiente de protótipo.

## 1. Descrição da aplicação
**Rotina** é uma aplicação web de gerenciamento pessoal de tarefas. Permite cadastrar, consultar, editar, excluir e alterar o status de tarefas, pesquisar e filtrar atividades e visualizá-las em calendários semanal, mensal e anual. Tarefas vencidas e não concluídas são destacadas como atrasadas. Toda a aplicação funciona apenas no navegador, com dados simulados e estado local — sem back-end, login, banco de dados ou integrações externas.

## 2. Tecnologias utilizadas
| Tecnologia | Uso |
|---|---|
| React 19 | Construção da interface por componentes |
| TypeScript | Tipagem estática do domínio (tarefas, filtros, status) |
| TanStack Start / TanStack Router | Estrutura da aplicação e rotas por arquivo |
| Vite 7 | Servidor de desenvolvimento e build |
| Tailwind CSS v4 | Estilos com tokens semânticos em `src/styles.css` |

## 3. Bibliotecas utilizadas
| Biblioteca | Uso |
|---|---|
| lucide-react | Ícones |
| Radix UI (via componentes shadcn/ui) | Modais, menus, seleção, tooltips e menu lateral acessíveis por teclado |
| date-fns (+ locale pt-BR) | Cálculo e formatação de datas, grades de calendário |
| sonner | Notificações de sucesso |
| class-variance-authority, clsx, tailwind-merge | Variantes e composição de classes |
| Vitest | Testes automatizados das regras |

## 4. Estrutura de pastas
```text
src/
  routes/
    __root.tsx          Layout principal (menu lateral, cabeçalho, modais, notificações)
    index.tsx           Visão geral (dashboard)
    tarefas.tsx         Minhas tarefas (pesquisa, filtros, tabela/cards)
    calendario.tsx      Calendário (semanal, mensal, anual)
  components/
    layout/             AppSidebar, AppHeader, PageHeader
    tasks/              StatusBadge, StatusSelect, TaskActionsMenu, TaskCompactItem,
                        TaskFormDialog, TaskDetailsDialog, DeleteTaskDialog,
                        TaskDialogs, NewTaskButton, EmptyState, status-meta
    calendar/           WeekView, MonthView, YearView, DayTasksPanel, CalendarTaskChip
    ui/                 Componentes base (botões, campos, modais, menus...)
  lib/
    brand.ts            Nome do sistema e aviso de protótipo
    tasks/
      types.ts          Tipos e rótulos de status
      rules.ts          Regras: atraso, validação, filtros, indicadores, calendário
      format.ts         Formatação de datas em pt-BR
      mock.ts           Dados demonstrativos (relativos à data atual)
      store.tsx         Estado local (useReducer + Context) e estado dos modais
      rules.test.ts     Testes automatizados
  styles.css            Design system (cores, status, tipografia, foco, movimento reduzido)
```

## 5. Organização dos componentes
- **Estado**: `TasksProvider` mantém a lista de tarefas com `useReducer` (`tasksReducer` puro e testável) e controla qual modal está aberto (formulário, detalhes, exclusão). Qualquer página abre os modais via `useTasks()`.
- **Regras isoladas**: toda lógica de negócio de interface fica em `lib/tasks/rules.ts`, sem dependência de React.
- **Componentes de tarefa reutilizáveis**: `StatusBadge`/`OverdueBadge` (ícone + texto), `StatusSelect` (alteração rápida), `TaskActionsMenu` (ver, editar, alterar status, excluir), `TaskCompactItem` (listas do dashboard e do calendário).
- **Modais únicos**: `TaskFormDialog`, `TaskDetailsDialog` e `DeleteTaskDialog` são montados uma vez no layout.

## 6. Descrição das páginas
- **Visão geral (`/`)**: data atual, botão "Nova tarefa", cinco indicadores calculados (total, em aberto, em andamento, concluídas, atrasadas) e quatro listas — Precisam de atenção (pendentes que terminam hoje ou nos próximos 3 dias), Prazo vencido, Próximas atividades e Tarefas recentes.
- **Minhas tarefas (`/tarefas`)**: pesquisa por título/descrição, filtro por status, filtro por período (de/até), "Limpar filtros", contador de resultados, tabela no desktop e cards em telas menores, com título, descrição resumida, início, término, status editável, data de criação e ações.
- **Calendário (`/calendario`)**: alternância Semanal/Mensal/Anual, navegação anterior/próximo, botão "Hoje", legenda de status.
  - Semanal: sete dias, tarefas por dia, dia atual destacado, clique abre detalhes.
  - Mensal: grade tradicional, etiquetas (desktop) ou pontos (celular), dia atual destacado, seleção do dia abre painel com as atividades.
  - Anual: 12 meses com quantidade de tarefas, concluídas e atrasadas; meses com atividades destacados; clique abre o mês.

## 7. Regras de interface implementadas
1. Nova tarefa sempre é criada com status **Em aberto**; a data de criação é gerada automaticamente.
2. Na edição, os dados atuais são carregados e todos os campos (inclusive status) podem ser alterados.
3. Título, data de início e data de término são obrigatórios; a data de término não pode ser anterior à de início. Mensagens aparecem abaixo de cada campo, com resumo no topo e foco no primeiro campo inválido.
4. **Atrasada** = término antes de hoje e status diferente de Concluído. É um destaque visual (etiqueta "Atrasada", borda e data em vermelho), não um quarto status.
5. Tarefas com mais de um dia aparecem em todos os dias do intervalo no calendário e contam em todos os meses que atravessam.
6. Filtro por período mostra tarefas cujo intervalo cruza o período escolhido. Pesquisa ignora maiúsculas e acentos. Filtros podem ser combinados.
7. Exclusão sempre pede confirmação ("Confirmar exclusão" / "Cancelar").
8. Cadastro, edição, exclusão e alteração de status exibem notificação de sucesso; indicadores e listas se atualizam imediatamente.
9. Estados vazios: mensagem amigável com botão para cadastrar a primeira tarefa; "Nenhuma tarefa encontrada" quando os filtros não retornam nada.

## 8. Requisitos funcionais contemplados
| Requisito | Onde |
|---|---|
| Cadastrar tarefa | Botões "Nova tarefa" (menu e páginas) → modal |
| Consultar/listar | Minhas tarefas, Visão geral, Calendário, modal de detalhes |
| Editar | Ações da listagem, menu "…" e detalhes |
| Excluir com confirmação | Ações da listagem, menu "…" e detalhes |
| Alterar status | Seletor na listagem e nos detalhes; submenu "Alterar status" |
| Pesquisar e filtrar | Minhas tarefas |
| Calendário semanal, mensal, anual | Calendário |
| Identificar atrasadas | Todas as telas |
| Indicadores dinâmicos | Visão geral |

## 9. Requisitos não funcionais contemplados
- **Responsividade**: menu lateral recolhível (ícones no desktop, painel deslizante no celular); indicadores em 2/3/5 colunas; tabela vira cards abaixo de 1024 px; calendário semanal empilhado no celular e mensal com pontos; botões com no mínimo 36–40 px; sem rolagem horizontal (verificado em 390 px).
- **Acessibilidade**: HTML semântico (`header`, `main`, `nav`, `section`, `table`, `dl`), link "Pular para o conteúdo", foco visível em todos os elementos interativos, rótulos associados a todos os campos, `aria-invalid`/`aria-describedby` nos erros, status sempre com ícone + texto (não só cor), botões de ícone com nome acessível, modais com foco preso e fechamento por Esc, contadores com `aria-live`, respeito a `prefers-reduced-motion`.
- **Manutenibilidade**: regras isoladas e testadas, componentes reutilizáveis, cores apenas via tokens do design system.
- **Desempenho**: sem carregamentos artificiais; operações instantâneas em memória.

## 10. Plano de testes do front-end
- **Automatizados (Vitest)** — `src/lib/tasks/rules.test.ts`: regra de atraso, validação do formulário, status inicial na criação, pesquisa, filtros e combinação, distribuição no calendário, indicadores após mudança de status e exclusão, cobertura dos dados demonstrativos.
- **Funcionais no navegador (Playwright)** — fluxo completo em desktop (1280 px) e celular (390 px).
- **Manuais recomendados** — navegação apenas por teclado (Tab, Enter, Esc, setas nos menus) e leitor de tela.

## 11. Casos de teste e resultados observados
| # | Caso | Resultado esperado | Resultado observado |
|---|---|---|---|
| 1 | Abrir a Visão geral | Indicadores calculados a partir dos dados demonstrativos | 18 tarefas, 2 atrasadas — OK |
| 2 | Salvar formulário sem título e sem término | Mensagens junto aos campos, não salva | "Informe um título…" e "Informe a data de término." — OK |
| 3 | Término anterior ao início | Mensagem de erro | Teste automatizado — OK |
| 4 | Cadastrar tarefa válida | Status "Em aberto", notificação, total +1 | Total 18 → 19, notificação "Tarefa cadastrada" — OK |
| 5 | Pesquisar "automático" | Apenas a tarefa criada | "1 tarefa encontrada" — OK |
| 6 | Pesquisa sem resultado | Estado "Nenhuma tarefa encontrada" | OK |
| 7 | Limpar filtros | Lista completa | OK |
| 8 | Excluir tarefa | Confirmação, remoção e notificação | Lista volta a 18, "Tarefa excluída" — OK |
| 9 | Alterar status | Indicadores atualizados | Teste automatizado — OK |
| 10 | Calendário mensal | Dia atual destacado, painel do dia | OK |
| 11 | Semanal e anual | Sete dias / doze meses | OK |
| 12 | Clicar em mês no anual | Abre visualização mensal do mês | "Dezembro de 2026" — OK |
| 13 | Celular (390 px) | Sem rolagem horizontal, cards e menu recolhível | Largura 390 px nas três páginas — OK |
| 14 | Tarefa de vários dias | Aparece em todos os dias do intervalo | Teste automatizado — OK |

## 12. Instruções para execução local
```bash
bun install        # ou npm install
bun run dev        # inicia em http://localhost:8080 (porta pode variar)
bun run test       # executa os testes automatizados
bun run build      # gera a versão de produção
```

## 13. Limitações do protótipo
- Os dados ficam apenas na memória: ao recarregar a página, voltam os dados demonstrativos.
- Os dados demonstrativos são gerados em relação à data atual do dispositivo.
- Não há usuários, login, sincronização entre dispositivos ou lembretes.
- O formato do seletor de data segue o idioma do navegador/sistema.
- A semana começa no domingo.

## 14. Sugestões de evolução para o back-end
- Persistir tarefas em um serviço com API (criar, listar, editar, excluir, alterar status), mantendo `rules.ts` como validação também no servidor.
- Substituir `TasksProvider` por chamadas à API com cache (ex.: TanStack Query), preservando a mesma interface `useTasks()`.
- Autenticação para isolar as tarefas de cada pessoa.
- Paginação e filtros feitos no servidor quando a quantidade de tarefas crescer.
- Lembretes por e-mail ou notificação antes do prazo.
