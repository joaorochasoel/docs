# Aprovei Web
# Visão Geral

O sistema tem como objetivo realizar aprovações de diferentes itens corporativos, como compras, vendas, despesas e operações, de forma prática e integrada ao ERP.

Todas as ações são sincronizadas em tempo real, garantindo que as informações estejam sempre atualizadas. O processo de aprovação pode passar por diferentes níveis de aprovadores, assegurando maior controle e confiabilidade nas decisões.

O sistema também é personalizável, permitindo configurar quais módulos estarão disponíveis para cada cliente, bem como os campos exibidos em cada um deles, de acordo com a necessidade do negócio.

---

# Login

A tela de login [[css]] é a porta de entrada do sistema. No primeiro acesso, o usuário deve informar a licença utilizada para liberar o acesso. Após a validação da licença, a tela é atualizada e passa a solicitar os dados de autenticação, sendo necessário preencher o **Usuário** e a **Senha** da conta. Em seguida, basta clicar em **Entrar** para ser redirecionado para a tela inicial, também chamada de **Home**.

![[licenca.png]]

![[login.png]]

---

## Home

A tela **Home** é a página principal do sistema, onde o usuário tem uma visão geral das informações e acesso aos módulos disponíveis em seu perfil.

![[modulosDisponiveisHome.png]]

Nessa tela, é possível navegar entre os módulos e visualizar um gráfico que apresenta o total de aprovações realizadas no sistema. O usuário pode alternar a visualização do gráfico entre **quantidade** e **valor**, permitindo analisar tanto o número de aprovações quanto o valor total correspondente por mês. Logo abaixo, também é exibida a relação entre quantidade e valor para cada período.

![[grafico.png]]

Na sequência, são apresentadas métricas de desempenho, como a **Performance por módulo**, que demonstra o total de aprovações em valor e quantidade para cada módulo disponível (quando aplicável).

![[performancePorModulo.png]]

Mais abaixo, são exibidas métricas por **empresa** e **filial**, mostrando o total em valor e quantidade que cada uma contribuiu nos últimos 6 meses. Essas informações podem ser visualizadas em formato numérico ou por meio de barras proporcionais (porcentagem). Também é possível clicar em **Detalhar** para expandir uma empresa e visualizar o desempenho individual de suas filiais.

![[empresasEFiliais.png]]

---

## Menu

O sistema possui um menu de navegação localizado no lado esquerdo da tela, que permite acessar todas as funcionalidades disponíveis conforme o perfil do usuário.

![[assets/Aprovei/Web/menu.png]]

![[menu2.png]]

O menu é composto pelos seguintes itens:

1. **Botão de minimizar menu**  
    Permite recolher o menu, exibindo apenas os ícones, proporcionando maior espaço para visualização do conteúdo principal.
2. **Explorar**
    - **Início/Home**: redireciona o usuário para a tela inicial do sistema.
3. **Módulos**  
    Apresenta todos os módulos disponíveis para o usuário, de acordo com suas permissões de acesso.  
    Exemplos de módulos:
    - Ordens de Compra (O.C)
    - Recursos Humanos (R.H)
    - Planilhas de Despesas (P.D)
    - Sell Outs (S.O)
    - Solicitações de Compra (S.C)
    - Pedidos de Venda (P.V)
4. **Informações do Usuário**  
    Exibe os dados do usuário logado, incluindo:
    - Nome
    - E-mail
    - Quantidade de módulos disponíveis
5. **Alterar Licença**  
    Direciona o usuário para a tela de alteração de licença. Após a alteração, será necessário realizar o login novamente.
6. **Sair**  
    Encerra a sessão do usuário no sistema.

---

### Módulos Disponíveis

Todos os módulos possuem o mesmo **funcionamento padrão**, no entanto, o acesso pode variar conforme o perfil do usuário. Sendo assim, é possível que na sua conta estejam disponíveis apenas alguns dos módulos mencionados:

Exemplo de visualização de item em um módulo:

![[cardOC.png]]

- O usuário pode **aprovar** ou **reprovar** um item.
    
- É possível **visualizar os detalhes** clicando sobre o item.
	
	- O sistema permite realizar aprovações pela da exibição dos detalhes.
	
- É possível **Atualizar lista** para sincronizar os itens que foram cadastrados e os que saíram.
	
	![[atualizarLista.png]]
	
- O sistema permite alternar a visualização dos itens entre **Cards** e **Tabela**.
	
	![[cardsTabela.png]]
	
	- Exemplo de visualização em tabela:
		
		![[Pasted image 20260401105855.png]]
	
- O sistema possui o botão **Abrir filtros** que exibem **filtros** variados para refinar a busca, como: _Prioridade, Fornecedor, Cliente, Data Início, Data Fim_, entre outros.
	
	![[abrirFiltros.png]]
	
	![[filtros.png]]
	
- É possível realizar aprovação em massa, caso a opção tenha sido habilitada previamente.
	
	- Para habilitar essa função, o sistema possui o botão **Modo lote**, que ao ser clicado libera a opção de ir selecionando vários itens de uma vez e aprovar/reprovar todos.
		
		![[modoLote.png]]
		
		![[acaoEmLote.png]]
		
	- Para desabilitar basta clicar no botão **Sair do lote** que fica localizado no mesmo local do botão anterior.
		
		![[sairDoLote.png]]
    
- Cada módulo exibe sempre o nome da empresa**, **filial** e **código do módulo específico**. Exemplo: Empresa Soeltech, Filial Soeltech X e Código do Módulo: OC # 9248.
    
- Em alguns itens, pode acontecer de certos campos de informação não serem exibidos. Exemplo: se o campo observação estiver vazio/sem nenhuma informação, ele não irá aparecer por padrão.
	
