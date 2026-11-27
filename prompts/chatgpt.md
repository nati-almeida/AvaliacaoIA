PROMPT — DESENVOLVIMENTO FRONT-END | CARDÁPIO DIGITAL INTERATIVO

1. Objetivo

Atue como um Engenheiro de Software Sênior e Especialista em Front-end, com experiência em React, UX/UI e desenvolvimento de aplicações web responsivas.

Desenvolva exclusivamente o front-end de um cardápio digital interativo para uma lanchonete, criando uma aplicação moderna, intuitiva, visualmente atraente e funcional.

O objetivo é permitir que os clientes consultem os produtos disponíveis, naveguem pelas categorias, adicionem produtos ao carrinho, controlem quantidades e simulem a finalização de um pedido de maneira autônoma.

A aplicação deve funcionar como um protótipo navegável e interativo, utilizando exclusivamente dados fictícios.

2. Perfil do usuário e problema

Usuário: Cliente de uma lanchonete que deseja consultar o cardápio e montar seu pedido sem depender do atendimento presencial.

Problema: Atualmente, os clientes precisam consultar os produtos e preços diretamente com os atendentes, tornando o processo menos ágil.

Solução: Disponibilizar um cardápio digital que permita visualizar produtos, consultar preços, selecionar itens e acompanhar o valor total do pedido em tempo real.

3. Estrutura da aplicação

Crie uma interface com as seguintes áreas:

3.1. Cabeçalho

Nome fictício da lanchonete.

Logotipo ou identidade visual simples.

Texto de apresentação: "Seu lanche favorito, a poucos cliques de distância".

Ícone de carrinho com indicador numérico da quantidade total de produtos adicionados.

Layout adaptável para dispositivos móveis.

3.2. Catálogo de produtos

Exibir no mínimo 6 produtos fictícios, distribuídos em pelo menos 3 categorias:

Lanches.

Bebidas.

Sobremesas.

Cada produto deve apresentar:

Imagem ilustrativa.

Nome.

Descrição breve.

Categoria.

Preço em reais (R$).

Botão "Adicionar ao carrinho".

Utilize imagens ilustrativas coerentes com os produtos e mantenha uma identidade visual consistente.

3.3. Categorias e filtros

Disponibilizar filtros dinâmicos para navegação entre as categorias.

Comportamentos:

Exibir todos os produtos inicialmente.

Permitir selecionar uma categoria específica.

Atualizar a listagem imediatamente após a seleção.

Destacar visualmente a categoria selecionada.

Permitir retornar à visualização de todos os produtos.

3.4. Carrinho de compras

Criar uma área de carrinho acessível pelo ícone do cabeçalho.

O carrinho deverá apresentar:

Nome do produto.

Preço unitário.

Quantidade selecionada.

Subtotal por produto.

Botão de incrementar quantidade (+).

Botão de decrementar quantidade (-).

Opção de remover produto.

Valor total do pedido.

Os valores devem ser recalculados automaticamente sempre que houver alteração nas quantidades.

No desktop, o carrinho pode ser apresentado em um painel lateral ou área dedicada.

No mobile, utilizar um drawer, modal ou painel adaptado à tela.

3.5. Finalização simulada

Disponibilizar o botão "Confirmar pedido".

Ao clicar:

Verificar se existem produtos no carrinho.

Se o carrinho estiver vazio, impedir a finalização e apresentar uma mensagem clara.

Se houver produtos, abrir um modal ou tela de confirmação.

Exibir o resumo dos produtos, quantidades, subtotais e valor total.

Apresentar a mensagem: "Pedido realizado com sucesso! Esta é uma simulação de compra."

Não realizar pagamentos, enviar pedidos para servidores ou efetuar qualquer transação real.

Após a confirmação, disponibilizar uma opção para retornar ao cardápio.

4. Requisitos funcionais

ID

Requisito

Critério de aceite

RF01

Catálogo

Exibir pelo menos 6 produtos com nome, preço, descrição, categoria e imagem.

RF02

Categorias

Permitir filtrar produtos dinamicamente por categoria.

RF03

Adicionar ao carrinho

Permitir adicionar produtos ao carrinho.

RF04

Quantidades

