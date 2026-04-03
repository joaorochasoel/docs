
## App Aprovei

> Objetivo: Realizar aprovações de diferentes itens corporativos (compras, vendas, despesas e operações), de forma prática e sincronizada em tempo real com o ERP. Permite que as aprovações passem por vários níveis de aprovadores para garantir a decisão.

---

### Abas disponíveis

1. **Login**
    
    - Tela inicial de acesso ao aplicativo.
        
    - O usuário deve inserir sua **Licença**, **Login** e **Senha** para entrar no sistema.
        
    - Após a autenticação, o app direciona o usuário para a tela principal.
        

---

2. **Home**
    
    - Tela principal do app, apresentando uma visão geral das aprovações.
        
    - Exibe um gráfico que contém informações sobre as aprovações dos módulos.
        
        - É possível visualizar o Valor e a Quantidade das aprovações mensais.
	    
	- Um pouco mais abaixo do gráfico, é possível visualizar a performance por módulo, podendo visualizar o total de valor e quantidade das aprovações. 
		
	- Logo em seguida é possível visualizar a contribuição individual de cada empresa e filial.
		
		- Para visualizar as filiais o usuário precisa clicar no botão "Detalhar", assim aparecerá o valor ou quantidade que cada filial rendeu.
		
	- Ao lado do botão "Visão Geral" o usuário visualiza o botão "**Módulos**". 
		
	    - O usuário consegue visualizar todos os módulos disponíveis no seu perfil e entrar em cada um deles.
		    
	    - Também é possível sincronizar todos os módulos ao mesmo tempo, fazendo com que eles sejam atualizados.
        

---

3. **Perfil**
    
    - Exibe as informações do usuário logado.
        
    - Ações disponíveis:
        
        - **Permissões:** atualiza (não faz sincronização com o ERP) os módulos e permissões ativas no app.
            
        - **Exibir barra de sincronização**: quando ativado mostra o feedback da sincronização sempre que um módulo é atualizado.
			
		- **Aprovação em Massa**: quando ativado libera a opção de fazer aprovações em massas, podendo assim, selecionar vários itens de uma vez e aprovar/reprovar tudo junto.
			
			- Para realizar a aprovação em massa, o usuário terá que clicar no botão "Unitário" que fica localizado em cima da barra de navegação.
				
			- Após clicar o botão mudará para "Em massa" identificado que a aprovação poderá ser feita com mais de um item. O layout irá mudar e será possível selecionar item por item para aprovar. Também é possível adicionar filtros e cancelar a operação.
			
		- **Favoritos:** permite escolher até **3 módulos** para exibição na barra de navegação inferior.
            
        - **Logout:** encerra a sessão do usuário.
            

---

### Módulos Disponíveis

Todos os módulos abaixo possuem o mesmo **funcionamento padrão**, no entanto, o acesso pode variar conforme o perfil do usuário. Sendo assim, é possível que na sua conta estejam disponíveis apenas alguns dos módulos mencionados:

- O usuário pode **aprovar** ou **reprovar** um item.
    
- É possível **visualizar os detalhes** clicando sobre o item.
	
	- O aplicativo permite realizar aprovações dentro da tela de detalhes.
    
- Existem **filtros** variados para refinar a busca, como: _Prioridade, Fornecedor, Cliente, Data Início, Data Fim_, entre outros.
	
- É possível realizar aprovação em massa, caso a opção tenha sido habilitada previamente.
    
- Cada módulo exibe sempre o nome da empresa**, **filial** e **código do módulo específico**. Exemplo: Empresa Soeltech, Filial Soeltech X e Código do Módulo: OC # 9248.
    
- Em alguns itens, pode acontecer de certos campos de informação não serem exibidos. Exemplo: se o campo observação estiver vazio/sem nenhuma informação, ele não irá aparecer por padrão.
	
- Os campos exibidos variam conforme os módulos.
	
- É possível personalizar os campos que aparecem em cada módulo e dentro dos detalhes de cada um.

---

#### 🔹 Módulo: O.C (Ordens de Compra)

> Responsável por aprovar solicitações de compra de materiais e serviços.

**Exemplos de campos exibidos na listagem:**

- Valor aproximado
    
- Data de emissão
    
- Comprador
    
- Tipo de Gastos
	
- Condição de Pagamento
	
- Observação

**Ao clicar em um item:**

- Exibe **Comprador**, **Fornecedor** e **Solicitante** (Se existir).
    
- Mostra os **itens**, **rateios** e todas as **aprovações realizadas**, incluindo os usuários que já aprovaram, reprovaram ou ainda estão em análise.
    
	- **Itens:** Exibe informações como nome do produto, quantidade e preço unitário, também é possível visualizar os rateios referente a cada produto.
		
	- **Rateios:** Apresenta informações como centro de custo, conta financeira e conta contábil.
		
	- **Aprovações:** Mostra todos os aprovadores que são responsáveis por aquele item, e mostra também o status de cada aprovação (Em análise, Aprovado ou Reprovado)

