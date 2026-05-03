---
Aluno: Rafael Giordano Matesco
Período: "3"
Curso: ADS
---
> [!note] Requisitos do projeto (retirados do documento oficial) 
> # Requisitos gerais
> - Tranformar o sistema de CLI para um GUI sendo SPA
> - Aplicar o modelo SPA no desenvolvimento do front-end
> - Desenvolver um relatório para planejamento das etapas de desenvolvimento
> - padrao de arquitetura: MVVM
> 	- Model: Onde é aplicada a regra de negócio, independente da interface desenvolvida. Ela deve servir para qualquer plataforma, framework, ou ferramenta de desenvolvimento escolhida
> 	- View: Não possui a regra de negócio. Ela é focada apenas na apresentação dos dados, independente de quais eles são.
> 	- ViewModel: É a ponte entre Model e View. Pega, modela e processa os dados ("mastiga" é um bom termo para descrever isso) para serem mostrados no View. No caso do SPA ele serve para atualizar os dados em tempo real na página, tornando-a dinamica
> 	- Ciclo de Comunicação MVVM
> 		1- O usuário interage com a **View** (clicando, digitando, etc.);
> 		2- A **View** envia comandos ao **ViewModel**;
> 		3- O **ViewModel** processa a ação e atualiza o **Model**, se necessário;
> 		4- O **Model** retorna novos dados;
> 		5- O **ViewModel** notifica a **View** sobre a mudança;
> 		6- A **View** é atualizada automaticamente. 
> 
> # Requisitos de entrega final
> - Wireframe comum: "Esboçar" o GUI do sistema
> 	- Desenho inicial das telas
> 	- Textos genéricos
> 	-  ![[Pasted image 20260501213639.png]]
> - Wireframe de fluxo de usuário
> 	- Usa os esboços inicias das telas, feitos no Wireframe comum, e aplica o fluxo esperado de uso do sistema que será feito pelo usuário
> 	- ![[Pasted image 20260501213655.png]]
> - Relatório PDF
> 	- Wireframe de esboço das telas
> 	- Wireframe de fluxo de navegação e hierarquia de informações
> 	- Descrição de requisitos do sistema
> 	- Público-alvo
> 	- Objetivos do projeto
> - Desenvolver a aplicação SPA (usando REACT)


- **Objetivo**: Gerenciar a produção de aeronaves, incluindo cadastro de aeronaves, peças associadas, etapas de produção, funcionários envolvidos, testes e geração de relatórios finais.
- **Usuários**: Funcionários com níveis de permissão (Administrador, Engenheiro, etc.). O sistema começa com um cadastro inicial de administrador se não houver usuários.
- **Estrutura Atual (CLI)**: Menus aninhados com opções numéricas, entrada via teclado, validações de erro e loops para repetição de ações.
- **Transição para GUI**: O fluxo será adaptado para telas interativas (ex.: botões, formulários, listas), com navegação intuitiva. Ciclos repetitivos serão representados por loops de navegação (ex.: voltar ao menu, editar múltiplos itens).


# Fluxo de usuário
#### O fluxo ideal prioriza:
- **Dashboard Central**: Um hub único para visão geral, reduzindo navegação profunda.
- **Navegação Fluida**: Sidebar ou tabs para módulos, sem "menus dentro de menus".
- **Ações Contextuais**: Botões diretos em listas/tabelas (ex.: editar inline, ações em lote).
- **Ciclos Repetitivos**: Loops naturais, como editar múltiplos itens ou navegar entre projetos.
- **Permissões**: Telas adaptadas ao usuário (ex.: Engenheiros veem apenas produção; Admins tudo).
- **Feedback Visual**: Notificações, carregamentos, validações em tempo real.
- **Fim do Fluxo**: Logout ou fechamento, mas com sessões persistentes.

#### 1. **Inicialização e Login (Setup Inicial + Autenticação)**
- **Cenário**: Primeiro uso ou reset; sempre necessário para acesso.
- **Fluxo**:
    - Usuário abre a app → Se nenhum funcionário cadastrado, tela de "Configuração Inicial" (formulário simples para criar Admin: campos obrigatórios como Nome, Usuário, Senha; botão "Criar Conta").
    - Sucesso: Redireciona para Login.
    - Tela de Login: Campos "Usuário" e "Senha", botão "Entrar", link "Esqueci Senha" (opcional, se implementar recuperação).
    - Validação: Erros em tempo real (ex.: "Usuário inválido"); sucesso carrega dashboard.
- **Ciclo Repetitivo**: Tentativas de login falhadas (loop na tela de login até sucesso).
- **Telas para Wireframe**: 1-2 telas simples (formulário + login).
- **Fim**: Vai para Dashboard.
#### 2. **Dashboard Principal (Hub Central)**
- **Cenário**: Visão geral após login; personalizada por permissões (ex.: Admin vê métricas globais; Engenheiro vê projetos ativos).
- **Fluxo**:
    - Sidebar/Tabs: "Dashboard", "Aeronaves", "Peças", "Etapas", "Funcionários", "Testes", "Relatórios", "Perfil/Logout".
    - Conteúdo: Cards/widgets com resumos (ex.: "Aeronaves Ativas: 5", "Peças Pendentes: 10", gráfico de progresso por aeronave).
    - Ações Rápidas: Botões como "Nova Aeronave", "Gerar Relatório" diretamente no dashboard.
    - Navegação: Clicar em módulo → Vai para tela específica (passos 3-8).
    - Logout: Botão no topo → Volta ao Login.