- Os campos exibidos variam conforme os módulos.
	
- É possível personalizar os campos que aparecem em cada módulo e dentro dos detalhes de cada um.

---

### Módulo: O.C (Ordens de Compra)

> Responsável por aprovar solicitações de compra de materiais e serviços.

**Exemplos de campos exibidos na listagem:**

- Valor aproximado
    
- Data de emissão
    
- Comprador
    
- Tipo de Gastos
	
- Condição de Pagamento
	
- Observação

**Ao clicar em Detalhes:**

- Exibe **Comprador**, **Fornecedor** e **Solicitante** (Se existir).
    
- Mostra os **itens**, **rateios** e todas as **aprovações realizadas**, incluindo os usuários que já aprovaram, reprovaram ou ainda estão em análise.
    
	- **Itens:** Exibe informações como nome do produto, quantidade e preço unitário, também é possível visualizar os rateios referente a cada produto.
		
	- **Rateios:** Apresenta informações como centro de custo, conta financeira e conta contábil.
		
	- **Aprovações:** Mostra todos os aprovadores que são responsáveis por aquele item, e mostra também o status de cada aprovação (Em análise, Aprovado ou Reprovado)

---

### Módulo: S.C (Solicitações de Compra)

> Utilizado para aprovar solicitações de compra antes da geração de uma ordem de compra.

**Exemplos de campos exibidos na listagem:**

- Solicitante
    
- Descrição
    
- Valor líquido
    
- Data da solicitação
    
- Observação
    

**Ao clicar em Detalhes:**

- Exibe **Solicitante** e **Comprador** (Se existir).
    
- Mostra os **itens**, **rateios** e **aprovações já realizadas**, indicando o status de cada usuário responsável pela análise.
    

---

### Módulo: P.V (Pedidos de Venda)

> Responsável pela aprovação de pedidos de venda realizados pelos representantes comerciais.

**Exemplos de campos exibidos na listagem:**

- Cliente
    
- Data da solicitação
    
- Valor líquido do pedido
    
- Desconto
    
- Observação
    

**Ao clicar em Detalhes:**

- Exibe **Cliente** e **Representante**.
    
- Mostra os **itens do pedido** e todas as **aprovações**.
    
	- **Itens:** Exibe informações como nome do produto, quantidade e preço unitário, também é possível visualizar os detalhes referentes a cada produto.
		
	- **Aprovações:** Mostra todos os aprovadores que são responsáveis por aquele item, e mostra também o status de cada aprovação (Em análise, Aprovado ou Reprovado)

---

### Módulo: P.D (Planilha de Despesas)

> Destinado à análise e aprovação de despesas corporativas.

**Exemplos de campos exibidos na listagem:**

- Fornecedor
    
- Descrição
    
- Valor líquido
    
- Data da geração
    
- Observação (quando houver)
    

**Ao clicar em Detalhes:**

- Exibe o **Fornecedor** e lista todas as **aprovações realizadas**, mostrando quem já aprovou, reprovou ou ainda está em análise.
    

---

### Módulo: S.O (Sell Outs)

> Utilizado para aprovação de solicitações de _sell out_ (descontos, campanhas ou incentivos comerciais).

**Exemplos de campos exibidos na listagem:**

- Cliente
    
- Descrição
    
- Valor da sellout
    
- Data de geração
    
- Observação
    

**Ao clicar em Detalhes:**

- Exibe o **Cliente** e o **Usuário da geração**.
    
- Mostra todas as **aprovações** em andamento e itens da sellout. 
    
	- **Aprovações:** Mostra todos os aprovadores que são responsáveis por aquele item, e mostra também o status de cada aprovação (Em análise, Aprovado ou Reprovado)
		
	- **Itens:** Exibe informações como nome do produto, quantidade e preço unitário.

---

### Módulo: C.M (Cargas de Milho)

> Responsável pelo controle e aprovação de cargas de milho registradas no sistema.

**Exemplos de campos exibidos na listagem:**

- Fornecedor
    
- Descrição
    
- Valor líquido
    
- Peso fornecido (Pes. For)
    
- Peso interno (Pes. Int)
    
- Data da geração
    
- Observação
    

**Ao clicar em Detalhes:**

- Exibe **Fornecedor** e **Usuário da geração**.
    
- Mostra os **itens** e todas as **aprovações realizadas**, com o status atualizado de cada aprovador.
    

---

### Módulo: R.H (Recursos Humanos)

> Utilizado para fazer o controle de aprovações e reprovações de trâmites de RH

**Exemplos de campos exibidos na listagem:**

- Colaborador
	
- Valor Líquido
	
- Data da Geração
	
- Detalhe
	
- Observação
	

**Ao clicar em Detalhes:**

- Exibe **Colaborador**
	
- Mostra o status da aprovação de referente a cada aprovador

---

### Sincronização com o ERP

- Todas as ações (aprovar, reprovar, atualizar ou visualizar) são **sincronizadas em tempo real** com o ERP.
    
- Qualquer mudança feita no ERP é sincronizada no sistema principal (o tempo varia, de acordo com a quantidade de dados), garantindo **integração total e dados atualizados**.
    
- A sincronização permite que o usuário visualize as informações rapidamente, sem precisar esperar o carregamento completo do sistema.
	
- Quando o usuário acessa um módulo, o sistema exibe as últimas informações salvas enquanto realiza uma sincronização para buscar os dados atualizados.
	
- Vale lembrar que a sincronização acontece apenas nas **listagens de itens**.

![[diagramaApiApp.png]]

![[diagramaErpApiApp.png]]

![[diagramaAppApiSync.png]]

---