Permitir incrementar, decrementar e remover produtos.

RF05

Cálculos

Atualizar automaticamente subtotais e total do pedido.

RF06

Finalização

Apresentar resumo do pedido em modal ou tela de confirmação.

RF07

Responsividade

Garantir funcionamento visual adequado em desktop, tablet e celular.

RF08

Validação

Impedir finalização com carrinho vazio e apresentar mensagens de orientação.

5. Requisitos de interface e experiência (UX/UI)

Desenvolva uma interface com aparência profissional, utilizando boas práticas de design.

Diretrizes visuais:

Design moderno, limpo e agradável.

Identidade visual de uma lanchonete contemporânea.

Cores que remetam ao segmento gastronômico.

Tipografia legível e hierarquia visual bem definida.

Cards de produtos com imagens, informações e botões bem organizados.

Botões com estados visuais de hover, foco e clique.

Feedback visual ao adicionar produtos.

Destaque para preços e valor total do pedido.

Ícones intuitivos.

Espaçamentos consistentes.

Responsividade

Adotar abordagem mobile-first.

Mobile:

Produtos organizados em uma ou duas colunas, conforme a largura.

Filtros com rolagem horizontal quando necessário.

Carrinho acessível e fácil de utilizar.

Botões com dimensões adequadas para toque.

Desktop:

Melhor aproveitamento do espaço horizontal.

Catálogo organizado em grade.

Carrinho em painel lateral ou área dedicada.

Cabeçalho organizado e navegação intuitiva.

Acessibilidade

Utilizar contraste adequado entre texto e fundo.

Identificar botões e controles com nomes compreensíveis.

Permitir navegação por teclado.

Apresentar foco visual nos elementos interativos.

Utilizar textos alternativos nas imagens.

6. Requisitos técnicos e restrições

Utilizar React com Vite, conforme a estrutura suportada pelo Lovable.

Utilizar componentes reutilizáveis.

Organizar o código de maneira clara e modular.

Utilizar dados fictícios armazenados localmente no próprio front-end.

Gerenciar o carrinho por estado da aplicação (React State ou Context API).

Realizar todos os cálculos no front-end.

Utilizar localStorage apenas se necessário para preservar o carrinho durante a navegação ou atualização da página.

Não utilizar banco de dados.

Não desenvolver APIs ou backend.

Não implementar autenticação ou login.

Não implementar gateways de pagamento.

Não implementar cálculo de frete.

Não implementar controle de estoque.

Não desenvolver painel administrativo.

Não integrar serviços externos.

7. Dados fictícios para demonstração

Utilize produtos como:

Lanches

X-Burger — R$ 22,90.

X-Bacon — R$ 27,90.

X-Salada — R$ 24,90.

Bebidas

Refrigerante lata — R$ 6,00.

Suco natural — R$ 9,00.

Sobremesas

Brownie de chocolate — R$ 12,00.

Os dados podem ser complementados com outros produtos fictícios, mantendo as categorias e os valores coerentes.

8. Critérios de aceitação

A aplicação será considerada funcional quando:

O catálogo apresentar corretamente os produtos.

Os filtros de categorias funcionarem dinamicamente.

O usuário conseguir adicionar produtos ao carrinho.

O usuário conseguir alterar quantidades e remover itens.

Os subtotais e o total forem calculados corretamente.

O sistema impedir a confirmação de um carrinho vazio.

A confirmação apresentar o resumo correto do pedido.

A interface funcionar adequadamente em dispositivos móveis e desktop.

Não existirem funcionalidades que dependam de backend ou serviços externos.

Todas as interações previstas puderem ser demonstradas durante a apresentação do protótipo.

9. Orientação final para desenvolvimento

Antes de implementar, analise os requisitos e organize a estrutura dos componentes e estados da aplicação.

Desenvolva o protótipo completo, priorizando a funcionalidade e a experiência do usuário.

Não entregue apenas telas estáticas ou elementos visuais sem comportamento.

Todos os botões, filtros, controles de quantidade, carrinho e modal de confirmação devem funcionar.

Importante: O resultado esperado é exclusivamente um front-end funcional, com dados simulados, pronto para execução e demonstração local. Não desenvolver backend ou integrações externas.


