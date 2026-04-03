# Sumário

À ser desenvolvido.

# Visão Geral do Sistema

O sistema WMS da **Rex** é uma solução **web e mobile** desenvolvida para realizar o controle operacional de movimentação, armazenamento e expedição de produtos, contemplando os processos internos de **Almoxarifado**, **Expedição** e **Conferência**.

O objetivo do sistema é garantir **organização de estoque**, **rastreabilidade dos produtos**, **controle por endereçamento**, **segurança na conferência** e **padronização dos fluxos logísticos**, desde a entrada da mercadoria até a sua saída para venda.

Cada setor possui funcionalidades específicas, alinhadas ao seu papel dentro do processo logístico, porém integradas entre si, permitindo que as informações fluam de forma consistente entre as etapas.

## Login

A tela de **Login** é o primeiro ponto de acesso ao sistema. Nela, o usuário deve informar seu **e-mail** e clicar no botão **Próximo** para iniciar o processo de autenticação.

![[loginProximo.png]]

Após clicar em **Próximo**, o sistema exibe os campos adicionais necessários para a autenticação completa:

- **Setor**: campo do tipo _select_, onde o usuário deve selecionar o setor de atuação (Almoxarifado, Expedição ou Conferência).
    
- **Nível de acesso**: campo do tipo _select_, onde o usuário seleciona o nível de permissão associado à sua conta.
    
- **Senha**: senha vinculada ao e-mail informado anteriormente.
    

Com todos os campos devidamente preenchidos, o usuário pode acessar o sistema clicando no botão **Acessar**.

![[loginAcessar.png]]
# Almoxarifado

O módulo de **Almoxarifado** é responsável pelo **controle de estoque interno**, permitindo o gerenciamento de produtos armazenados em **endereços físicos**, bem como a **solicitação de produtos** para outros setores.

Esse módulo funciona como um **WMS tradicional**, focado na organização, localização e disponibilidade dos itens dentro do estoque.

Ao acessar o sistema utilizando o **setor Almoxarifado**, a primeira tela apresentada ao usuário é a **Dashboard**.  

Essa tela tem como objetivo fornecer uma **visão geral operacional**, permitindo o acompanhamento das atividades por meio de gráficos, filtros e navegação rápida entre as funcionalidades do setor.

No topo da página está localizada a **navbar**, responsável pela navegação principal do sistema. Através dela, o usuário pode alternar entre as seguintes opções:

- **Dashboard**: tela atual, que apresenta os indicadores e gráficos do setor.
    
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

---

## Dashboard

A tela de **Dashboard** apresenta gráficos que permitem acompanhar o andamento das atividades do Almoxarifado. Os dados podem ser visualizados de duas formas distintas, através de abas:

- **Carga de Trabalho**
    
- **Tempo de Execução**
    

Cada aba exibe gráficos com métricas específicas relacionadas ao tipo de visualização selecionada.

Na Dashboard, o usuário pode ordenar os dados exibidos nos gráficos através de um campo de seleção (_select_), com as seguintes opções:

- Nome (crescente)
    
- Nome (decrescente)
    
- Para separar (crescente)
    
- Para separar (decrescente)
    
- Separado (crescente)
    
- Separado (decrescente)
    
- Diferença (crescente)
    
- Diferença (decrescente)
    

Ao lado do campo de ordenação, está disponível o botão **Filtros**, que ao ser acionado exibe opções adicionais para refinar os dados apresentados nos gráficos. Os filtros disponíveis são:

- **Situação**:
    
    - Pendente
        
    - Iniciada
        
    - Pausada
        
- **Data de faturamento**:
    
    - De: data inicial
        
    - Até: data final
        
- **Incluída em**:
    
    - De: data inicial
        
    - Até: data final
        
- **Iniciada em**:
    
    - De: data inicial
        
    - Até: data final
        

Esses filtros permitem ao usuário analisar as informações de forma mais precisa, de acordo com o período e o estado das atividades.

---

## Consultar

A seção **Consultar** tem como objetivo permitir ao usuário **visualizar, pesquisar e acompanhar informações** relacionadas às operações do Almoxarifado

### Entradas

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

---

### Endereços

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

---

### Produtos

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

---

### Usuários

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

---

## Gerenciar

### Transferência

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

---

### Ajuste de estoque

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

---

# Expedição

O módulo de **Expedição** utiliza conceitos semelhantes ao Almoxarifado, porém voltados ao **processo de venda e saída de mercadorias**.  

Ele é responsável pela separação, conferência e movimentação dos produtos destinados à expedição, garantindo que os itens corretos sejam enviados conforme as solicitações comerciais.

## Dashboard

A tela de **Dashboard** da Expedição permite ao usuário visualizar os gráficos relacionados à **carga de trabalho** e ao **tempo de execução** das atividades de separação de pedidos.

