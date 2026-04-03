# Sumário

1. [[#1. Visão Geral do Sistema|Visão Geral do Sistema]]
	1. [[#1.1 Níveis de Acesso|Níveis de Acesso]]
2. [[#2. Login|Login]]
3. [[#3. Almoxarifado|Almoxarifado]]
4. [[#4 Consultar|Consultar]]
	1. [[#4.1 Entradas|Entradas]]
	2. [[#4.2 Endereços|Endereços]]
	3. [[#4.3 Produtos|Produtos]]
	4. [[#4.4 Usuários|Usuários]]
5. [[#5. Gerenciar|Gerenciar]]
	1. [[#5.1 Transferência|Transferência]]
	2. [[#5.2 Ajuste de estoque|Ajuste de estoque]]
6. [[#6. Requisições|Requisições]]
7. [[#7. Dicionário de Dados|Dicionário de Dados]]

---

# 1. Visão Geral do Sistema

O sistema WMS da **Rex** é uma solução **web e mobile** desenvolvida para realizar o controle operacional de movimentação, armazenamento e expedição de produtos, contemplando os processos internos de **Almoxarifado**, **Expedição** e **Conferência**.

O objetivo do sistema é garantir **organização de estoque**, **rastreabilidade dos produtos**, **controle por endereçamento**, **segurança na conferência** e **padronização dos fluxos logísticos**, desde a entrada da mercadoria até a sua saída para venda.

Cada setor possui funcionalidades específicas, alinhadas ao seu papel dentro do processo logístico, porém integradas entre si, permitindo que as informações fluam de forma consistente entre as etapas.

### 1.1 Níveis de Acesso

Cada nível de acesso possui permissões específicas, e cada usuário pode ter níveis de acesso diferentes. Dessa forma, é possível que algumas telas ou processos descritos neste documento não estejam disponíveis no aplicativo, dependendo do perfil do usuário.

Abaixo está a lista de permissões disponíveis por nível de acesso:

- **Administrador**: possui acesso a todas as telas e funcionalidades do sistema.
- **Separador**: possui acesso às telas de **Tarefas**, **Consulta de Produtos** e **Consulta de Endereços**.
- **Requisitante**: possui acesso às telas de **Tarefas**, **Consulta de Produtos**, **Consulta de Endereços** e **Requisições**.
- **Armazenador**: possui acesso às telas de **Tarefas**, **Transferência**, **Entradas**, **Consulta de Produtos** e **Consulta de Endereços**.


## 2. Login

A tela de **Login** é o primeiro ponto de acesso ao sistema. Nela, o usuário deve informar seu **e-mail** e clicar no botão **Próximo** para iniciar o processo de autenticação.

![[loginProximo.png]]

Após clicar em **Próximo**, o sistema exibe os campos adicionais necessários para a autenticação completa:

- **Setor**: campo do tipo _select_, onde o usuário deve selecionar o setor de atuação (Almoxarifado, Expedição ou Conferência).
    
- **Nível de acesso**: campo do tipo _select_, onde o usuário seleciona o nível de permissão associado à sua conta.
    
- **Senha**: senha vinculada ao e-mail informado anteriormente.
    

Com todos os campos devidamente preenchidos, o usuário pode acessar o sistema clicando no botão **Acessar**.

![[loginAcessar.png]]
# 3. Almoxarifado

O módulo de **Almoxarifado** é responsável pelo **controle de estoque interno**, permitindo o gerenciamento de produtos armazenados em **endereços físicos**, bem como a **solicitação de produtos** para outros setores.

Esse módulo funciona como um **WMS tradicional**, focado na organização, localização e disponibilidade dos itens dentro do estoque.

No topo da página está localizada a **navbar**, responsável pela navegação principal do sistema. Através dela, o usuário pode alternar entre as seguintes opções:

- **Consultar**:
    
    - Entradas
        
    - Endereços
        
    - Produtos
        
    - Usuários
    
- **Gerenciar**:
    
    - Transferência de estoque
        
    - Ajuste de estoque
    

No canto superior direito da navbar estão disponíveis os seguintes elementos:

- **Notificações**: representadas por um ícone de sino, ao ser clicado exibe as notificações do sistema.
    
- **Perfil do usuário**: ao clicar no ícone de perfil, são exibidas as seguintes opções:
    
    - Nome da conta
        
    - E-mail
        
    - Editar Perfil
        
    - Alterar Senha
        
    - Trocar Setor
        
    - Sair

***Versão Mobile***

Esta seção tem como objetivo apresentar como as telas e funcionalidades são exibidas no aplicativo mobile. Como o sistema é o mesmo da versão web, apenas alguns comportamentos diferem, principalmente em relação à disposição dos botões em tela, navegação e níveis de acesso, que delimitam quais rotinas o usuário pode visualizar e executar no aplicativo.

Ao realizar o login no app, o usuário é direcionado para a rotina de **Tarefas**. Nessa tela, o usuário pode acessar as rotinas de **Resumo**, **Entradas**, **Saídas** e **Transferências**. Para cada uma dessas rotinas, são criadas tarefas específicas.  
Na tela de **Resumo de Tarefas**, são exibidos gráficos e estatísticas referentes às tarefas de cada rotina (Entradas, Saídas e Transferências).

![[mbResumoDeTarefas.png|300]]

O botão localizado no canto superior esquerdo da tela abre o menu lateral do aplicativo. Esse menu pode ser acessado a partir de qualquer tela e permite a visualização de todas as rotinas disponíveis no app.

![[mbMenu.png|300]]

Em relação às telas de tarefas, iniciando pela tela de **Entradas**, são exibidas todas as tarefas de entrada disponíveis para o usuário. Caso o usuário não possua nenhuma tarefa, é possível criar uma nova tarefa clicando no botão destacado em vermelho na imagem abaixo.

![[mbEntrada.png|300]]
![[mbCriarTarefa.png|300]]

Cada botão destacado possui uma função específica dentro do aplicativo:

- **X**: fecha a tela de criação de tarefa.
- **Câmera**: abre a câmera do dispositivo para leitura (bipagem) do produto que será adicionado à tarefa.
- **Funil**: permite filtrar as informações exibidas na tela (botão padrão em grande parte das telas do aplicativo).
- **+** e **→**:  
  - O botão **+** adiciona o produto à tarefa.  
  - O botão de **seta (→)** exibe os detalhes do produto.  
  - Caso o produto já tenha sido adicionado à tarefa, os detalhes passam a ser exibidos na cor verde.

A tela de **Saídas** funciona de forma semelhante à tela de **Entradas**, diferenciando-se apenas pela finalidade da operação. Enquanto a tela de Entradas é utilizada para o recebimento de mercadorias, a tela de Saídas é utilizada para a expedição. Os botões destacados na imagem abaixo possuem as seguintes funções:

![[mbSaidas.png|300]]

- **Botão superior da tela**: utilizado para realizar a entrega de uma tarefa de requisição. Ao ser acionado, é exibida uma tela com as tarefas disponíveis para entrega.
- **Detalhes**: exibe as informações detalhadas da tarefa selecionada.
- **Continuar / Iniciar**: indica o status da tarefa, permitindo que o usuário inicie, pause ou continue a execução da tarefa.

Por fim, a tela de **Transferências** segue o mesmo padrão das telas anteriores, porém com foco em tarefas de movimentação de produtos entre endereços. Nessa rotina, o usuário geralmente realiza a leitura (bipagem) do produto e, em seguida, dos endereços de origem e destino para criar a tarefa de transferência. Também é possível informar esses dados manualmente.

![[mbTarefaTransferencia.png|300]]


---

## 4 Consultar

A seção **Consultar** tem como objetivo permitir ao usuário **visualizar, pesquisar e acompanhar informações** relacionadas às operações do Almoxarifado

###  4.1 Entradas

A tela de **Entradas** é utilizada para consultar e acompanhar as **entradas de mercadorias no Almoxarifado**, permitindo localizar registros específicos por meio de filtros e sincronizar dados diretamente com o ERP.

Na parte superior da tela, está disponível o campo **Chave da Nota**, que permite a busca direta de uma entrada a partir da chave da Nota Fiscal.

Ao lado desse campo, encontra-se o botão **Filtros**, que possibilita refinar a listagem de entradas através dos seguintes critérios:

- **Situação**: permite filtrar as entradas de acordo com sua situação no sistema.
    
- **Produto**:
    
    - Campo _select_ para escolha do tipo de identificação do produto:
        
        - Descrição
            
        - Derivação
            
        - Código do produto
            
        - Código de barras
            
        - ID
            
    - Após selecionar o tipo, o usuário deve informar o valor correspondente no campo de texto (por exemplo, ao selecionar **ID**, deve ser informado um ID válido).
        
- **Fornecedor**:
    
    - Campo _select_ para escolha do tipo de identificação do fornecedor:
        
        - CNPJ
            
        - Nome
            
        - ID
            
    - O valor informado deve corresponder ao tipo selecionado no _select_.
        
- **Data da entrada**: permite filtrar as entradas por uma data específica.
    

Acima dos filtros, está disponível o botão **Sincronizar com ERP**, cuja função é buscar as entradas diretamente no sistema ERP e listá-las na tela de Entradas.  Ao acionar esse botão, o sistema realiza a sincronização e atualiza a listagem com os dados mais recentes provenientes do ERP.

***Versão Mobile***

No aplicativo, esta tela é semelhante à rotina de **Tarefas de Entrada**, porém tem como foco a visualização e interação direta com as entradas. Nela, o usuário pode escanear produtos utilizando o botão de **câmera**, visualizar os **detalhes** das entradas e também **criar novas tarefas** por meio do botão **+**.

![[mbEntradas.png|300]]


---

### 4.2 Endereços

A aba **Endereços** é utilizada para a consulta dos **endereços físicos de armazenagem** do Almoxarifado. Ela permite ao usuário visualizar como os produtos estão organizados dentro do estoque, facilitando a localização dos itens e o controle do espaço físico.

![[assets/Rex/consultarEndereços.png]]

Nessa tela, além da visualização da estrutura de endereços, existem algumas opções de ação. No topo da tela está disponível o botão **+ Novo Endereço** e, logo abaixo, é exibida a estrutura hierárquica dos endereços organizados por galpões, prateleiras e posições.

- **Novo Endereço**: ao clicar nesse botão, é exibido um formulário para criação de um novo endereço. O usuário deve informar:
    
    - Nome do endereço
        
    - Categoria (física, lógica ou entrada)  
        Após o preenchimento, é possível **Salvar** ou **Cancelar**. Ao salvar, uma nova pasta é criada com as informações informadas.
        
        ![[telaConsultarEndereçosAçoesInserirFilho.png]]

Os endereços funcionam como uma estrutura de **pastas e subpastas**. Ao clicar em um endereço principal (pasta mãe), como por exemplo **“Centro Logístico”**, o sistema exibe seus subendereços, como **“Galpão 01”**, **“Galpão 02”**, **“Galpão 03”**, e assim por diante. Ao expandir um galpão, são exibidas as prateleiras e, em níveis mais profundos, os locais onde os produtos estão armazenados.

![[telaConsultarEndereços.png]]

Cada endereço ou subendereço possui um menu de ações acessível pelo botão de **três pontos**, localizado no canto direito da tela. As ações disponíveis são:

![[telaConsultarEndereçosAçoes.png]]

- **Inserir Novo Filho**: possui a mesma função do **Novo Endereço**, com a diferença de que o novo endereço será criado **dentro de um endereço já existente**.
    
    - O usuário informa o nome e a categoria do endereço
        
    - Ao salvar, a nova pasta passa a fazer parte da hierarquia do endereço selecionado  
        Caso o usuário clique em um endereço que não possua produtos cadastrados, o sistema exibirá um modal informando que não há produtos vinculados.
        
        ![[telaConsultarEndereçosAçoesInserirFilho.png]]
        
- **Clonar Endereço**: ao selecionar essa opção, um modal é exibido com as opções **Cancelar** e **Clonar**.
    
    - Ao clicar em **Clonar**, o endereço selecionado é duplicado
        
    - Ao cancelar, nenhuma ação é realizada
	    
        ![[telaConsultarEndereçosAçoesClonarEndereço.png]]
        
- **Desativar**: utilizado para desativar o endereço selecionado.
    
    - Ao clicar, é exibido um modal com as opções **Cancelar** e **Desativar**
        
    - Confirmando a ação, o endereço deixa de ser exibido na listagem padrão da tela
	    
        ![[telaConsultarEndereçosAçoesDesativar.png]]
        
- **Configurações**: abre um modal onde é possível configurar o endereço.
    
    - Na aba **Geral**, é possível:
        
        - Alterar a categoria do endereço
            
        - Ativar ou desativar as opções **Permite Armazenar** e **Permite Remover**
	        
            ![[telaConsultarEndereçosAçoesConfiguraçoesGeral.png]]
            
    - Na aba **Permissões**, é possível definir quais produtos podem ser armazenados naquele endereço, utilizando filtros para facilitar a busca:
	    
	    ![[telaConsultarEndereçosAçoesConfiguraçoesPermissoes.png]]
	    
        - Produto (Código do produto)
            
        - Produto (Descrição)
            
        - Produto (ID)
            
        - Família
            
        - Origem
			
- **Setor**: abre um modal onde é possível selecionar o setor ao qual esse endereço pertence. Setores possíveis:
	
	![[telaConsultarEndereçosAçoesSetor.png]]
	
	- Almoxarifado
		
	- Expedição
		
- **Gerar QR Code**: permite gerar QR Codes para identificação dos endereços.
    
    - **Imprimir Individual**: imprime apenas o QR Code do endereço selecionado
        
    - **Imprimir Hierarquia**: imprime os QR Codes de todos os endereços pertencentes à hierarquia do endereço selecionado
        
- **Mais Informações**: exibe as informações detalhadas do endereço selecionado.
    
	![[telaConsultarEndereçosAçoesMaisInformaçoes.png]]
	
Além dessas ações, a tela também possui dois botões adicionais:

- Um botão para **exibir ou ocultar endereços inativos**
    
- Um botão de **Filtros**, que abre um modal com as opções:
    
    - Nome
        
    - ID  
        O usuário pode informar o valor desejado e clicar em **Pesquisar** para aplicar o filtro.

***Versão Mobile***

No aplicativo, a principal diferença desta rotina está na forma de visualização. Ao clicar sobre um endereço, é exibido um **modal** contendo os itens armazenados naquele endereço.  
Essa tela tem como objetivo **apenas a consulta dos endereços disponíveis**, não permitindo ações de movimentação ou alteração de dados.

![[mbEndereços.png|300]]
![[mbEndereçosDetalhes.png|300]]


---

### 4.3 Produtos

A tela de **Produtos** permite visualizar todos os produtos cadastrados no sistema. Nela, o usuário consegue acessar as informações completas de cada produto, incluindo **origem**, **unidade** e a **última sincronização realizada com o ERP**.

![[consultarProdutos.png]]

![[telaConsultarProdutos.png]]

Nesta tela existem algumas ações principais disponíveis, entre elas **Configurar**, o campo **Descrição** e o botão **Filtros**.

- **Configurar**: ao clicar em configurar, o sistema redireciona o usuário para uma nova tela de configuração dos produtos.  
    Nessa tela, os produtos são organizados de forma hierárquica, funcionando como uma estrutura de pastas. Por exemplo, ao expandir o produto **Parafusos**, são exibidas suas variações, como **PF Francês Métrico**, **PF Francês Polegada**, e assim por diante.  
    Ao clicar em uma dessas variações, são exibidos os produtos correspondentes com todas as suas informações.
    ![[telaConsultarProdutosConfigurar.png]]
    Nessa tela de configuração também está disponível o botão **Filtros**, com funcionamento equivalente ao descrito mais abaixo.
	    ![[telaConsultarProdutosConfigurarFiltros.png]]
	    
    Ao lado direito de cada produto, existe um botão para **editar prioridade**. Ao clicar nesse botão, o usuário é redirecionado para uma tela onde é possível configurar:
	
	![[telaConsultarProdutosConfigurarEditar.png]]
	
    - **Campo da Prioridade**:
        
        - Data de Validade
            
        - Lote
            
        - Número de Série
            
    - **Ordem da Prioridade**:
        
        - Primeiro a entrar, primeiro a sair
            
        - Primeiro a entrar, último a sair
            
- **Descrição**: campo utilizado para filtrar ou pesquisar produtos a partir da descrição informada.
	
	![[telaConsultarProdutosDescriçao.png]]
	
- **Filtros**: ao clicar, é exibido um modal com opções para refinar a listagem de produtos. Em cada campo é possível tanto digitar o valor quanto realizar a pesquisa do item desejado.
	
	![[telaConsultarProdutosConfigurarFiltros.png]]
	
    - **Produto**:
        
        - Tipo de pesquisa (_select_): Descrição, Derivação, Código do Produto, Código de Barras ou ID
            
        - Campo de preenchimento conforme o tipo selecionado (por exemplo, ao selecionar **ID**, deve ser informado o ID do produto)
            
    - **Origem**:
        
        - Tipo de pesquisa: Nome ou ID
            
        - Campo para pesquisar a origem
            
    - **Família**:
        
        - Tipo de pesquisa: Nome ou ID
            
        - Campo para pesquisar a família
            
    - **Aplicar Filtros**: aplica os filtros definidos acima e atualiza a listagem de produtos.
        

Ao lado de cada produto cadastrado, existe um botão de **três pontos** que, ao ser clicado, exibe as opções **Informações** e **Configurar**.

![[telaConsultarProdutosAçoes.png]]

- **Informações**: ao selecionar essa opção, é possível utilizar um filtro de produto para localizar um item específico. Além disso, é aberto um modal com três abas disponíveis:
	
	![[telaConsultarProdutosAçoesInformaçoes.png]]
	
    - **Detalhes**: exibe todas as informações referentes ao produto selecionado. Abaixo dessas informações, são listados os endereços que possuem esse produto armazenado. Ao passar o mouse sobre cada endereço, é exibido um botão que, ao ser clicado, redireciona o usuário para a tela de **Endereços**, já posicionada no local onde o produto está armazenado.
        
    - **Entradas**: exibe todas as entradas pendentes relacionadas ao produto.
        
    - **Movimentações**: exibe todas as movimentações pendentes do produto.
        
- **Configurar**: possui a mesma funcionalidade do botão **Configurar** principal, com a diferença de que, ao ser acionado por esse menu, o sistema já redireciona o usuário diretamente para a configuração do produto selecionado.

***Versão Mobile***

No aplicativo, esta tela é destinada exclusivamente à **consulta de produtos**, permitindo ao usuário visualizar os **detalhes** e as **movimentações** relacionadas a cada produto. Para acessar essas informações, o usuário deve clicar sobre o produto desejado na listagem.

![[mbProdutos.png|300]]
![[mbProdutosDetalhes.png|300]]
![[mbProdutosMovimentaçoes.png|300]]

---

### 4.4 Usuários

A tela de **Usuários** permite visualizar todos os usuários cadastrados no sistema. Nela, é possível consultar informações como **ID**, **Usuário**, **Crachá** e **Nível de Acesso**, facilitando a gestão de permissões e acessos aos setores do WMS.

![[consultarUsuarios.png]]

![[telaConsultarUsuarios.png]]

Além da listagem, a tela disponibiliza algumas ações principais, entre elas o botão **Novo Usuário**, um campo de **filtro para pesquisa** e a opção para **exibir ou ocultar usuários inativos** no sistema.

- **Novo Usuário**: ao clicar para cadastrar um novo usuário, é exibido um modal com os campos necessários para completar o cadastro:
	
	![[telaConsultarUsuariosNovoUsuario.png]]
	
    - **Nome completo**: nome completo do usuário
        
    - **E-mail**
        
    - **Nível de acesso por setor**:
        
        - **Almoxarifado**:
            
            - Administrador
                
            - Armazenador
                
            - Separador
                
            - Requisitante
                
        - **Expedição**:
            
            - Administrador
                
            - Armazenador
                
            - Separador
                
            - Embaladora
                
            - Faturamento
                
        - **Conferência**:
            
            - Administrador
                
            - Portaria
                
            - Conferência
                
    - **Código do crachá**
        
    - **Senha**
        
    - **Confirmação de senha**
        
    - **Cadastrar**: botão utilizado para salvar e efetivar o cadastro do usuário
        
- **Campo de filtro**: utilizado para pesquisar usuários na listagem. O usuário deve selecionar o tipo de pesquisa e informar o valor correspondente:
	
	![[telaConsultarUsuariosFiltro.png]]
	
    - ID
        
    - Nome
        
    - E-mail
        
    - Crachá
        

Ao lado direito de cada usuário listado, existe um botão de **três pontos** que, ao ser clicado, exibe as seguintes ações:

![[telaConsultarUsuariosAçoes.png]]

- **Editar**: permite editar as informações cadastrais do usuário selecionado.
	
	![[telaConsultarUsuariosAçoesEditar.png]]
	
- **Alterar Senha**: ao clicar, é exibido um modal com os campos de **senha** e **confirmação de senha** para redefinição da senha do usuário.
	
	![[telaConsultarUsuariosAçoesAlterarSenha.png]]
	
- **Inativar Usuário**: ao selecionar essa opção, é exibido um modal com os botões **Cancelar** e **Inativar**. Ao confirmar, o usuário é inativado no sistema.
	
	![[telaConsultarUsuariosAçoesInativarUsuario.png]]
	
- **Histórico de Alterações**: exibe um modal com o histórico de alterações realizadas no cadastro do usuário. Nessa tela, é possível aplicar filtros para refinar a consulta:
	
	![[telaConsultarUsuariosAçoesHistoricoAlteraçoes.png]]
	
    - **Operação**: Inserir, Atualizar, Deletar ou Restaurar
        
    - **De**: data inicial
        
    - **Até**: data final
        
    - **Aplicar Filtros**: aplica os filtros selecionados ao histórico

***Versão Mobile***

***Essa tela de usuário é apenas para o sistema web.***

---

## 5. Gerenciar

### 5.1 Transferência

A tela de **Transferência** exibe todas as transferências realizadas no sistema e permite ao usuário criar uma **Nova Transferência**, possibilitando a movimentação de produtos entre endereços.

![[gerenciarTransferencia.png]]

- **Nova Transferência**: ao clicar, é exibido um modal para validação do **endereço de origem**. Nessa etapa, o usuário pode escolher entre duas formas de validação:
    
    - **Ler QR Code**: ao clicar nesse botão, o sistema abre o explorador de arquivos para que o usuário selecione uma imagem contendo o QR Code do endereço.
        
    - **Informar Manualmente**: ao selecionar essa opção, é exibido um campo para informar o **código do endereço**. Após informar o código, basta clicar no botão **Validar**.
		
	- Ao realizar uma das ações acima, ao lado direito aparecem todos os produtos presentes naquele endereço. O usuário pode **Confirmar Transferência**
		
	- **Confirmar Transferência**: abre um modal na tela que pergunta se o usuário quer confirmar a transferência, é possível informar uma observação antes de **Cancelar** ou **Confirmar**. ***Só é possível Confirmar caso tenha preenchido os demais campos.***

![[telaGerenciarTransferenciaNovaTransferencia.png]]

![[telaGerenciarTransferenciaNovaTransferenciaConfirmarTransferencia.png]]

- Após a validação do endereço de origem, novas opções passam a ser exibidas na tela. Na parte superior, o usuário pode utilizar a opção **Trocar**, que permite alterar o endereço de origem selecionado.
	
- Em seguida, o usuário deve **identificar o produto para transferência**, informando o **Cod. Ref.** e também o **Nº da OP**.
	
	- Ao clicar para **Validar**, abre um campo para informar a quantidade que será transferida desse produto.
	
		![[telaGerenciarTransferenciaNovaTransferenciaQuantidade.png]]
	
	- Informando a quantidade e clicando em **Adicionar**, a lista da direita é atualizada com as quantidades respectivas que ficarão em cada endereço.
	
		![[telaGerenciarTransferenciaNovaTransferenciaQuantidadeAdicionada.png]]
	
- Por fim, na parte inferior da tela, o usuário deve informar o **código do endereço de destino** e validá-lo para concluir a transferência do produto entre os endereços.

***Versão Mobile***

No aplicativo, esta tela é semelhante à tela de **Tarefas de Transferência**, porém, neste caso, o usuário realiza efetivamente a **transferência do produto entre endereços**, e não apenas a criação de uma tarefa. A partir dessa tela, o usuário executa a movimentação do produto de um local para outro, conforme as permissões de acesso configuradas.

![[mbTransferencia.png|300]]

---

### 5.2 Ajuste de estoque

A tela de **Ajuste de estoque** é utilizada para realizar ajustes manuais no estoque a partir da validação de um endereço específico.

![[GerenciarAjusteDeEstoque.png]]

![[telaGerenciarAjusteDeEstoque.png]]

Inicialmente, o usuário deve validar o endereço utilizando uma das opções disponíveis:

- **Ler QR Code**: ao clicar nesse botão, o sistema abre o explorador de arquivos para seleção de uma imagem contendo o QR Code do endereço.
    
- **Informar Manualmente**: ao clicar, é exibido um campo para informar o **código do endereço**. Após preencher, o usuário deve clicar em **Validar**.
    

Após a validação do Endereço o usuário consegue adicionar produto informando:

- **Cod. Ref.** do produto
	
- **Nº da OP** do produto

Após validar o Produto que precisa ser ajustado o campo **Quantidade** aparecerá na tela. Ao preencher a quantidade é alterada na tabela ao lado direito.

Também após a validação do endereço, o usuário passa a ter acesso às opções de controle do ajuste, podendo:

![[telaGerenciarAjusteDeEstoqueProdutos.png]]

- **Trocar**: permite alterar o endereço validado
    
- **Cancelar Ajuste**: cancela a operação e retorna ao estado inicial
    
- **Confirmar Ajuste**: prossegue com a confirmação do ajuste de estoque
    

Ao clicar em **Confirmar Ajuste**, é exibido um modal de confirmação com a mensagem:

> _“Confirmar ajuste de estoque? Tem certeza que deseja alterar o estoque? Essa ação não poderá ser desfeita!”_

![[telaGerenciarAjusteDeEstoqueConfirmarAjuste.png]]

Nesse modal, o usuário deve preencher os seguintes campos:

- **Motivo**: campo do tipo _select_ com as opções:
    
    - Laboratório
        
    - Ressarcimento Cliente
        
    - Ajuste
        
- **Observação**
    
- **Cancelar** ou **Confirmar** a operação

***Versão Mobile***

No app essa rotina funciona da mesma maneira que no sistema web. 

![[mbAjusteDeEstoque.png|300]]

---

# 6. Requisições

Esta rotina está disponível **exclusivamente no aplicativo mobile**. Nela, o usuário com perfil **Requisitante** pode **criar, editar e visualizar** todas as requisições disponíveis no sistema.

O funcionamento da rotina ocorre da seguinte forma: o requisitante solicita um produto por meio da criação de uma requisição no aplicativo. Após a criação, o usuário com perfil **Separador** pode gerar uma tarefa a partir dessa requisição, realizar a separação do produto e efetuar a entrega ao requisitante.

Durante a **criação ou edição** da requisição, o usuário pode informar o **Centro de Recurso**, o **Produto** e definir se a requisição é **urgente** ou não. Para realizar a edição, a requisição já deve estar previamente cadastrada no sistema.

O botão **Detalhes** permite visualizar todas as informações relacionadas à requisição selecionada.

![[mbRequisiçoes.png|300]]
![[mbRequisiçoesDetalhes.png|300]]
![[mbRequisiçaoCadastro.png|300]]
![[mbRequisiçaoEditar.png|300]]

---

# 7. Dicionário de Dados

- **Modal**: janela sobreposta à tela principal, utilizada para confirmação de ações, exibição de detalhes ou cadastro de informações sem redirecionamento de página.
    
- **Dashboard**: tela inicial do sistema que apresenta indicadores, gráficos e visão geral operacional do setor.
    
- **WMS (Warehouse Management System)**: sistema responsável pelo controle, organização e rastreabilidade das operações de armazenagem e movimentação de estoque.
    
- **ERP (Enterprise Resource Planning)**: sistema corporativo responsável pela gestão integrada da empresa, utilizado como fonte de dados para sincronização de produtos, entradas e informações fiscais.
    
- **Endereço**: localização física ou lógica utilizada para armazenar produtos dentro do Almoxarifado.
    
- **Endereço Físico**: local real de armazenagem, como galpões, prateleiras e posições.
    
- **Endereço Lógico**: endereço virtual utilizado para organização, controle ou regras específicas de armazenagem.
    
- **Endereço de Entrada**: endereço utilizado para o recebimento inicial de mercadorias antes da alocação definitiva.
    
- **Hierarquia de Endereços**: estrutura em níveis que organiza os endereços em relação pai e filho (ex: centro logístico → galpão → prateleira → posição).
    
- **Produto**: item controlado pelo sistema, passível de entrada, armazenagem, movimentação e expedição.
    
- **Derivação**: variação de um produto base, diferenciada por características específicas como tamanho, modelo ou tipo.
    
- **Família de Produto**: agrupamento de produtos com características ou finalidade semelhantes.
    
- **Origem do Produto**: informação que identifica a procedência do produto.
    
- **Entrada**: registro de recebimento de mercadorias no Almoxarifado, geralmente originado do ERP.
    
- **Chave da Nota Fiscal**: identificador único da Nota Fiscal utilizado para consulta e validação de entradas.
    
- **Sincronização com ERP**: processo de atualização dos dados do sistema WMS a partir das informações do ERP.
    
- **Transferência de Estoque**: movimentação de produtos entre endereços dentro do Almoxarifado.
    
- **Ajuste de Estoque**: operação manual utilizada para corrigir divergências de quantidade no estoque.
    
- **Movimentação**: qualquer operação que altere a localização ou quantidade de um produto no estoque.
    
- **QR Code**: código bidimensional utilizado para identificação rápida de endereços e validação de operações.
    
- **Validação**: processo de conferência de dados antes da execução de uma operação no sistema.
    
- **Nível de Acesso**: conjunto de permissões atribuídas a um usuário de acordo com seu papel no sistema.
    
- **Setor**: área operacional do sistema (Almoxarifado, Expedição ou Conferência).
    
- **Status**: estado atual de um registro ou operação dentro do sistema.
    
- **Filtro**: mecanismo utilizado para refinar a visualização de dados com base em critérios específicos.
    
- **Observação**: campo destinado ao registro de informações adicionais relacionadas a uma operação.

---








