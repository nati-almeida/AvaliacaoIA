Transforme-a em um prompt para gerar somente o front-end no Lovable.

# Papel
Atue como um Engenheiro de Software Sênior e Arquiteto de Front-end especializado no desenvolvimento de aplicações web interativas e UX/UI responsivo.

# Objetivo
Estruturar o planejamento técnico, a lista detalhada de requisitos funcionais/não funcionais e o plano de testes (QA) para o protótipo funcional de um cardápio digital interativo de uma lanchonete, antes de iniciarmos a escrita do código.

# Contexto
Uma lanchonete deseja modernizar seu atendimento. Atualmente, os clientes consultam o cardápio apenas falando com os atendentes. A empresa precisa de uma aplicação web ágil onde o cliente visualize o catálogo, filtre produtos, monte seu carrinho e simule a finalização do pedido de forma autônoma, tanto no celular quanto no computador. Este projeto faz parte de um desenvolvimento acelerado por IA, onde esta etapa corresponde ao momento de Planejamento.

# Escopo
A aplicação deve contemplar exclusivamente as seguintes funcionalidades:
1. Catálogo de produtos (RF01): Exibir no mínimo 6 produtos fictícios com nome, preço, descrição e categoria.
2. Categorias e filtros (RF02): Organizar os itens em pelo menos 2 categorias (ex: Lanches, Bebidas, Sobremesas) com filtro dinâmico.
3. Carrinho de compras (RF03): Permitir adicionar itens ao carrinho.
4. Controle de quantidades (RF04): Permitir incrementar (+), decrementar (-) e remover itens do carrinho.
5. Cálculo automático (RF05): Atualizar em tempo real os subtotais por item e o valor total do pedido.
6. Finalização simulada (RF06): Botão de confirmar pedido que exibe um modal ou tela de resumo com os itens comprados e valor final.
7. Responsividade (RF07): Layout adaptável para desktop e dispositivos móveis (mobile-first).
8. Validação (RF08): Bloquear a finalização de pedidos com o carrinho vazio, exibindo mensagens claras de alerta ao usuário.

# Restrições
- Utilizar apenas dados e produtos fictícios (sem integração com bancos de dados externos complexos, se não for necessário).
- NÃO implementar: login/autenticação de usuários, gateways de pagamento real, cálculo de frete/entrega, controle de estoque ou painel administrativo.
- A solução deve ser simples de executar localmente (ex: HTML/CSS/JS puro ou React/Vite) para facilitar a documentação no README.md.

# Saída Esperada
Entregue a resposta organizada estritamente nas duas seções abaixo:
1. **Matriz de Requisitos Detalhada**: Uma tabela mapeando cada requisito (RF01 a RF08) com critérios de aceite claros e sugestão de componentes de interface.
2. **Plano de Testes (Casos de Teste)**: Uma lista estruturada de cenários de teste (caminho feliz e casos de exceção/validação) contendo: ID do Teste, Requisito associado, Ação do usuário e Resultado esperado, prontos para serem executados e documentados na entrega final.
