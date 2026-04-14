# Análise do Projeto de Inventário para Associações de Caridade

## 1. Interpretação do código existente

O projeto existente implementa uma aplicação web de gestão de inventário desenvolvida com Strapi, JavaScript/TypeScript e SQLite. O contexto atual aponta para a Cruz Vermelha e o foco principal está na gestão de produtos recebidos, respetiva localização, quantidade e antiguidade em stock.

### O que o sistema já faz

- Regista produtos com nome, família, quantidade, localização, estado, data de receção, validade, notas e imagens.
- Calcula automaticamente o envelhecimento do stock (`daysOld`) a partir da data de receção.
- Classifica produtos por cores (`green`, `yellow`, `orange`, `red`) consoante o tempo em armazém.
- Disponibiliza uma dashboard pública com KPIs, filtros, tabela paginada e gráficos.
- Disponibiliza uma dashboard simples no painel de administração com contagem por estado.

### O que o código sugere como intenção do sistema

O sistema foi feito para apoiar a gestão operacional de bens doados ou armazenados numa instituição social, ajudando a saber o que existe em stock, onde cada item está armazenado, que bens estão parados há demasiado tempo e como apoiar a tomada de decisão com indicadores visuais.

### Lacunas identificadas

- O tipo `request` existe mas está vazio, o que mostra que os pedidos ainda não foram modelados.
- Ainda não existe separação clara entre perfis como administrador, doador/fornecedor e carenciado.
- O sistema atual gere sobretudo produtos e dashboard, mas ainda não cobre o ciclo completo de doação, reserva, atribuição e entrega.
- O project charter original estava desalinhado com o código, porque descrevia um sistema de monitorização de docas.

## 2. Enunciado adaptado ao novo problema

### Tema proposto

Sistema de Gestão de Inventário e Distribuição de Bens para Associações de Caridade.

### Problema

As associações de caridade recebem bens de origens diferentes, como doações individuais, campanhas solidárias e fornecedores parceiros. Sem um sistema integrado, torna-se difícil controlar entradas e saídas, localizar produtos, evitar ruturas ou excesso de stock e garantir que os bens certos chegam aos beneficiários certos em tempo útil.

### Proposta de solução

Desenvolver um sistema de informação para associações de caridade que permita registar doações, gerir inventário, acompanhar a disponibilidade dos produtos, apoiar pedidos de apoio social e monitorizar a distribuição de bens a pessoas ou famílias carenciadas.

## 3. Utilizadores identificados

### Administrador

Responsável pela administração global da plataforma e pela supervisão do inventário.

Principais responsabilidades:

- gerir utilizadores e permissões;
- validar doações e registos;
- criar, editar e remover produtos;
- controlar localizações de armazenamento;
- aprovar pedidos de bens;
- acompanhar relatórios e indicadores.

### Fornecedor / Doador

Entidade ou pessoa que fornece bens à associação.

Principais responsabilidades:

- registar doações ou disponibilidades;
- indicar tipo, quantidade e estado dos bens;
- acompanhar o estado da entrega ou recolha;
- consultar histórico de contribuições.

### Carenciado

Pessoa beneficiária ou agregado acompanhado pela associação.

Principais responsabilidades:

- submeter pedidos de bens essenciais;
- consultar o estado do pedido;
- confirmar a receção do apoio;
- acompanhar o histórico de atribuições.

### Atores complementares recomendados

- Técnico social: valida necessidades e encaminha pedidos.
- Operador de armazém: receciona, separa, organiza e entrega bens.

## 4. Casos de uso principais

### Casos de uso do Administrador

1. Autenticar-se no sistema.
2. Gerir utilizadores e papéis.
3. Registar e atualizar produtos.
4. Validar entradas de doações.
5. Consultar stock por categoria, localização e antiguidade.
6. Aprovar, recusar ou priorizar pedidos.
7. Registar saídas e entregas de bens.
8. Consultar dashboards, alertas e relatórios.

### Casos de uso do Fornecedor / Doador

1. Registar-se ou autenticar-se.
2. Submeter uma nova doação.
3. Indicar tipo de produto, quantidade e data prevista de entrega.
4. Consultar o estado da doação.
5. Consultar o histórico de doações realizadas.

### Casos de uso do Carenciado

1. Registar-se ou autenticar-se.
2. Submeter pedido de bens.
3. Consultar o estado do pedido.
4. Receber notificação de aprovação ou indisponibilidade.
5. Confirmar levantamento ou entrega.
6. Consultar o histórico de apoios recebidos.

## 5. Requisitos funcionais sugeridos

- RF01: O sistema deve permitir o registo e a autenticação de utilizadores por perfil.
- RF02: O sistema deve permitir gerir produtos por categoria, quantidade, localização e estado.
- RF03: O sistema deve calcular indicadores de envelhecimento do stock.
- RF04: O sistema deve permitir registar doações por parte de doadores ou fornecedores.
- RF05: O sistema deve permitir submeter pedidos de bens por beneficiários ou técnicos.
- RF06: O sistema deve permitir validar, aprovar ou rejeitar pedidos.
- RF07: O sistema deve atualizar automaticamente o stock após entradas e saídas.
- RF08: O sistema deve emitir alertas de baixo stock, excesso de tempo em armazém e produtos fora de validade.
- RF09: O sistema deve disponibilizar dashboards e relatórios operacionais.
- RF10: O sistema deve manter histórico de movimentos, atribuições e doações.

## 6. Requisitos não funcionais sugeridos

- RNF01: A aplicação deve ser simples e acessível para utilizadores com baixa literacia digital.
- RNF02: O sistema deve garantir controlo de acessos por perfil.
- RNF03: O sistema deve assegurar integridade e rastreabilidade dos dados.
- RNF04: O sistema deve permitir crescimento futuro para múltiplas associações ou polos.
- RNF05: O sistema deve apresentar tempos de resposta adequados para consulta e registo.

## 7. Alinhamento com o código atual

O código existente já suporta parte importante do novo tema: a entidade `product` para bens/inventário, a dashboard de monitorização de stock, os filtros e estatísticas úteis para apoio à decisão e uma estrutura Strapi pronta para evoluir com novas entidades.

Entidades recomendadas para a fase seguinte:

- `donation`
- `beneficiary`
- `request`
- `inventory-movement`
- perfis e permissões por tipo de utilizador
- `pickup-delivery`

## 8. Planeamento

O ficheiro de planeamento foi colocado em `docs` com os marcos renomeados para o novo contexto, mantendo a estrutura temporal original do Gantt.
