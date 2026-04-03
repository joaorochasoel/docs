# Categoria

Essa aba de **categorias** funciona como a estrutura básica de organização dos produtos.  
Uma forma simples de entender é pensar no processo de fabricação de portas.

Imagine que cada categoria é como **um espaço vazio dentro do galpão**, reservado para separar tipos diferentes de itens, mas que só ganha conteúdo quando você coloca algo ali dentro.


Por exemplo:

- Um espaço destinado apenas para **folhas de porta lisas**.
    
- Outro espaço destinado apenas para **folhas de porta frisadas**.
    
- Outro reservado para **fechaduras**.
    
- Outro para **dobradiças**.
    

Esses espaços (as categorias) já existem para organizar os itens, mas **ficam vazios até receberem produtos**.

Outra forma de visualizar é como **prateleiras numeradas** em um estoque: cada prateleira tem uma finalidade clara — “aqui vão fechaduras”, “aqui vão batentes”, “aqui vão folhas prontas” — mas só cumprem essa função quando você coloca os itens lá.

Além disso, dentro da categoria é possível criar um **kit**, que funciona como uma pasta que contém outras subpastas.  
Por exemplo:

- Um kit de porta pode conter:
    
    - Fechadura
        
    - Dobradiças
        
    - Guarnições
        
    - Batentes
        

Ou seja, o kit agrupa **todos os complementos de uma porta**, permitindo estruturar a organização em níveis

Assim, a aba de categorias serve exatamente para isso: **separar, organizar e classificar os produtos**, garantindo que cada item do sistema tenha seu lugar lógico, do mesmo jeito que cada componente da porta tem sua posição definida dentro da fábrica ou do estoque.

Nesta aba o usuário consegue cadastrar categorias de produtos e realizar diversas ações como: cadastrar, editar, excluir, visualizar, configurar, aplicar filtros, escolher a quantidade de itens por página e navegar entre todas as categorias cadastradas.  

Principais funcionalidades:

- **Cadastrar** 

	![[botaoCadastrar.png]]

  - Ao clicar em *Cadastrar*, o usuário é redirecionado para a tela “Inserindo Categorias”, que funciona como uma estrutura de pastas (nós).
  - Para visualizar o conteúdo dentro de cada “pasta”, basta clicar com o botão esquerdo na categoria desejada.
  
  ![[inserindoCategoriasView.png]]
  
  - É possível criar um **kit** como categoria, contendo outras categorias dentro dele.
  - Ao clicar com o botão direito em uma categoria, o sistema permite:
    - **Criar**: solicita o nome e cria uma nova categoria.
      - Toda categoria criada recebe um número de ordem próprio, semelhante a um ID.
    - **Renomear**: altera o nome da categoria.
    - **Deletar**: exclui a categoria.
    
     ![[inserindoCategorias.png]]
     
  - Após o cadastro, a categoria aparece automaticamente na tabela.