Nessa tela, as informações são organizadas em duas abas principais.

- **Carga de Trabalho**: nessa aba, o gráfico apresenta a quantidade, em **KGs**, de produtos que **precisam ser separados** e os que **já foram separados**, permitindo uma visão clara do andamento das separações.
    
    No canto direito da tela, estão disponíveis opções de ordenação e filtros para refinar a visualização dos dados. A ordenação é feita através de um campo _select_ com as seguintes opções:
    
    - Nome (crescente)
        
    - Nome (decrescente)
        
    - Para separar (crescente)
        
    - Para separar (decrescente)
        
    - Separado (crescente)
        
    - Separado (decrescente)
        
    - Diferença (crescente)
        
    - Diferença (decrescente)
        
    
    Ao lado do campo de ordenação, está disponível o botão **Filtros**, que ao ser acionado exibe opções adicionais para refinar os dados apresentados no gráfico:
    
    - **Situação**:
        
        - Pendente
            
        - Iniciada
            
        - Pausada
            
    - **Data de faturamento**:
        
        - De: data inicial
            
        - Até: data final
            
    - **Incluída em**:
        
        - De: data inicial
            
        - Até: data final
            
    - **Iniciada em**:
        
        - De: data inicial
            
        - Até: data final
            
    
    Esses filtros permitem ao usuário analisar as informações de forma mais precisa, de acordo com o período e o estado das atividades.
    
- **Tempo de Execução**: nessa aba, são exibidos gráficos relacionados ao **tempo de execução das separações**, organizados por **Separador**. As informações apresentadas incluem:
    
    - Horas trabalhadas
        
    - Quantidade de itens
        
    - Quantidade separada em KGs
        
    - Quantidade restante para separação em KGs
        
    
    No lado direito da tela, está disponível o botão **Filtros**, que ao ser clicado abre um modal com as seguintes opções de filtragem:
    
    - **Situação**: Pendente, Iniciada, Pausada, Separada ou Concluída
        
    - **Responsável**: o usuário deve selecionar o tipo de pesquisa (ID, Nome, E-mail ou Crachá) e informar o valor correspondente
        
    - **Cliente**: o usuário deve selecionar o tipo de pesquisa (Código do Cliente, Descrição ou ID) e informar o valor correspondente
        
    - **Data**: data para filtragem das informações

---

## Consultar

### Entradas

Nessa tela aparecem todas as entradas de mercadorias.

---

### Saídas

A tela de **Saídas** permite ao usuário ter uma visão **consolidada e detalhada** das saídas registradas no sistema de Expedição. Nela, é exibida uma tabela com informações operacionais e logísticas relacionadas às saídas de mercadorias.

![[consultarSaidas.png]]

![[telaConsultarSaidas.png]]

Na listagem, é possível identificar as seguintes colunas:

- **Pré-fatura**: exibe o número identificador da pré-fatura da saída.
    
    - Abaixo do número é apresentado o **status da saída**, que pode ser:
        
        - **Iniciada**
            
        - **Não iniciada**
            
- **Cliente**: exibe o **código e o nome do cliente** vinculado à saída.
    
    - Abaixo do nome é exibida a **cidade** do cliente.
        
- **Transportadora**: exibe o **código e o nome da transportadora** responsável pela entrega da mercadoria.
    
- **Faturamento**: data referente ao **faturamento da saída**, indicando quando a nota ou documento fiscal foi faturado.
    
- **Incluída**: data e hora em que a saída foi **incluída no sistema**.
    
- **Peso**: exibe o **peso total da saída**, informado em **quilogramas (KG)**.
    
- **Tarefas**: indica a situação das tarefas operacionais vinculadas à saída.
    
    - Os status possíveis são:
        
        - **Concluído**: todas as tarefas da saída foram finalizadas.
            
        - **Sem tarefas**: não existem tarefas vinculadas à saída.
            

Ao lado direito de cada saída listada na tabela, existe o botão **Ações**. Ao clicar nesse botão, são exibidas algumas opções de ação (em alguns casos, outras opções adicionais podem ser apresentadas):

![[telaConsultarSaidasAçoes.png]]

![[telaConsultarSaidasAçoesBotoes.png]]