- **Ciclo Repetitivo**: Usuário pode ficar aqui, atualizando widgets ou navegando para módulos e voltando (loop: Dashboard → Módulo → Dashboard).
- **Telas para Wireframe**: 1 tela com sidebar, cards e botões.
- **Integração**: Filtros globais (ex.: por data/status) aplicáveis a todos os módulos.
#### 3. **Gerenciar Aeronaves (Módulo de Projetos Principais)**
- **Cenário**: Centro para aeronaves; associa peças/etapas/testes aqui.
- **Fluxo**:
    - Tela de Listagem: Tabela com filtros (ex.: por status, tipo); colunas: Código, Modelo, Progresso (% baseado em etapas concluídas).
    - Ações: Botões "Novo", "Editar" (abre modal/form inline), "Excluir" (confirmação popup), "Ver Detalhes" (expande para subseções: Peças, Etapas, Testes).
    - Novo/Editar: Modal com campos (Código, Modelo, etc.); salva automaticamente.
    - Detalhes: Tabs dentro da tela (Peças: lista com "Adicionar Peça"; Etapas: timeline visual; Testes: status).
- **Ciclo Repetitivo**: Editar múltiplas aeronaves (loop na listagem: seleciona → edita → volta); adicionar peças/etapas em lote.
- **Telas para Wireframe**: 1 tela principal (listagem + modais); sub-tabs para detalhes.
- **Integração**: Peças/etapas criadas diretamente aqui, vinculadas à aeronave selecionada.
#### 3.1 **Gerenciar Peças (Submódulo Associado)**
- **Cenário**: Focado em peças, mas sempre no contexto de uma aeronave.
- **Fluxo**:
    - Tela: Lista de peças (filtrada por aeronave ou global); colunas: Nome, Status, Prazo, Fornecedor.
    - Ações: "Novo" (seleciona aeronave primeiro), "Editar Status" (dropdown rápido), "Remover".
    - Novo: Modal com campos; associa automaticamente à aeronave.
- **Ciclo Repetitivo**: Atualizar status de várias peças (loop: seleciona em lote → edita).
- **Telas para Wireframe**: 1 tela integrada ao módulo Aeronaves (ou acessível via sidebar).
- **Integração**: Vinculação obrigatória a aeronave; notificações para prazos próximos.
#### 3.2 **Gerenciar Etapas (Timeline de Produção)**
- **Cenário**: Visualizar progresso como um kanban/timeline.
- **Fluxo**:
    - Tela: Kanban com colunas (Pendente, Em Andamento, Concluída); cards por etapa (nome, data, funcionário associado).
    - Ações: "Nova Etapa" (associa a aeronave), arrastar cards para mudar status, "Editar" (modal), "Associar Funcionário" (dropdown).
- **Ciclo Repetitivo**: Mover etapas em lote (loop: arrasta → atualiza status).
- **Telas para Wireframe**: 1 tela com visual kanban.
- **Integração**: Vinculada a aeronaves; alertas para atrasos.
#### 3.3 **Gerenciar Testes (Submódulo de Qualidade)**
- **Cenário**: Testes associados a aeronaves.
- **Fluxo**:
    - Tela: Lista por aeronave; ações "Novo Teste", "Registrar Resultado" (dropdown: Aprovado/Reprovado).
- **Ciclo Repetitivo**: Registrar resultados para múltiplos testes.
- **Telas para Wireframe**: Integrada ao módulo Aeronaves.
#### 3.4 **Gerar Relatórios (Finalização)**
- **Cenário**: Relatórios finais para entrega.
- **Fluxo**:
    - Tela: Seleciona aeronave → Preenche Cliente/Data → "Gerar" (visualiza PDF/texto) → "Exportar" ou "Imprimir".
- **Ciclo Repetitivo**: Gerar para várias aeronaves (loop: seleciona → gera).
- **Telas para Wireframe**: 1 tela simples com preview.
#### 4. **Gerenciar Funcionários (Admin Only)**
- **Cenário**: CRUD simples para usuários.
- **Fluxo**:
    - Tela: Lista com filtros por permissão; ações "Novo", "Editar", "Desativar".
    - Novo/Editar: Modal com campos (incluindo nível de permissão).
- **Ciclo Repetitivo**: Gerenciar vários funcionários (loop na lista).
- **Telas para Wireframe**: 1 tela restrita.
- **Integração**: Permissões controlam acesso a módulos.


### Ciclos Gerais e Padrões
- **Navegação Global**: Sidebar permite saltar entre módulos sem voltar ao dashboard (reduz profundidade).
- **Loops de Edição**: Em listas, ações em lote (ex.: selecionar múltiplos itens → "Editar Status") evitam repetições manuais.
- **Feedback e Validações**: Popups/notificações para erros/sucessos; campos validados em tempo real.
- **Responsividade**: Telas adaptáveis (ex.: mobile: sidebar colapsa).
- **Fim**: Logout encerra sessão; app pode salvar estado para retomada.