- **Ações habilitadas somente após selecionar uma categoria**

	![[botaoCadastrarEditarExcluirVisualizarConfigurarDisabled.png]]

	![[botaoCadastrarEditarExcluirVisualizarConfigurarEnabled.png]]

  - **Editar**: permite alterar as informações da categoria selecionada.
  - **Excluir**: remove a categoria.
  - **Visualizar**: mostra os dados cadastrados.
  - **Configurar**
    - Ao configurar uma categoria recém-criada (que vem sem configuração), o sistema abre uma tela com todos os campos obrigatórios.
    - É necessário preencher:
      - Descrição Orçamento  
      - Descrição Pedido  
      - Situação (Ativa/Inativa)  
      - Agrupador  
      - Variação Grupo  
        - Ambos podem ser selecionados clicando na lupa.
        - Para mais detalhes sobre Agrupador, consulte: [[#Agrupadores|Agrupadores]].
        
        ![[telaConfigurarCategorias.png]]

---

# Agrupadores

A aba de **agrupadores** complementa diretamente a aba de categorias, porque é nela que ficam reunidos os **itens que serão organizados dentro dessas categorias**.

Usando uma analogia do setor de portas:

- Se a **categoria** é o espaço destinado a **fechaduras**,  
    então o **agrupador** é um **conjunto específico de fechaduras iguais** — por exemplo:  
    _Fechadura 55mm Inox_, _Fechadura 55mm Preto Fosco_, _Fechadura 40mm Roseta_, etc.
    

Ou seja: a categoria define **“o tipo de coisa”**, enquanto o agrupador define **“qual conjunto específico daquela coisa”**.

Outro exemplo aplicado:

- Categoria: **Folhas de Porta Frisadas**
    
- Agrupador: **Folha Frisada Modelo F10**  
    (que reúne todas as variações e especificações dessa folha)
    

Pensando novamente na analogia do estoque:

- A **categoria** é como a **prateleira reservada para dobradiças**.
    
- O **agrupador** é a **caixa cheia de dobradiças do mesmo modelo** que você coloca naquela prateleira.
    

Então, enquanto as categorias criam a estrutura de organização, os agrupadores reúnem **os itens específicos, já agrupados**, que serão alocados dentro dessa estrutura.

É como separar primeiro o espaço para cada tipo de componente da porta e depois agrupar os modelos ou versões desses componentes que pertencem àquele espaço.

Nesta aba o usuário consegue cadastrar agrupadores de produtos e também editar, visualizar, excluir, filtrar, definir itens por página e navegar entre agrupadores existentes.

Principais funcionalidades:

- **Cadastrar**

	![[botaoCadastrar.png]]

  - O sistema abre outra página solicitando:
    - **Descrição**
     - Esse campo permite colocar uma descrição sobre o agrupador, como se fosse um nome para ele.
    - **Tabela Preço**
      - Permite escolher uma tabela base para valores do agrupador.
      - Seleção via lupa.
    - **Regra Negócio**
      - Define a regra de negócio aplicada ao agrupador.
      - Seleção via lupa.
    - **Itens**
      - **Produtos** (campo externo/selecionado via lupa)
       - Ao clicar na lupa para selecionar um produto, abre-se um campo externo, nele é possível escolher entre todos os produtos cadastrados, é possível também, fazer algumas alterações neles.
	    
			![[botaoSelecionarCadastrarEditarVisualizarEmbalagens.png]]
		
        - **Selecionar** um produto clicando no botão _Selecionar_, confirmando a escolha para vincular ao agrupador.
        - **Cadastrar** um novo produto, caso deseje criar um item que ainda não existe.
        - **Editar** informações de um produto selecionado.
        - **Visualizar** detalhes do produto selecionado.
        - **Embalagens**
	        - Após selecionar um produto, o botão _Embalagens_ abre outro campo externo para cadastro ou edição de embalagens do produto.
	        - Dentro desta aba o usuário deve preencher informações relacionadas ao armazenamento e características da embalagem.
       ![[telaProduto.png]] 
      - **Descrição Orçamento**
      - **Descrição Pedido**
      ![[telaInserindoAgrupadores.png]]
    

- **Ações habilitadas após selecionar um agrupador**

	![[botaoCadastrarEditarExcluirVisualizarDisabled.png]]

	![[botaoCadastrarEditarExcluirVisualizarEnabled.png]]

  - **Editar**: permite alterar dados do agrupador.
  - **Excluir**: deleta o agrupador selecionado.
  - **Visualizar**: abre os detalhes.

---

# Variações

## Variação de Grupo

A rotina de **grupo de variações** serve para organizar várias variações de item dentro de um único conjunto, facilitando a gestão e mantendo tudo estruturado.

Pense da seguinte forma:

Na **variação de item**, o usuário pode cadastrar opções específicas, como por exemplo:

- Medida especial 5%
    
- Medida especial 8%
    
- Medida especial 20%
    
- Medida especial 30%
    
- Medida especial 50%
    

Cada uma dessas é uma _variação de item_, individual e independente.

Já no **grupo de variações**, o usuário reúne essas variações em um único conjunto.  
Seguindo o exemplo acima, pode ser criado um grupo chamado:

- **Variações – Medidas Especiais**
    

Dentro desse grupo ficam todas as variações de item cadastradas, como 5%, 8%, 20%, 30% e 50%.

Ou seja:

- **Variação de item** = a variação específica (ex.: medida especial 20%)
    
- **Grupo de variações** = o conjunto que reúne várias variações relacionadas (ex.: “Variações – Medidas Especiais”)
    

O objetivo é simplesmente organizar e agrupar variações semelhantes dentro de uma mesma estrutura.

Nesta aba o usuário cadastra variações de grupo de produtos, podendo também editar, excluir, visualizar, filtrar, navegar entre páginas e ajustar a quantidade de itens exibidos.

Principais funcionalidades:

- **Cadastrar**

	![[botaoCadastrar.png]]

  - Abre a tela de cadastro solicitando:
    - Descrição  
    - Situação  
    - Validades  
      - Em *Validades*, o usuário deve informar:
        - [[#Variação de Item|Variação Item]] (campo externo)
        - **Tipo Referência** (Percentual, Valor Único ou Valor por Quantidade)
        - **Percentual sobre valor**
        - **Valor referência**
        - **Incide** (Sim/Não)
        - **Situação** (Ativa/Inativa)
      - É possível adicionar mais de uma variação de item clicando no botão “+” ao lado da coluna *Ações*.
    
    	![[telaInserindoVariacaoGrupo.png]]
	
  - Após o preenchimento, basta clicar em *Salvar*.

- **Ações habilitadas após selecionar um grupo**

	![[botaoCadastrarEditarExcluirVisualizarDisabled.png]]

	![[botaoCadastrarEditarExcluirVisualizarEnabled.png]]

	- **Editar**
	  - Requer selecionar um item antes.
	  - Abre a mesma tela do cadastro com os dados preenchidos para alteração.
	
	- **Excluir**
	  - É necessário selecionar o item primeiro e então clicar em *Excluir*.
	
	- **Visualizar**
	  - Exibe as informações completas do item selecionado.

---

## Variação de Item


Essa aba de variação de item funciona como uma forma de detalhar as características individuais de cada produto. Depois de selecionar um item, é possível cadastrar uma ou várias variações específicas para ele. Por exemplo: imagine um agrupador de brinquedos contendo diversos modelos. Se o item for um Lego, podem existir duas variações diferentes para o mesmo produto — peças desmontadas e peças montadas — cada uma com valores e particularidades próprias. Cada variação é única e está diretamente relacionada apenas à [[#Variação de Grupo|variação grupo]], servindo como base para sua configuração.

A aba de **variação de item** serve para detalhar as **características específicas de um produto**, permitindo criar diferentes versões de um mesmo item.

Usando um exemplo prático:

Imagine que dentro de um agrupador exista o item **“Fechadura 55mm Inox”**.  
Esse item pode ter variações como:

- **Com cilindro simples**
    
- **Com cilindro multiponto**
    
- **Com maçaneta reta**
    
- **Com maçaneta curva**
    

Todas são o **mesmo produto base**, mas com **características diferentes**, podendo ter valores distintos, aplicações diferentes ou mudanças no acabamento.

Outro exemplo aplicado:

Para o item **“Folha de porta Lisa 80cm”**, as variações poderiam ser:

- **Furo para maçaneta padrão**
    
- **Furo para puxador**
    
- **Sem furo**
    
- **Com rebaixo inferior**
    
- **Com vidro aplicado**
    

Cada variação representa uma **configuração específica** da mesma folha, alterando preço, aplicação ou detalhes técnicos.

Essas variações de item são únicas e se relacionam diretamente com a [[#Variação de Grupo|variação grupo]], pois é na variação grupo que elas serão combinadas e utilizadas para formar configurações completas.

Nesta aba o usuário cadastra variações individuais de itens, podendo também editar, excluir, visualizar e aplicar filtros.

Principais funcionalidades:

- **Cadastrar**

	![[botaoCadastrar.png]]

  - Abre uma janela solicitando:
    - Descrição  
    - Valor referência  
    - Situação
    
    ![[telaInserindoVariacoesItem.png]]

  - Após salvar, a variação é registrada e passa a aparecer na tabela.

- **Ações habilitadas após selecionar um item**

	![[botaoCadastrarEditarExcluirVisualizarDisabled.png]]

	![[botaoCadastrarEditarExcluirVisualizarEnabled.png]]

	- **Editar**
	  - Necessário selecionar o item antes.
	  - O sistema abre a mesma tela do cadastro para ajuste.
	
	- **Excluir**
	  - Exige que o usuário selecione um item e clique em *Excluir*.
	
	- **Visualizar**
	  - Exibe as informações da variação selecionada.





# Estrutura

1. O usuário deve ir na barra de menu lateral localizada na esquerda do site.
2. Após isso, o usuário tem que clicar no botão "Estrutura", e selecionar a aba "Grupo". 

	![[assets/Abrilar/menuEstruturaGrupo.png]]

3. Ao clicar na aba de "Grupo", o usuário é redirecionado para uma tela que mostra todos os grupos de usuários cadastrados no sistema, atualmente existem 4 grupos:
	1. Comercial Interno
	2. Administrador Pleno do Sistema
	3. Representantes
	4. Desenvolvimento
4. Para alterar suas permissões/configurações, basta selecionar o grupo específico e depois clicar no botão "Permissão" (nesse caso aqui, queremos o grupo "Representantes").

	![[telaGrupoPermissoes.png]]

5. Após entrar nas permissões do grupo, aparecerá uma tela que contém 4 caixas de seleção. Para ver todas as configurações, o usuário precisa clicar na setinha que está no lado esquerdo de cada configuração, assim abrirá várias possibilidades de configuração. 

	![[gerenciarPermissao.png]]

6. Para habilitar a ação de "Tramitar" orçamentos/propostas, basta clicar nas setas de "Configurador de Produto" -> "Propostas" -> "Proposta" -> "Tramitar".
	1. Quando chegar no botão de tramitar, basta selecionar a caixinha e deixar ela marcada, assim essa ação já estará disponível para todo e qualquer usuário representante.
	2. Para efetivamente aplicar essa alteração, é necessário clicar no botão de "Salvar", localizado no lado direito da tela.

		![[botaoSalvar.png]]

	![[gerenciarPermissaoTramitar.png]]