- **Ver Tarefas**: ao clicar, o usuário é redirecionado para a tela de **[[#Tarefas - Saídas]]**, onde são exibidas as tarefas vinculadas à saída selecionada.
    
- **Gerar Tarefa**: ao selecionar essa opção, o sistema abre uma tela para criação de uma nova tarefa vinculada à saída escolhida. Nessa tela, são exibidas as informações da saída e diversas ações ficam disponíveis para o usuário:
	
	![[telaConsultarSaidasAçoesNovaTarefa.png]]
	
    - **Ver Informações Adicionais**: ao clicar, é aberto um modal com informações complementares da saída.
        
    - **Ver Tarefas**: abre uma nova aba direcionando o usuário para a tela de **[[#Tarefas - Saídas]]**, exibindo as tarefas relacionadas àquela saída.
        
    - **Gerar Tarefa**: para criar a tarefa, o usuário deve preencher os campos:
        
        - Responsável
            
        - Observação
            
        - Indicação se a tarefa é **Urgente** ou não  
            Após o preenchimento, a tarefa pode ser gerada.
            
    
    Mais abaixo na tela, é exibida uma tabela com os **produtos da tarefa**. Nessa tabela:
    
    - É possível selecionar os itens que farão parte da tarefa
        
    - É possível ativar ou desativar a **leitura individual**
        
        - Quando a leitura individual está ativada, o usuário deve bipar **caixa por caixa**
            
        - Quando desativada, o usuário pode bipar uma caixa para identificação e informar a **quantidade total**
            
- **Ver Detalhes**: ao clicar, é exibido um modal com todos os detalhes da saída selecionada. Nesse modal, também está disponível o botão **Ver Tarefas**, que abre uma nova aba direcionando o usuário para a tela de **Tarefas – Saídas**.
	
	![[telaConsultarSaidasAçoesVerDetalhes.png]]
	
- **Alterar Equipe**: cada pré-fatura possui uma equipe responsável. Em algumas saídas, é possível alterar essa equipe ao selecionar essa opção. Ao clicar, é exibido um modal onde o usuário pode escolher a nova equipe responsável e salvar a alteração.
	
	![[telaConsultarSaidasAçoesAlterarEquipe.png]]
	

No canto superior direito da tela, está disponível uma **barra de pesquisa**, utilizada para localizar saídas a partir do número da **pré-fatura**. Ao lado da barra de pesquisa, encontra-se o botão **Filtros**, que ao ser acionado abre um modal com as seguintes opções de filtragem:

![[botaoFiltros.png]]

![[telaConsultarSaidasFiltros.png]]

- **Situação**:
    
    - Não iniciada
        
    - Iniciada
        
- **Cliente**:
    
    - Tipo de pesquisa: Código do Cliente, Descrição ou ID
        
    - Campo para informar o valor conforme o tipo selecionado
        
- **Número do pedido**
    
- **ID da saída**
    
- **Data de faturamento**:
    
    - De: data inicial
        
    - Até: data final

---

### Tarefas - Saídas

Nesta tela, o usuário tem acesso à listagem de **todas as tarefas de saídas**, bem como às informações detalhadas relacionadas a cada uma delas. A tabela apresenta, entre outros, os seguintes dados:

![[consultarTarefasSaidas.png]]

![[telaConsultarTarefasSaidas.png]]

- **Status da Tarefa**: indica a situação atual da tarefa, podendo ser:
    
    - Pendente
        
    - Iniciada
        
    - Pausada
        
    - Separada
        
- **Cliente**
    
- **Responsável**
    
- **Pré-fatura**
    
- **Faturamento**
    
- **Incluída em**: data e hora de inclusão da tarefa
    
- **Iniciada em**: data e hora de início da tarefa
    
- **Concluída em**: data e hora de conclusão da tarefa
    
- **Observação**
    

Além da visualização das informações, o usuário pode executar diversas ações sobre as tarefas, de acordo com o status e as permissões disponíveis.

- **Detalhes**: permite visualizar as informações detalhadas da tarefa selecionada.
	
	![[telaConsultarTarefasSaidasDetalhes.png]]
	
- **Retornar Tarefa para Pendente**: disponível apenas em alguns casos, permite que uma tarefa com status **Separada** seja retornada para **Pendente**, possibilitando o refazimento do processo.
	
	![[botaoRetornarTarefa.png]]
	
- **Excluir Tarefa**: exibida apenas em situações específicas, permite a exclusão da tarefa.
	
	![[botaoExcluir.png]]
	
- **Menu de Ações (ícone de três pontos)**: ao clicar, são exibidas as seguintes opções:
	
	![[telaConsultarTarefasSaidasAçoes.png]]
	
    - **Imprimir Relatório Completo**: abre uma nova aba com o relatório completo da tarefa, pronto para impressão.
        
    - **Imprimir Relatório Simplificado**: abre uma nova aba com um relatório simplificado da tarefa, pronto para impressão.
        
    - **Editar**: permite a edição das informações da tarefa.
		
		![[telaConsultarTarefasSaidasAçoesEditar.png]]
		
        - Nessa opção, são exibidos todos os produtos vinculados à tarefa.
            
        - É possível ativar ou desativar a **leitura individual**, desde que o produto **ainda não tenha sido separado**.
            
        - Caso o produto já tenha sido separado, o **único campo disponível para edição** será o campo de **Observação**.
            

No canto superior da tela, está disponível uma **barra de pesquisa por pré-fatura**, facilitando a localização rápida das tarefas.

![[pesquisaPrefatura.png]]

Ao lado da pesquisa, o botão **Filtros** permite refinar os resultados exibidos. Os filtros disponíveis são:
![[botaoFiltros.png]]

![[filtrosTarefasSaidas.png]]

- **Situação**:
    
    - Pendente
        
    - Iniciada
        
    - Pausada
        
- **Responsável**:
    
    - Tipo de pesquisa: ID, Nome, E-mail ou Crachá
        
    - Campo para informar o valor de acordo com o tipo selecionado
        
- **Cliente**:
    
    - Tipo de pesquisa: Código do Cliente, Descrição ou ID
        
    - Campo para informar o valor correspondente
        
- **ID da Tarefa**
    
- **Incluída em**:
    
    - De: data inicial
        
    - Até: data final
        
- **Iniciada em**:
    
    - De: data inicial
        
    - Até: data final

---

### Tarefas de Transferência

O objetivo desta tela é permitir a **transferência de produtos entre locais**, por meio da criação e gerenciamento de **tarefas de transferência**.

![[consultarTarefasDeTransferencia.png]]

![[telaConsultarTransferencia.png]]

Nesta tela, o usuário pode **cadastrar novas tarefas** e acompanhar as tarefas já existentes, visualizando suas informações e status.

Para criar uma nova tarefa, o usuário deve clicar no botão **“Nova Tarefa”**. Ao acionar essa opção, é aberta uma tela onde o usuário deve informar os dados necessários para a transferência:

![[telaConsultarTransferenciaNovaTarefa.png]]

- **Identificar Produto**: permite identificar o produto por meio da leitura de **QR Code** ou pela **informação manual do código**.
    
- **Quantidade**: campo destinado a informar a quantidade do produto a ser transferido.
    
- **Sugestão Origem**:
    
    - Exibe **nome e ID** do local de origem.
        
    - Possui campo de pesquisa e botão para localizar o endereço de origem.
        
- **Sugestão Destino**:
    
    - Exibe **nome e ID** do local de destino.
        
    - Possui campo de pesquisa e botão para localizar o endereço de destino.
        
- **Adicionar**: botão responsável por adicionar o item à tarefa de transferência.
    

Após clicar em **Adicionar**, a tarefa é gerada e exibida logo ao lado em forma de linha. A partir desse momento, ficam disponíveis as seguintes ações:

![[telaConsultarTransferenciaNovaTarefaAdicionar.png]]

- **Lixeira**: remove o item adicionado, excluindo-o da tarefa.
    
- **Continuar**: ao clicar, é aberto um modal para **confirmar a nova tarefa**.
    

Ao selecionar a opção **Continuar**, é exibido o modal **“Confirmar Nova Tarefa”**, no qual o usuário deve preencher as seguintes informações:

![[telaConsultarTransferenciaNovaTarefaAdicionarConfirmar.png]]

- **Equipe**: select com as equipes previamente cadastradas no sistema.
    
- **Responsável**: definição da pessoa responsável pela execução da tarefa.
    
- **Observação**: campo para inserir observações adicionais relacionadas à tarefa.
    
- **Confirmar**: botão que finaliza e confirma a criação da nova tarefa de transferência.
    

Na tela principal, todas as **tarefas de transferência** são listadas, permitindo ao usuário visualizar suas informações e o **status atual** de cada tarefa.

Ao lado de cada tarefa listada, existe o **botão de três pontos**, que disponibiliza as seguintes ações:

![[telaConsultarTransferenciaAçoes.png]]

- **Alterar**: retorna para a tela de criação da tarefa, permitindo que o usuário realize as alterações necessárias.
    
- **Cancelar**: cancela a tarefa de transferência selecionada.

Ainda nessa tela, está disponível o botão **Filtros**, que ao ser acionado abre um conjunto de campos que permitem refinar a listagem das tarefas de transferência conforme a necessidade do usuário. Os filtros disponíveis são:

![[botaoFiltros.png]]

![[telaConsultarTransferenciaFiltros.png]]

- **Situação**: permite filtrar as tarefas pelos status _Pendente_, _Iniciada_, _Concluída_ ou _Cancelada_.
    
- **Produto**: possibilita a pesquisa selecionando o tipo de identificação desejado (_Cod. Ref._, _Descrição_, _Derivação_, _Cod. Produto_, _Código de Barras_ ou _ID_) e informando o valor correspondente no campo de busca.
    
- **Equipe**: permite filtrar as tarefas pela equipe responsável, podendo escolher a pesquisa por _ID_ ou _Descrição_.
    
- **Criado por**: possibilita localizar tarefas a partir do usuário que as criou, selecionando o tipo de pesquisa (_ID_, _Nome_, _E-mail_ ou _Crachá_) e informando o valor conforme a opção escolhida.
    
- **Responsável**: permite filtrar pelo responsável pela execução da tarefa, utilizando os critérios de _ID_, _Nome_, _E-mail_ ou _Crachá_.
    
- **ID da tarefa**: campo destinado à busca direta de uma tarefa específica pelo seu identificador.

---

### Endereços

A aba **Endereços** é utilizada para a consulta dos **endereços físicos de armazenagem** do Almoxarifado. Ela permite ao usuário visualizar como os produtos estão organizados dentro do estoque, facilitando a localização dos itens e o controle do espaço físico.

![[consultarEndereços2.png]]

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

---

### Produtos

A tela de **Produtos** permite visualizar todos os produtos cadastrados no sistema. Nela, o usuário consegue acessar as informações completas de cada produto, incluindo **origem**, **unidade** e a **última sincronização realizada com o ERP**.

![[consultarProdutos2.png]]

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

---

### Usuários

A tela de **Usuários** permite visualizar todos os usuários cadastrados no sistema. Nela, é possível consultar informações como **ID**, **Usuário**, **Crachá** e **Nível de Acesso**, facilitando a gestão de permissões e acessos aos setores do WMS.

![[consultarUsuarios2.png]]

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

---

### Equipes

A rotina de **Equipes** tem como objetivo organizar os colaboradores em grupos de trabalho, facilitando a distribuição e a gestão das tarefas operacionais dentro do sistema.

![[consultarEquipes.png]]

![[telaConsultarEquipes.png]]

Nessa tela, o usuário visualiza a listagem de todas as equipes cadastradas. A tabela de exibição contém as seguintes colunas:

- **ID:** Identificador único da equipe.
    
- **Descrição:** Nome ou identificação da equipe.
    
- **Padrão:** Indica se a equipe é a definida como padrão (Sim ou Não).
    
- **Usuários:** Lista todos os usuários vinculados àquela equipe.
    
- **Ações:** Botões para gerenciamento da equipe.
    

Localizado acima da tabela, o botão **Nova Equipe** abre um modal para o cadastro de um novo grupo. Os campos disponíveis são:

![[telaConsultarEquipesNovaEquipe.png]]

- **Descrição:** Nome descritivo da equipe.
    
- **Usuários:** Campo para alocação de membros. O funcionamento baseia-se em um sistema de busca dupla: do lado esquerdo, seleciona-se o tipo de pesquisa (**ID, Nome, E-mail ou Crachá**) e, do lado direito, informa-se o valor correspondente.
    
- **Equipe Padrão:** Opção para definir se esta será uma equipe padrão no sistema (Sim ou Não).
    
- **Salvar:** Botão utilizado para efetivar o cadastro e salvar as informações.
    

Ao lado direito de cada registro na tabela, estão disponíveis três ações principais:

- **Ordenação de Endereços:** Permite que cada equipe personalize a sequência de endereços de acordo com a proximidade logística.
	
	![[telaConsultarEquipesAçoes.png]]
	
    - Ao clicar, o usuário é direcionado para uma tela com a visibilidade dos [[#Endereços|endereços]] cadastrados.
		
		![[telaConsultarEquipesAçoesOrdenarEndereços.png]]
		
    - A ordenação é feita de forma intuitiva: basta segurar o agrupador de endereço (ex: Prateleira 01) e arrastá-lo para a posição desejada.
        
    - **Novo Agrupador:** Botão que abre um modal para criar uma nova categoria de agrupamento, informando o nome e salvando.
		
		![[telaConsultarEquipesAçoesOrdenarEndereçosNovoAgrupador.png]]
		
    - Também é possível excluir agrupadores existentes nesta tela.
        
- **Editar:** Abre o modal de edição, permitindo alterar qualquer informação (descrição, usuários vinculados ou status de equipe padrão) que tenha sido configurada anteriormente.
	
	![[telaConsultarEquipesAçoesEditarEquipe.png]]
	
- **Excluir:** Remove a equipe selecionada do sistema.
    

No canto superior direito da tela, existe um campo de filtro para facilitar a localização de equipes específicas. O funcionamento segue o padrão de busca do sistema:

![[filtroEquipes.png]]

- O usuário deve selecionar o tipo de filtro (**ID ou Descrição**).
    
- No campo ao lado, insere-se o valor a ser pesquisado para refinar a listagem na tabela.

---

### Clientes

A tela de **Clientes** exibe a listagem de todos os clientes cadastrados no sistema, cujos dados são integrados diretamente do ERP. Esta rotina permite a gestão e vinculação dos clientes às equipes operacionais.

![[consultarClientes.png]]

![[telaConsultarClientes.png]]

A visualização dos dados é organizada em duas abas principais, que possuem estruturas idênticas, diferenciando-se apenas pelo status do registro:

- **Ativo/Parcial:** Exibe os clientes que estão com cadastro ativo ou em situação parcial de operação.
    
- **Inativos:** Exibe os clientes que foram desativados no sistema.
    

A tabela de listagem apresenta as seguintes colunas para identificação:

- **ID:** Identificador interno do sistema.
    
- **Cod.Cli.:** Código de identificação do cliente proveniente do ERP.
    
- **Descrição:** Nome ou Razão Social do cliente.
    
- **Equipe:** Indica a [[#Equipes|equipe]] responsável pelo atendimento ou gestão deste cliente.
    
- **Situação:** Status atual do cadastro.
    

**Ações Disponíveis**

Ao lado direito de cada registro na tabela, o usuário possui as seguintes opções:

![[telaConsultarClientesAçoes.png]]

- **Editar:** Ao clicar nesta ação, o sistema abre um modal que permite ao usuário alterar a descrição do cliente e definir qual [[#Equipes|equipe]] será a responsável por ele.
	
	![[telaConsultarClientesAçoesEditarCliente.png]]
	
- **Excluir:** Permite a remoção do cliente selecionado da base de dados.
    

**Filtros de Pesquisa**

Para facilitar a localização de registros específicos, a tela conta com uma barra de pesquisa na parte superior. O funcionamento segue o padrão de busca do sistema:

- O usuário deve selecionar o tipo de filtro desejado (**ID, Cod. Cli. ou Descrição**).
    
- No campo ao lado, insere-se o valor correspondente para realizar o refinamento da busca na tabela.

---

### Embalagens

A rotina de **Embalagens** é destinada ao gerenciamento das formas de acondicionamento de produtos utilizadas no sistema. Através desta tela, o usuário pode visualizar e editar as características das embalagens que são integradas a partir do ERP.

![[consultarEmbalagens.png]]

![[telaConsultarEmbalagens.png]]

A tabela principal exibe a listagem de todas as embalagens cadastradas com as seguintes colunas:

- **ID:** Identificador interno da embalagem no sistema.
    
- **Descrição:** Nome ou detalhamento descritivo da embalagem.
    
- **Tipo:** Classificação atual da embalagem (Armazenagem ou Expedição).
    
- **Cod. Emb.:** Código de identificação técnica da embalagem.
    

**Ações Disponíveis**

Ao lado direito de cada registro, está disponível a seguinte ação:

![[telaConsultarEmbalagensAçoes.png]]

- **Editar:** Ao clicar neste botão, o sistema abre um modal contendo os dados da embalagem provenientes do ERP. Nesta tela, o usuário tem a permissão para alterar manualmente a **Descrição** e o **Tipo**, definindo se a embalagem será utilizada para processos de **Armazenagem** ou **Expedição**.
	
	![[telaConsultarEmbalagensAçoesEditarEmbalagem.png]]
	

**Filtros de Pesquisa**

Para facilitar a localização e organização das embalagens, a tela possui um sistema de busca na parte superior que permite filtrar os resultados pelos seguintes critérios:

![[filtroEquipes.png]]

- **ID**
    
- **Descrição**
    
- **Tipo**
    
- **Cod. Emb.**
    

O usuário deve selecionar a opção desejada no seletor de filtros e informar o valor correspondente no campo de busca para atualizar a listagem na tabela.

---

## Gerenciar

### Transferência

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

---

### Ajuste de Estoque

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

---

### Embalagem Para Expedição

Esta tela tem como objetivo o gerenciamento das embalagens destinadas ao processo de saída de mercadorias. Nela, o usuário visualiza e controla o status das embalagens que serão expedidas, permitindo o acompanhamento desde a criação até a finalização do processo.

![[gerenciarEmbalagemParaExpediçao.png]]

![[telaGerenciarEmbalagemParaExpediçao.png]]

A tabela de listagem principal apresenta as seguintes colunas:

- **ID:** Identificador único da operação de embalagem.
    
- **Pré-fatura:** Número da pré-fatura associada.
    
- **Clientes:** Nome ou identificação do cliente destinatário.
    
- **Embalagem:** Descrição do tipo de embalagem utilizada.
    
- **Situação:** Status atual do processo (ex: Iniciada, Pausada ou Concluída).
    

**Nova Embalagem**

Localizado acima da tabela, este botão abre um modal para iniciar um novo processo de embalagem. Os campos para preenchimento são:

![[telaGerenciarEmbalagemParaExpediçaoNovaEmbalagem.png]]

- **Equipe:** Seleção da [[#Equipes|equipe]] responsável pela execução.
    
- **Tipo:** Definição do processo entre Expedição ou Separação.
    
- **Embalagem:** Seleção de uma das [[#Embalagens|embalagens]] previamente cadastradas.
    
- **Continuar:** Botão que direciona o usuário para a tela de validação.
    
    - Nesta nova tela, o sistema solicita a **Validar Embalagem Origem**, que pode ser feita via leitura de QR Code ou inserção manual do código.
        
    - Ao validar, o sistema exibe no lado direito as informações técnicas da embalagem, como **Peso** e **Descrição**.
        
    - Estão disponíveis os botões **Pausar** (para interromper temporariamente) e **Finalizar** (para concluir a montagem da embalagem).
        

**Filtros**

Ao clicar no botão **Filtros**, um modal é exibido permitindo o refinamento da listagem através dos seguintes campos:

![[botaoFiltros.png]]

- **Situação:** Filtro por status (Pausada, Iniciada ou Concluída).
    
- **Tipo:** Filtro pelo fluxo (Expedição ou Separação).
    
- **ID da embalagem:** Busca pelo identificador direto.
    
- **Cliente:** Pesquisa baseada em Cod. Cli., Descrição ou ID.
    
- **Incluída em:** Filtro por período, contendo os campos **De** (data inicial) e **Até** (data final).
    

Além do modal de filtros, existe um campo de busca rápida acima da tabela para pesquisar diretamente pelo número da **Pré-fatura**.

![[filtroEmbalagemParaExpediçao.png]]

**Ações da Tabela**

Ao lado direito de cada registro, o usuário possui as seguintes ações:

- **Continuar:** Retoma o processo de embalagem, abrindo a tela de **Validar Embalagem Origem**.
	
	![[telaGerenciarEmbalagemParaExpediçaoContinuar.png]]
	
    - Além dos campos de validação e botões de **Pausar/Finalizar**, esta tela exibe abaixo a listagem detalhada dos produtos contidos na embalagem.
        
    - Para cada item, são mostradas informações como: Produto, Quantidade, **Cod. Ref.**, **OP**, **Num. Ped.** e **Seq. Pes.**.
        
- **Imprimir Relatório Completo:** Ação disponível no menu de três pontos que gera um relatório detalhado com todas as informações da embalagem e itens.
    
- **Imprimir Relatório Resumido:** Ação disponível no menu de três pontos que gera um relatório simplificado para conferência rápida.

---

# Conferência

O módulo de **Conferência** é responsável pela **conferência de entrada de mercadorias**, realizada de forma **cega**, ou seja, sem que o operador tenha acesso prévio às quantidades esperadas.  

A conferência é feita com base na **Nota Fiscal (NF)**, garantindo maior confiabilidade, redução de erros e maior controle sobre os itens que ingressam no estoque.

## Dashboard

A tela de **Dashboard** da Expedição permite ao usuário visualizar os gráficos relacionados à **carga de trabalho** e ao **tempo de execução** das atividades de separação de pedidos.

Nessa tela, as informações são organizadas em duas abas principais.

- **Carga de Trabalho**: nessa aba, o gráfico apresenta a quantidade, em **KGs**, de produtos que **precisam ser separados** e os que **já foram separados**, permitindo uma visão clara do andamento das separações.
    
    No canto direito da tela, estão disponíveis opções de ordenação e filtros para refinar a visualização dos dados. A ordenação é feita através de um campo _select_ com as seguintes opções:
    
    - Nome (crescente)
        
    - Nome (decrescente)
        
    - Para separar (crescente)
        
    - Para separar (decrescente)
        
    - Separado (crescente)
        
    - Separado (decrescente)
        
    - Diferença (crescente)
        
    - Diferença (decrescente)
        
    
    Ao lado do campo de ordenação, está disponível o botão **Filtros**, que ao ser acionado exibe opções adicionais para refinar os dados apresentados no gráfico:
    
    - **Situação**:
        
        - Pendente
            
        - Iniciada
            
        - Pausada
            
    - **Data de faturamento**:
        
        - De: data inicial
            
        - Até: data final
            
    - **Incluída em**:
        
        - De: data inicial
            
        - Até: data final
            
    - **Iniciada em**:
        
        - De: data inicial
            
        - Até: data final
            
    
    Esses filtros permitem ao usuário analisar as informações de forma mais precisa, de acordo com o período e o estado das atividades.
    
- **Tempo de Execução**: nessa aba, são exibidos gráficos relacionados ao **tempo de execução das separações**, organizados por **Separador**. As informações apresentadas incluem:
    
    - Horas trabalhadas
        
    - Quantidade de itens
        
    - Quantidade separada em KGs
        
    - Quantidade restante para separação em KGs
        
    
    No lado direito da tela, está disponível o botão **Filtros**, que ao ser clicado abre um modal com as seguintes opções de filtragem:
    
    - **Situação**: Pendente, Iniciada, Pausada, Separada ou Concluída
        
    - **Responsável**: o usuário deve selecionar o tipo de pesquisa (ID, Nome, E-mail ou Crachá) e informar o valor correspondente
        
    - **Cliente**: o usuário deve selecionar o tipo de pesquisa (Código do Cliente, Descrição ou ID) e informar o valor correspondente
        
    - **Data**: data para filtragem das informações

---

## Consultar

## Usuários

A tela de **Usuários** permite visualizar todos os usuários cadastrados no sistema. Nela, é possível consultar informações como **ID**, **Usuário**, **Crachá** e **Nível de Acesso**, facilitando a gestão de permissões e acessos aos setores do WMS.

![[consultarUsuarios3.png]]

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

---

## Notas Fiscais

A tela de **Notas Fiscais** é o ponto central do módulo de Conferência, permitindo ao usuário gerenciar a entrada de mercadorias, validar documentos fiscais e vincular as Ordens de Compra (OC) correspondentes.

![[consultarNotasFiscais.png]]

![[telaConsultarNotasFiscais.png]]

A tabela principal apresenta as seguintes colunas para controle:

- **Fornecedor:** Exibe o nome da empresa, o CNPJ e o número da nota fiscal vinculada.
    
- **Data Emissão:** Data em que o documento fiscal foi emitido.
    
- **Situação da OC:** Status do vínculo com a Ordem de Compra.
    
- **Situação da Conferência:** Indica o progresso da conferência física (Ex: Pendente, Com Divergência, etc.).
    
- **Situação da Nota:** Status geral do processamento da nota no sistema.
    

**Liberar Nota Fiscal**

Localizado ao lado do título da página, este botão inicia o processo de entrada de um novo documento no fluxo de conferência:

![[telaConsultarNotasFiscaisLiberarNotaFiscal.png]]

- Ao clicar, abre-se um modal solicitando a **Chave da Nota Fiscal**.
    
- **Validar:** Botão para processar a chave informada e prosseguir.
    
- **Limpar:** Remove os dados digitados no campo da chave.
    
- Após a validação, o sistema permite clicar em **Trocar** (para corrigir o documento) ou efetivar a entrada clicando em **Liberar Nota Fiscal**.
    

**Ações Disponíveis**

Ao clicar no menu de três pontinhos ao lado de cada nota, o usuário tem acesso às seguintes funcionalidades:

![[telaConsultarNotasFiscaisAçoes.png]]

- **Vincular OC:** Direciona para uma tela detalhada onde é possível visualizar os dados do fornecedor, nota fiscal e observações. Nesta tela, o usuário pode realizar as seguintes operações:
	
	![[telaConsultarNotasFiscaisAçoesVincularOC.png]]
	
    - **Informar Divergência:** Abre um modal para alterar o status da nota para "Com Divergência". Esta ação é irreversível, permite a inserção de uma observação e pode ser aplicada à nota como um todo ou a itens específicos (exibindo detalhes do produto em questão).
        
    - **Negar:** Abre um modal de confirmação para rejeitar a nota fiscal. Esta ação não pode ser desfeita e exige uma observação antes de confirmar.
        
    - **Liberar:** Abre um modal de confirmação para validar e liberar a nota fiscal para os próximos passos do fluxo.
        
    - **Vincular Itens:** Permite associar os produtos da nota às suas respectivas OCs.
        
    - **Busca de OCs:** O usuário pode localizar Ordens de Compra filtrando por **Descrição do Produto, Nº OC, Nome do Fornecedor ou CNPJ**.
        
    - **Abrir todas:** Botão que expande todas as ordens de compra listadas para visualização rápida.
        
- **Detalhes:** Exibe um modal completo com os dados da nota fiscal e a listagem de produtos. Possui uma aba de **Histórico**, que registra cronologicamente todas as movimentações (Data/Hora, Usuário e Observação).
	
	![[telaConsultarNotasFiscaisAçoesDetalhes.png]]
	
	![[telaConsultarNotasFiscaisAçoesDetalhesHistorico.png]]
	
- **Negar:** Atalho direto para o modal de negação da nota fiscal (mesmo funcionamento descrito na tela de vínculo), exigindo confirmação e observação.
    

**Filtros de Pesquisa**

Para gestão da listagem, o sistema oferece um campo de busca rápida por **Chave da Nota** e um botão de **Filtros** avançados que contempla:

![[botaoFiltros.png]]

![[filtroNotasFiscais.png]]

- **Fornecedor:** Pesquisa por CNPJ, Nome ou ID.
    
- **Situação da Nota:** Seleção entre Pendente, Liberada, Negada e/ou Concluída.
    
- **Situação da OC:** Seleção entre Pendente, Automática, Validado e/ou Com Divergência.
    
- **Situação da Conferência:** Seleção entre Pendente, Sem Divergência e/ou Com Divergência.
    
- **Data de Emissão:** Filtro por período através dos campos **De** e **Até**.
    
- **Itens adicionais em aberto:** Chave (Switch) para filtrar apenas notas que possuam pendências de itens.