---

#### 🔹 Módulo: S.C (Solicitações de Compra)

> Utilizado para aprovar solicitações de compra antes da geração de uma ordem de compra.

**Exemplos de campos exibidos na listagem:**

- Solicitante
    
- Descrição
    
- Valor líquido
    
- Data da solicitação
    
- Observação
    

**Ao clicar em um item:**

- Exibe **Solicitante** e **Comprador** (Se existir).
    
- Mostra os **itens**, **rateios** e **aprovações já realizadas**, indicando o status de cada usuário responsável pela análise.
    

---

#### 🔹 Módulo: P.V (Pedidos de Venda)

> Responsável pela aprovação de pedidos de venda realizados pelos representantes comerciais.

**Exemplos de campos exibidos na listagem:**

- Cliente
    
- Data da solicitação
    
- Valor líquido do pedido
    
- Desconto
    
- Observação
    

**Ao clicar em um item:**

- Exibe **Cliente** e **Representante**.
    
- Mostra os **itens do pedido** e todas as **aprovações**.
    
	- **Itens:** Exibe informações como nome do produto, quantidade e preço unitário, também é possível visualizar os detalhes referentes a cada produto.
		
	- **Aprovações:** Mostra todos os aprovadores que são responsáveis por aquele item, e mostra também o status de cada aprovação (Em análise, Aprovado ou Reprovado)

---

#### 🔹 Módulo: P.D (Planilha de Despesas)

> Destinado à análise e aprovação de despesas corporativas.

**Exemplos de campos exibidos na listagem:**

- Fornecedor
    
- Descrição
    
- Valor líquido
    
- Data da geração
    
- Observação (quando houver)
    

**Ao clicar em um item:**

- Exibe o **Fornecedor** e lista todas as **aprovações realizadas**, mostrando quem já aprovou, reprovou ou ainda está em análise.
    

---

#### 🔹 Módulo: S.O (Sell Outs)

> Utilizado para aprovação de solicitações de _sell out_ (descontos, campanhas ou incentivos comerciais).

**Exemplos de campos exibidos na listagem:**

- Cliente
    
- Descrição
    
- Valor da sellout
    
- Data de geração
    
- Observação
    

**Ao clicar em um item:**

- Exibe o **Cliente** e o **Usuário da geração**.
    
- Mostra todas as **aprovações** em andamento e itens da sellout. 
    
	- **Aprovações:** Mostra todos os aprovadores que são responsáveis por aquele item, e mostra também o status de cada aprovação (Em análise, Aprovado ou Reprovado)
		
	- **Itens:** Exibe informações como nome do produto, quantidade e preço unitário.

---

#### 🔹 Módulo: C.M (Cargas de Milho)

> Responsável pelo controle e aprovação de cargas de milho registradas no sistema.

**Exemplos de campos exibidos na listagem:**

- Fornecedor
    
- Descrição
    
- Valor líquido
    
- Peso fornecido (Pes. For)
    
- Peso interno (Pes. Int)
    
- Data da geração
    
- Observação
    

**Ao clicar em um item:**

- Exibe **Fornecedor** e **Usuário da geração**.
    
- Mostra os **itens** e todas as **aprovações realizadas**, com o status atualizado de cada aprovador.
    

---

#### 🔹 Módulo: R.H (Recursos Humanos)

> Utilizado para fazer o controle de aprovações e reprovações de trâmites de RH

**Exemplos de campos exibidos na listagem:**

- Colaborador
	
- Valor Líquido
	
- Data da Geração
	
- Detalhe
	
- Observação
	

**Ao clicar em um item:**

- Exibe **Colaborador**
	
- Mostra o status da aprovação de referente a cada aprovador

---

### Sincronização com o ERP

- Todas as ações (aprovar, reprovar, atualizar ou visualizar) são **sincronizadas em tempo real** com o ERP.
    ![[barraDeSync.png]]
- Qualquer mudança feita no ERP é sincronizada no sistema principal (o tempo varia, de acordo com a quantidade de dados), garantindo **integração total e dados atualizados**.
    
- A sincronização permite que o usuário visualize as informações rapidamente, sem precisar esperar o carregamento completo do sistema.
	
- Quando o usuário acessa um módulo, o app exibe as últimas informações salvas enquanto realiza uma sincronização para buscar os dados atualizados.
	
- A barra de sincronização aparece apenas se o usuário estiver na tela do módulo que está sendo atualizado. Caso contrário, a atualização ocorre de forma silenciosa (em segundo plano).
	
- Quando o app está fechado, o usuário recebe uma notificação informando que a sincronização foi concluída.
	
- Vale lembrar que a sincronização acontece apenas nas **listagens de itens**.

![[diagramaApiApp.png]]

![[diagramaErpApiApp.png]]

![[diagramaAppApiSync.png]]

---
