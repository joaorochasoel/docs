# Sumário

- **[[#1. Visão geral do Sistema]]**
- **[[#2. Estrutura]]**
	- [[#2.1 Sistema]]
	- [[#2.2 Rotina]]
	- [[#2.3 Ação]]
	- [[#2.4 Menu]]
	- [[#2.5 Grupo]]
	- [[#2.6 Usuário]]
	- [[#2.7 Licença]]
- **[[#3. Único]]**
	- ***[[#3.1 Cadastros]]***
		- [[#3.1.1 Unidade de Medida]]
		- [[#3.1.2 Marca]]
		- [[#3.1.3 Modelo]]
		- [[#3.1.4 Cor]]
	- ***[[#3.2 Endereçamento]]***
		- [[#3.2.1 País]]
		- [[#3.2.2 Estado]]
		- [[#3.2.3 Cidade]]
		- [[#3.2.4 Bairro]]
		- [[#3.2.5 Tipo de Logradouro]]
		- [[#3.2.6 Logradouro]]
		- [[#3.2.7 Coordenada]]
		- [[#3.2.8 Região]]
	- ***[[#3.3 Pessoas]]***
		- [[#3.3.1 Pessoa]]
		- [[#3.3.2 Representante]]
		- [[#3.3.3 Pessoa x Endereço]]
	- ***[[#3.4 Gestão de Filiais]]***
		- [[#3.4.1 Empresa]]
		- [[#3.4.2 Filial]]
		- [[#3.4.3 Usuários por Filial]]
		- [[#3.4.4 Filiais por Usuário]]
	- ***[[#3.5 Transporte]]***
		- [[#3.5.1 Via Transporte]]
		- [[#3.5.2 Transportadora]]
		- [[#3.5.3 Tipo de Carroceria]]
		- [[#3.5.4 Veículo]]
		- [[#3.5.5 Motorista]]
		- [[#3.5.6 Container]]
		- [[#3.5.7 Porto]]
		- [[#3.5.8 Aeroporto]]
	- ***[[#3.6 Parâmetros Fiscais]]***
		- [[#3.6.1 Classificação Fiscal]]
		- [[#3.6.2 Série da Nota]]
	- ***[[#3.7 Finanças]]***
		- [[#3.7.1 Moeda]]
		- [[#3.7.2 Moeda x Valor]]
		- [[#3.7.3 Forma Pagamento]]
		- [[#3.7.4 Condição Pagamento]]
	- [[#==3.8 Modelo de Planos==]]
		- [[#==3.8.1 Modelo de Planos==]]
	- [[#==3.9 Estrutura de Produtos==]]
		- [[#==3.9.1 Estrutura de Produto==]]
		- [[#==3.9.2 Produto==]]
		- [[#==3.9.3 Embalagem==]]
		- [[#==3.9.4 Tags==]]
		- [[#==3.9.5 Categorias de Tag==]]
	- [[#==3.10 Estrutura de Negócio==]]
- **[[#4. Leite]]**
	- ***[[#4.1 Produtores]]***
		- [[#4.1.1 Rotas]]
		- [[#4.1.2 Propriedade]]
		- [[#4.1.3 Grupo de Produtores]]
		- [[#4.1.4 Produtor]]
		- [[#4.1.5 Notas]]
	- ***[[#4.2 Coletas]]***
		- [[#4.2.1 Carga]]
		- [[#4.2.2 Coleta]]
		- [[#4.2.3 Frasco]]
		- [[#4.2.4 Pesagem]]
		- [[#4.2.5 Descarga]]
		- [[#4.2.6 Carga Análise]]
	- ***[[#4.3 Análises]]***
		- [[#4.3.1 Item]]
		- [[#4.3.2 Tipo]]
		- [[#4.3.3 Análise]]
	- ***[[#4.4 Fechamento]]***
		- [[#4.4.1 Títulos]]
		- [[#4.4.2 Parâmetros]]
			- [[#4.4.2.1 Proventos]]
			- [[#4.4.2.2 Tipos de Fechamento]]
			- [[#4.4.2.3 Faixa de Valor]]
		- [[#4.4.3 Folha]]
			- [[#4.4.3.1 Processar]]
			- [[#4.4.3.2 Lançamentos]]
			- [[#4.4.3.3 Notas Fiscais]]
			- [[#4.4.3.4 Acerto Financeiro]]
			- [[#4.4.3.5 Imprimir]]
- **[[#5. Recursos]]**
	- ***[[#5.1 API]]***
		- [[#5.1.1 Provedor]]
		- [[#5.1.2 Serviço]]
	- ***[[#5.2 Regras de Negócio]]***
		- [[#5.2.1 Regra]]
		- [[#5.2.2 Associar Rotina]]
		- [[#5.2.3 Execuções]]
	- ***[[#5.3 E-mail]]***
		- [[#5.3.1 Enviar E-mail]]
		- [[#5.3.2 Configuração]]
	- ***[[#5.4 Personalização de Dados]]***
		- [[#5.4.1 Grupo de Dados]]
		- [[#5.4.2 Rotina x Grupo de Dados]]
		- [[#5.4.3 Item de Grupo de Dados]]
	- ***[[#5.5 Arquivos]]***
		- [[#5.5.1 Provedores]]
		- [[#5.5.2 Campos]]
	- ***[[#5.6 Integração]]***
		- [[#5.6.1 Sistema Integração]]
		- [[#5.6.2 Chaveamento]]
	- ***[[#5.7 Processos Automáticos]]***
		- [[#5.7.1 Processo Automático]]
- **[[#6. Dicionário de Dados]]**

---

# 1. Visão geral do Sistema

O sistema tem como objetivo organizar toda a rotina de produção, extração, coleta e análise do leite. Seu propósito é centralizar e facilitar esses processos, tornando-os mais ágeis, padronizados e organizados. Ele é composto por diversas rotinas que se complementam entre si, funcionando de forma integrada para atender ao fluxo completo das operações.

Na tela inicial, após realizar o login no sistema, o usuário visualizará a barra lateral, onde estarão disponíveis todas as rotinas e funcionalidades acessíveis conforme seu perfil de permissão. Para acessar uma rotina, basta clicar sobre o menu correspondente, que será expandido e exibirá as opções disponíveis.

 ![[assets/Imagens Languiru/menu.png]]

Em todas as telas, a visualização padrão é composta por uma grid (tabela) que apresenta as informações correspondentes a cada rotina, juntamente com os botões de ação disponíveis. Existem botões que estão presentes na maioria das telas, sendo eles: **Cadastrar**, **Editar**, **Excluir** e **Visualizar**. Além desses, também há botões voltados à filtragem e manipulação dos dados exibidos na tabela, como **Filtros**, **Aplicar Filtros**, **Limpar**, **Adicionar** e o botão de lixeira.

Nem todas as rotinas e telas descritas neste documento estão disponíveis para todos os usuários. Algumas funcionalidades são exibidas apenas para usuários com as permissões de acesso configuradas no sistema.

A seguir, está a descrição da funcionalidade de cada botão:

![[botoesCadastrarEditarExcluirVisualizar.png]]

![[botoesFiltros.png]]

![[botaoLixeira.png]]

- **Cadastrar**: utilizado para realizar o cadastro de um novo item relacionado à rotina acessada. Geralmente após cadastrar um item novo é necessário **Salvar** antes de sair da página.
    
- **Editar**: permite alterar as informações de um item já cadastrado na rotina.
    
- **Excluir**: utilizado para remover um item cadastrado na rotina.
    
- **Visualizar**: permite consultar os detalhes e informações de um item cadastrado, sem a possibilidade de edição.
    
- **Filtros**: ao ser acionado, exibe as opções de filtragem disponíveis para a rotina. Cada rotina possui seus próprios filtros, que variam conforme as colunas exibidas na tabela.
    
- **Aplicar Filtros**: aplica os filtros selecionados, atualizando os dados exibidos na tabela.
	
    - Caso o botão seja acionado sem nenhum filtro definido, a tabela será atualizada exibindo todas as informações disponíveis.
    
- **Limpar**: limpa todos os campos de filtros.
	
- **Adicionar**: adiciona mais um filtro.
	
- **Lixeira**: remove o filtro escolhido.

---

# 2. Estrutura

![[menuEstrutura.png]]

## 2.1 Sistema

Esta rotina exibe as informações do menu em nível de sistema, representando os módulos disponíveis no sistema. Nela, o usuário pode visualizar uma tabela contendo todos os módulos cadastrados.

![[menuEstruturaSistema.png]]

O usuário pode selecionar um módulo e realizar apenas a ação de **Visualizar**. Na tela de visualização, são apresentadas as seguintes informações: **Nome**, **Descrição**, **Ativo** e **Ordem**.

![[telaSistema.png]]

---

## 2.2 Rotina

Essa tela contém todas as rotinas cadastradas no sistema. Nela, o usuário pode visualizar uma tabela com as rotinas existentes e selecionar uma delas para realizar a ação de **Visualizar**.

![[menuEstruturaRotina.png]]

![[botaoVisualizar.png]]

Ao visualizar uma rotina, são exibidas diversas informações relacionadas à sua configuração e funcionamento no sistema, incluindo:

- [[#2.1 Sistema|Sistema]]: indica em qual módulo do sistema a rotina está associada.
    
- **Nome**: representa o nome atribuído à rotina.
    
- **Prefixo**: utilizado como uma identificação auxiliar da rotina, facilitando seu entendimento e organização.
    
- **Slug**: identificador único da rotina, geralmente utilizado para referência interna, URLs ou controle de rotas no sistema.
    
- **Model**: indica o caminho onde está localizado o _model_ correspondente à rotina.
    
- **Controller**: indica o caminho onde está localizado o _controller_ responsável pela rotina.
    
- **Tipo**: utilizado para identificar o tipo da rotina dentro do sistema.
    
- **Personalizável**: indica se a rotina permite ou não personalizações como por exemplo adição de campos extras.
    
- **Estrutura de Negócio**: Rotinas que utilizam **hierarquia** devem informar o uso de estrutura de negócio e definir qual estrutura será aplicada, permitindo a configuração adequada da hierarquia.
    
- [[#2.3 Ação|Ações]]: apresenta uma tabela contendo todas as ações disponíveis para essa rotina.

---

## 2.3 Ação

Essa tela apresenta todas as ações disponíveis em todo o sistema. Assim como nas rotinas anteriores, o usuário pode apenas selecionar uma ação e realizar a ação de **Visualizar**.

![[menuEstruturaAcao.png]]

![[botaoVisualizar.png]]

Ao visualizar uma ação, são exibidas as seguintes informações:

- **Nome**: utilizado para identificar e descrever a finalidade da ação.
    
- **Slug**: identificador utilizado para nomeação interna da ação.
    
- **Método**: indica o método HTTP utilizado pela requisição (GET, POST, PUT, DELETE, PATCH, entre outros).
    
- **Método Controller**: informa o método executado no _controller_ responsável pela ação.
    
- **Cor**: utilizada apenas para fins de identificação visual.
    
- **Ícone**: utilizado para identificação visual e apoio à interface do usuário (UI).
    
- **Tipo**: define o tipo da ação dentro do sistema.

---

## 2.4 Menu

Essa rotina representa a hierarquia do menu do sistema, sendo responsável pela ligação entre os módulos do sistema e as rotinas disponíveis. Por meio dessa tela, é possível **Cadastrar**, **Editar** e **Visualizar** menus, sejam eles novos ou já existentes.

![[menuEstruturaMenu.png]]

![[botoesCadastrarEditarVisualizar.png]]

Os campos disponíveis para visualização e edição são:

- **Nome**: nome atribuído ao menu.
    
- **Rota**: indica a rota do sistema à qual o menu está associado.
    
- **Ícone**: utilizado para identificação visual e apoio à interface do usuário (UI).
    
- **Ordem**: define a ordem de exibição do menu.
    
- **Slug**: identificador do menu, utilizado para referência interna.
    
- **Pai**: indica o menu pai no qual este menu está inserido, permitindo a criação de hierarquias.
    
- [[#2.2 Rotina|Rotina]]: define a rotina associada ao menu.
    
- [[#2.3 Ação|Ações]]: define a ação executada ao acessar o menu.
    
- [[#2.1 Sistema|Sistema]]: indica a qual módulo do sistema o menu pertence.

---

## 2.5 Grupo

Essa rotina representa os grupos de [[#2.6 Usuário|usuários]] do sistema, funcionando de forma semelhante a _roles_, permitindo a definição de permissões para um conjunto de usuários, sem a necessidade de configurá-las individualmente.

![[assets/Imagens Languiru/menuEstruturaGrupo.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir**, **Visualizar** e **Permissão**.

![[botoesCadastrarEditarExcluirVisualizar.png]]

![[botaoPermissao.png]]

Nas telas de cadastro, edição e visualização, estão disponíveis os seguintes campos:

- **Nome**: nome atribuído ao grupo de usuários.
    
- **Situação**: indica se o grupo está ativo ou inativo no sistema.

Na opção **Permissão**, é exibida uma tela contendo todas as rotinas disponíveis no sistema, cada uma acompanhada de uma caixa de seleção (_checkbox_). Nessa tela, é possível definir quais rotinas o grupo de usuários terá permissão para visualizar e utilizar no sistema. Para avançar nas permissões e realizar configurações mais específicas, o usuário deve clicar nas setas disponíveis para expandir os nós da estrutura, funcionando de forma semelhante a pastas. Dessa forma, é possível navegar pelos níveis hierárquicos e selecionar permissões mais detalhadas conforme a necessidade.

## 2.6 Usuário

Essa tela reúne todos os usuários cadastrados no sistema, que podem acessar e utilizar as funcionalidades de acordo com as permissões específicas atribuídas a cada um.

![[assets/Imagens Languiru/menuEstruturaUsuario.png]]

Nessa rotina, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir**, **Visualizar**, **Ativar/Inativar**, **Permissão** e **Alterar Senha**.

![[botoesCadastrarEditarExcluirVisualizar.png]]

![[botaoAtivarInativar.png]]

![[botaoPermissao.png]]

Nas telas de cadastro, edição e visualização do usuário, são apresentadas as seguintes informações:

- [[#3.3.1 Pessoa|Pessoa]]: refere-se ao cadastro de pessoa vinculado ao usuário, que será detalhado posteriormente na rotina de cadastros.
    
- **Nome**: nome atribuído ao usuário.
    
- **E-mail**: endereço de e-mail do usuário.
    
- **Senha**: campo utilizado exclusivamente para definição ou alteração da senha do usuário; a senha não é exibida.
    
- [[#2.5 Grupo|Grupos]]: indica os grupos aos quais o usuário pertence, herdando as permissões definidas para cada grupo.

A seguir, estão descritas as funcionalidades dos botões **Ativar/Inativar**, **Permissões** e **Alterar Senha**:

- **Ativar/Inativar**: cada usuário possui uma situação que pode estar definida como **Ativa** ou **Inativa**. Quando a situação estiver **Inativa**, o usuário não poderá acessar o sistema nem utilizar suas funcionalidades.
    
- **Permissões**: funciona de forma semelhante à configuração de permissões dos [[#2.5 Grupo|grupos]], porém aplicada a um usuário específico, em vez de a vários usuários simultaneamente.
    
    - Na opção **Permissão**, é exibida uma tela contendo todas as rotinas disponíveis no sistema, cada uma acompanhada de uma caixa de seleção (_checkbox_). Nessa tela, é possível definir quais rotinas o usuário terá permissão para visualizar e utilizar no sistema.
        
    - Para avançar nas permissões e realizar configurações mais específicas, o usuário deve clicar nas setas disponíveis para expandir os nós da estrutura, funcionando de forma semelhante a pastas. Dessa forma, é possível navegar pelos níveis hierárquicos e selecionar permissões mais detalhadas conforme a necessidade.
    
- **Alterar Senha**: permite a redefinição da senha do usuário, sem exibir a senha atual, garantindo a segurança das credenciais.



---

## 2.7 Licença

Essa rotina tem como objetivo gerenciar a geração de licenças para acesso a uma base específica da empresa. Cada licença possui um _token_ associado, utilizado para autenticação e liberação de acesso.

![[menuEstruturaLicenca.png]]

Nessa tela, é possível realizar as ações de **Editar** e **Visualizar** licenças. Os campos disponíveis nessas telas são:

![[botoesEditarVisualizar.png]]

- **Nome**: nome atribuído à licença.
    
- [[#3.3.1 Pessoa|Pessoa]]: indica a pessoa à qual a licença está vinculada.
    
- **Token**: contém o token associado à licença.
    
- [[#2.1 Sistema|Sistema]]: lista os sistemas aos quais a licença está associada e nos quais ela possui validade.

---
# 3. Único

![[menuUnico.png]]

## 3.1 Cadastros

![[menuUnicoCadastros.png]]

### 3.1.1 Unidade de Medida

Essa rotina é destinada exclusivamente ao cadastro de unidades de medida utilizadas no sistema, como, por exemplo, Quilograma (KG) ou Litro (L).

![[menuUnicoCadastrosUnidadeDeMedida.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** unidades de medida. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Sigla**: sigla que representa a unidade de medida.
    
- **Descrição**: descrição da unidade de medida.
    
- **Regra de Negócio**: campo destinado à definição de regras específicas associadas à unidade de medida, caso existam.

---

### 3.1.2 Marca

Essa rotina é destinada ao cadastro de marcas de [[#3.5.4 Veículo|veículos]] utilizadas no sistema.

![[menuUnicoCadastrosMarca.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** marcas. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: utilizada para informar o nome da marca.
    
- **Situação**: indica se a marca está ativa ou inativa no sistema.

--- 

### 3.1.3 Modelo

Essa rotina é destinada ao cadastro dos modelos de [[#3.5.4 Veículo|veículos]] utilizados no sistema.

![[menuUnicoCadastrosModelo.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** modelos. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: utilizada para informar o nome do modelo.
    
- **Situação**: indica se o modelo está ativo ou inativo no sistema.

---

### 3.1.4 Cor

Essa rotina é destinada ao cadastro de cores utilizadas em funcionalidades de identificação no sistema, podendo também ser aplicadas a [[#3.5.4 Veículo|veículos]].

![[menuUnicoCadastrosCor.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** cores. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Nome**: nome atribuído à cor.
    
- **Cor**: representação visual da cor cadastrada.

---

## 3.2 Endereçamento

![[menuUnicoEnderecamento.png]]

### 3.2.1 País

Essa rotina é destinada ao cadastro de países utilizados no sistema, servindo como base para a organização e hierarquização dos endereços.

![[menuUnicoEnderecamentoPais.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** países. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Nome**: nome do país.
    
- **Sigla ISO 2**: sigla do país conforme o padrão ISO de dois caracteres.
    
- **Sigla ISO 3**: sigla do país conforme o padrão ISO de três caracteres.
    
- **Código para IBGE**: código utilizado pelo IBGE para identificação do país.
    
- **Código para Receita Federal**: código utilizado pela Receita Federal para identificação do país em registros fiscais.
    
- **DDI**: código de Discagem Direta Internacional utilizado para ligações telefônicas.

---

### 3.2.2 Estado

Essa rotina é destinada ao cadastro de estados vinculados a um país, sendo utilizada na composição e organização dos endereços no sistema.

![[menuUnicoEnderecamentoEstado.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** estados. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- [[#3.2.1 País|País]]: indica o país ao qual o estado está vinculado.
    
- **Descrição**: descrição do estado.
    
- **Nome**: nome do estado.
    
- **Sigla**: sigla do estado.
    
- **Código UF**: código da unidade federativa.

---

### 3.2.3 Cidade

Essa rotina é destinada ao cadastro de cidades vinculadas a um estado, sendo utilizada para detalhamento e identificação de endereços no sistema.

![[menuUnicoEnderecamentoCidade.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** cidades. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- [[#3.2.2 Estado|Estado]]: indica o estado ao qual a cidade está vinculada.
    
- **Nome**: nome da cidade.
    
- **Abreviação**: abreviação utilizada para identificar a cidade.
    
- **Controle de CEP**: indica a forma de controle ou validação de CEP associada à cidade.
    
- **CEP**: código de endereçamento postal da cidade.
    
- **Código DNE**: código de identificação da cidade no DNE (Diretório Nacional de Endereços).
    
- **Código do IBGE**: código de identificação da cidade no IBGE.
    
- **Código da Receita Federal**: código utilizado pela Receita Federal para identificação da cidade.
    
- **Código da SINPAS**: código de identificação da cidade no sistema SINPAS.

---

### 3.2.4 Bairro

Essa rotina é destinada ao cadastro de bairros vinculados a uma cidade, permitindo uma organização mais detalhada dos endereços utilizados no sistema.

![[menuUnicoEnderecamentoBairro.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** bairros. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Nome**: nome do bairro.
    
- **Abreviação**: abreviação utilizada para identificar o bairro.

---

### 3.2.5 Tipo de Logradouro

Essa rotina é destinada ao cadastro dos tipos de logradouro utilizados no sistema, como rua, avenida, estrada, entre outros, sendo aplicada na composição dos endereços.

![[menuUnicoEnderecamentoTipoDeLogradouro.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** tipos de logradouro. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição do tipo de logradouro (rua, avenida, estrada...).

---

### 3.2.6 Logradouro

Essa rotina é destinada ao cadastro de logradouros, sendo utilizada para o detalhamento dos endereços cadastrados no sistema.

![[menuUnicoEnderecamentoLogradouro.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** logradouros. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- [[#3.2.3 Cidade|Cidade]]: indica a cidade à qual o logradouro está vinculado.
    
- [[#3.2.5 Tipo de Logradouro|Tipo de Logradouro]]: define o tipo do logradouro (rua, avenida, estrada, entre outros).
    
- **Nome**: nome do logradouro.
    
- **Abreviação**: abreviação utilizada para identificar o logradouro.
    
- **Código para DNE**: código de identificação do logradouro no DNE (Diretório Nacional de Endereços).
    
- **Complemento**: informações complementares do logradouro.

---

### 3.2.7 Coordenada

Essa rotina é destinada ao cadastro de coordenadas geográficas utilizadas para localização e referência espacial dentro do sistema.

![[menuUnicoEnderecamentoCoordenada.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** coordenadas. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição utilizada para identificar a coordenada.
    
- **Latitude**: valor que representa a latitude geográfica da coordenada.
    
- **Longitude**: valor que representa a longitude geográfica da coordenada.

---

### 3.2.8 Região

Essa rotina é destinada ao cadastro de regiões utilizadas para agrupamento e organização territorial dentro do sistema, podendo representar divisões administrativas ou operacionais.

![[menuUnicoEnderecamentoRegiao.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** regiões. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Nome**: nome da região.
    
- **Região Pai**: indica a região hierarquicamente superior à qual esta região está vinculada.
    
- [[#3.2.2 Estado|Estado]]: indica o estado ao qual a região está vinculada.
    
- [[#3.2.3 Cidade|Cidade]]: indica a cidade à qual a região está vinculada.
    
- **Classificação**: define o tipo de região, podendo ser região, macrorregião, mesorregião ou microrregião.
    
- **Observação**: campo destinado a informações adicionais ou observações sobre a região.

---

## 3.3 Pessoas

![[menuUnicoPessoas.png]]

### 3.3.1 Pessoa

Essa rotina é destinada ao cadastro de pessoas utilizadas no sistema, podendo representar pessoas físicas ou jurídicas. Esse cadastro serve como base para diversas outras rotinas, permitindo o vínculo de informações como usuários, licenças, endereços e demais entidades relacionadas.

![[menuUnicoPessoasPessoa.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** pessoas. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Tipo**: define se a pessoa é do tipo física ou jurídica.
    
- **Nome**: nome da pessoa.
    
- **CPF**: Cadastro de Pessoa Física.
    
- **RG**: Registro Geral da pessoa.
    
- [[#3.3.3 Pessoa x Endereço|Endereço]]: representa o endereço completo vinculado à pessoa.
    
    - **Tipo**: define o tipo de endereço (por exemplo, residencial, comercial, entre outros).
        
    - **Preferencial**: indica se o endereço é o principal da pessoa.
        
    - **CEP**: código de endereçamento postal.
        
    - [[#3.2.1 País|País]]: país do endereço.
        
    - [[#3.2.2 Estado|Estado]]: estado do endereço.
        
    - [[#3.2.3 Cidade|Cidade]]: cidade do endereço.
        
    - [[#3.2.4 Bairro|Bairro]]: bairro do endereço.
        
    - [[#3.2.6 Logradouro|Logradouro]]: logradouro do endereço.
        
    - **Número**: número do imóvel.
        
    - **Complemento**: informações complementares do endereço.
        
    - **Ponto de Referência**: informação adicional para facilitar a localização.
    
- **Contato**: informações de contato da pessoa, como e-mail ou telefone celular.

---

### 3.3.2 Representante

Essa rotina é destinada ao cadastro de representantes vinculados a uma pessoa, permitindo identificar responsáveis legais, comerciais ou administrativos.

![[menuUnicoPessoasRepresentante.png]]

Nessa tela, é possível realizar as ações de **Cadastrar** e **Excluir** representantes. Os campos disponíveis são:

![[botoesCadastrarExcluir.png]]

- [[#3.3.1 Pessoa|Pessoa]]: indica a pessoa à qual o representante está vinculado.
    
- **Situação**: define se o representante está ativo ou inativo no sistema.
    
- **Observação**: campo destinado a informações adicionais ou observações relacionadas ao representante

---

### 3.3.3 Pessoa x Endereço

Essa rotina é destinada ao vínculo entre pessoas e seus respectivos endereços, permitindo que uma mesma pessoa possua um ou mais endereços associados, bem como o controle do tipo ou finalidade de cada endereço.

![[menuUnicoPessoasPessoaXEndereco.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** vínculos entre pessoas e endereços. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- [[#3.3.1 Pessoa|Pessoa]]: indica a pessoa à qual o endereço está vinculado.
    
- **Tipo**: define o tipo de endereço associado à pessoa.
    
- **Preferencial**: indica se o endereço é o principal da pessoa.
    
- **CEP**: código de endereçamento postal do endereço.
    
- [[#3.2.1 País|País]]: país do endereço.
    
- [[#3.2.2 Estado|Estado]]: estado do endereço.
    
- [[#3.2.3 Cidade|Cidade]]: cidade do endereço.
    
- [[#3.2.4 Bairro|Bairro]]: bairro do endereço.
    
- [[#3.2.6 Logradouro|Logradouro]]: logradouro do endereço.
    
- **Número**: número do endereço.
    
- **Complemento**: informações complementares do endereço.
    
- **Ponto de Referência**: informação adicional para facilitar a localização do endereço.

---

## 3.4 Gestão de Filiais

![[menuUnicoGestaoDeFiliais.png]]

### 3.4.1 Empresa

Essa rotina é destinada ao cadastro das empresas utilizadas no sistema, servindo como entidade principal para a organização das filiais e demais vínculos operacionais.

![[menuUnicoGestaoDeFiliaisEmpresa.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** empresas. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: nome da empresa.

---

### 3.4.2 Filial

Essa rotina é destinada ao cadastro das filiais vinculadas a uma empresa, permitindo a organização e o controle das unidades operacionais dentro do sistema.

![[menuUnicoGestaoDeFiliaisFilial.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** filiais. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- [[#3.4.1 Empresa|Empresa]]: indica a empresa à qual a filial está vinculada.
    
- [[#3.3.1 Pessoa|Pessoa]]: indica a pessoa vinculada à filial.
    
- **Descrição**: descrição da filial.
    
- **Situação**: define se a filial está ativa ou inativa no sistema.

---

### 3.4.3 Usuários por Filial

Essa rotina é destinada ao gerenciamento do vínculo entre usuários e filiais, permitindo definir quais usuários possuem acesso e atuação em cada filial.

![[menuUnicoGestaoDeFiliaisUsuariosPorFilial.png]]

Nessa tela, é possível realizar a ação de **Configurar** vínculos entre usuários e filiais. Os campos disponíveis são:

![[botaoConfigurar.png]]

- **Descrição**: descrição utilizada para identificar a configuração.
    
- **Usuário x Filial**:
    
    - [[#2.6 Usuário|Usuários]]: lista de usuários que serão vinculados à filial selecionada.

---

### 3.4.4 Filiais por Usuário

Essa rotina é destinada ao gerenciamento do vínculo entre filiais e usuários, permitindo visualizar e controlar em quais filiais cada usuário possui acesso.

![[menuUnicoGestaoDeFiliaisFiliaisPorUsuario.png]]

Nessa tela, é possível realizar a ação de **Configurar** vínculos entre filiais e usuários. Os campos disponíveis são:

![[botaoConfigurar.png]]

- **Nome**: nome utilizado para identificar a configuração.
    
- **Usuário x Filial**:
    
    - [[#3.4.2 Filial|Filial]]: lista de filiais que serão vinculadas ao usuário selecionado.

---

## 3.5 Transporte

![[menuUnicoTransporte.png]]

### 3.5.1 Via Transporte

Essa rotina é destinada ao cadastro das vias de transporte utilizadas no sistema, como terrestre, marítima ou aérea. Ela é utilizada para classificar e organizar os meios pelos quais o transporte é realizado ao longo dos processos do sistema.

![[menuUnicoTransporteViaTransporte.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** vias de transporte. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição utilizada para identificar a via de transporte, geralmente se refere ao tipo de [[#3.5.4 Veículo|veículo]] que vai ser utilizado.
    
- **Tipo**: define o tipo da via de transporte.

---

### 3.5.2 Transportadora

Essa rotina é destinada ao cadastro das transportadoras responsáveis pelo transporte do leite e demais operações logísticas do sistema. A transportadora concentra os [[#3.5.4 Veículo|veículos]]disponibilizados para operação e possui vínculo com [[#3.3.1 Pessoa|pessoas]] e [[#3.5.1 Via Transporte|via transporte]].

![[menuUnicoTransporteTransportadora.png]]

Essa entidade é fundamental para o fluxo de transporte, pois organiza e disponibiliza os recursos necessários para a coleta e movimentação do leite.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** transportadoras. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- [[#3.3.1 Pessoa|Pessoa]]: indica a pessoa vinculada à transportadora, geralmente do tipo jurídica.
    
- [[#3.5.1 Via Transporte|Via Transporte]]: define a via de transporte utilizada pela transportadora.
	
- **Tipo de Cálculo**: altera a forma de cálculo do frete definindo se os proventos serão calculados para a **transportadora**, considerando a soma de todos os motoristas, ou se deverão ser **gerados individualmente para cada [[#3.5.5 Motorista|motorista]]**. 
    
- **Situação**: define se a transportadora está ativa ou inativa no sistema.

---

### 3.5.3 Tipo de Carroceria

Essa rotina é destinada ao cadastro dos tipos de carroceria utilizados nos veículos, permitindo a classificação conforme o tipo de [[#3.5.4 Veículo|veículo]] utilizado.

![[menuUnicoTransporteTipoDeCarroceria.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** tipos de carroceria. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição do tipo de carroceria utilizada (por exemplo, caminhão-tanque).
    
- **Situação**: define se o tipo de carroceria está ativo ou inativo no sistema.
    
- **Exige Compartimento**: indica se o tipo de carroceria exige compartimentos específicos.

---

### 3.5.4 Veículo

Essa rotina é destinada ao cadastro dos veículos utilizados no transporte e na coleta do leite. O veículo representa o meio pelo qual o motorista se desloca até as propriedades para realizar a coleta.

![[menuUnicoTransporteVeiculo.png]]

O veículo possui vínculo com um motorista e com uma transportadora, sendo uma entidade essencial no fluxo operacional do sistema.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** veículos. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- [[#3.5.2 Transportadora|Transportadora]]: indica a transportadora à qual o veículo está vinculado.
    
- **Placa**: placa de identificação do veículo.
    
- **Descrição**: descrição do veículo.
    
- **Situação**: define se o veículo está ativo ou inativo no sistema.
    
- [[#3.1.2 Marca|Marca]]: marca do veículo.
    
- [[#3.1.3 Modelo|Modelo]]: modelo do veículo.
    
- [[#3.1.4 Cor|Cor]]: cor do veículo.
    
- **Ano de Fabricação**: ano em que o veículo foi fabricado.
    
- **Ano do Modelo**: ano do modelo do veículo.
    
- **Tara (kg)**: peso do veículo vazio, em quilogramas.
    
- **Peso Máximo**: peso máximo suportado pelo veículo.
    
- **Volume Máximo (m³)**: volume máximo de carga suportado pelo veículo.
    
- **Rodado**: tipo de rodado do veículo (truck, toco, cavalo, van, utilitário, entre outros).
    
- **Proprietário**: define se o veículo é próprio ou de terceiro.
    
- **Renavam**: Registro Nacional de Veículos Automotores.
    
- **RNTRC**: Registro Nacional de Transportadores Rodoviários de Cargas.
    
- [[#3.5.3 Tipo de Carroceria|Tipo de Carroceria]]: tipo de carroceria utilizada pelo veículo.
    
- **Compartimentos**: utilizados para controle de divisão e capacidade de carga do veículo.
    
    - **Descrição**: descrição do compartimento.
        
    - **Capacidade**: capacidade máxima do compartimento.
        
    - [[#3.1.1 Unidade de Medida|Unidade de Medida]]: unidade de medida utilizada para a capacidade do compartimento.

---

### 3.5.5 Motorista

Essa rotina é destinada ao cadastro dos motoristas responsáveis por conduzir os [[#3.5.4 Veículo|veículos]] utilizados na coleta do leite. O motorista representa o profissional que executa o transporte no fluxo operacional do sistema.

![[menuUnicoTransporteMotorista.png]]

O motorista possui vínculo com uma pessoa e pode estar associado a veículos e [[#3.5.2 Transportadora|transportadoras.]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** motoristas. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- [[#3.3.1 Pessoa|Pessoa]]: indica a pessoa vinculada ao motorista.
    
- **Situação**: define se o motorista está ativo ou inativo no sistema.
    
- **Número da CNH**: número da Carteira Nacional de Habilitação.
    
- **Categoria da CNH**: categoria da habilitação do motorista.
    
- **Emissão da CNH**: data de emissão da Carteira Nacional de Habilitação.
    
- **Validade da CNH**: data de validade da Carteira Nacional de Habilitação.
    
- [[#3.5.2 Transportadora|Transportadora]]: define os vínculos do motorista com transportadoras e veículos.
    
    - **Transportadora**: transportadora à qual o motorista está vinculado.
        
    - **Início**: data de início da utilização ou liberação do motorista para a transportadora.
        
    - **Fim**: data final da utilização do motorista pela transportadora.
        
    - [[#3.5.4 Veículo|Veículo]]: veículo vinculado ao motorista dentro da transportadora.

---

### 3.5.6 Container

Essa rotina é destinada ao cadastro de containers utilizados no transporte, armazenamento ou movimentação de cargas dentro do sistema.

![[menuUnicoTransporteContainer.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** containers. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição utilizada para identificar o container.
    
- [[#3.1.2 Marca|Marca]]: marca do container.
    
- [[#3.1.3 Modelo|Modelo]]: modelo do container.
    
- **Volume (m³)**: volume interno do container, em metros cúbicos.
    
- **Peso Máximo (kg)**: peso máximo suportado pelo container, em quilogramas.
    
- **Dimensões Internas**: medidas internas do container.
    
    - **Comprimento (mm)**: comprimento interno do container, em milímetros.
        
    - **Largura (mm)**: largura interna do container, em milímetros.
        
    - **Altura (mm)**: altura interna do container, em milímetros.
        
- **Dimensões Externas**: medidas externas do container.
    
    - **Comprimento (mm)**: comprimento externo do container, em milímetros.
        
    - **Largura (mm)**: largura externa do container, em milímetros.
        
    - **Altura (mm)**: altura externa do container, em milímetros.

---

### 3.5.7 Porto

Essa rotina é destinada ao cadastro de portos utilizados em operações de transporte marítimo, quando aplicável ao fluxo logístico do sistema.

![[menuUnicoTransportePorto.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** portos. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Nome**: nome do porto.
    
- [[#3.2.1 País|País]]: indica o país onde o porto está localizado.
    
- [[#3.2.2 Estado|Estado]]: indica o estado onde o porto está localizado.
    
- [[#3.2.3 Cidade|Cidade]]: indica a cidade onde o porto está localizado.
    
- [[#3.2.7 Coordenada|Coordenada]]: coordenada geográfica associada ao porto.
    
- **Situação**: define se o porto está ativo ou inativo no sistema.
    
- **Observação**: campo destinado a informações adicionais ou observações sobre o porto.

---

### 3.5.8 Aeroporto

Essa rotina é destinada ao cadastro de aeroportos utilizados em operações de transporte aéreo, quando aplicável ao fluxo logístico do sistema.

![[menuUnicoTransporteAeroporto.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** aeroportos. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Nome**: nome do aeroporto.
    
- **Sigla**: sigla de identificação do aeroporto.
    
- [[#3.2.1 País|País]]: indica o país onde o aeroporto está localizado.
    
- [[#3.2.2 Estado|Estado]]: indica o estado onde o aeroporto está localizado.
    
- [[#3.2.3 Cidade|Cidade]]: indica a cidade onde o aeroporto está localizado.
    
- [[#3.2.7 Coordenada|Coordenada]]: coordenada geográfica associada ao aeroporto.
    
- **Situação**: define se o aeroporto está ativo ou inativo no sistema.
    
- **Observação**: campo destinado a informações adicionais ou observações sobre o aeroporto.

---

## 3.6 Parâmetros Fiscais

![[menuUnicoParametrosFiscais.png]]

### 3.6.1 Classificação Fiscal

Essa rotina é destinada ao cadastro das classificações fiscais utilizadas no sistema, sendo empregada para enquadramento e identificação fiscal de produtos, serviços ou operações, conforme as regras fiscais aplicáveis.

![[menuUnicoParametrosFiscaisClassificacaoFiscal.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** classificações fiscais. Os campos disponíveis para cadastro, edição e visualização são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição utilizada para identificar a classificação fiscal.
    
- **Classificação Fiscal**: código ou identificação da classificação fiscal.
    
- **% de IPI**: percentual de IPI aplicado à classificação fiscal.
    
- **% de PIS**: percentual de PIS aplicado à classificação fiscal.
    
- **% de COFINS**: percentual de COFINS aplicado à classificação fiscal.

---

### 3.6.2 Série da Nota

Essa rotina é destinada ao cadastro das séries de notas fiscais utilizadas no sistema, permitindo a organização e o controle da numeração e emissão de documentos fiscais.

![[menuUnicoParametrosFiscaisSerieDaNota.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** séries de nota fiscal. Os campos disponíveis para cadastro, edição e visualização são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Série**: série da nota fiscal.
    
- **Descrição**: descrição da série da nota fiscal.
    
- **Aplicação**: define se a série é utilizada para entrada, saída ou ambos.
    
- **[[#3.4.2 Filial|Filial]]**: indica a filial à qual a série da nota fiscal está vinculada.

---

## 3.7 Finanças

![[menuUnicoFinancas.png]]

### 3.7.1 Moeda

Rotina responsável pelo cadastro e manutenção das moedas e índices utilizados no sistema, permitindo o controle de conversões, cotações e identificações oficiais.

![[menuUnicoFinancasMoeda.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** moedas. Os campos disponíveis para cadastro, edição e visualização são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Sigla**: sigla utilizada para identificação da moeda.
    
- **Tipo de Moeda**: define se o registro é uma moeda ou um índice.
    
- **Moeda Corrente**: indica se a moeda é considerada moeda corrente (sim ou não).
    
- **Cotação**: define a periodicidade da cotação, podendo ser diária ou mensal.
    
- **Descrição**: descrição completa da moeda.
    
- **Sigla ISO**: sigla oficial da moeda conforme padrão ISO.
    
- **Código ISO**: código numérico da moeda conforme padrão ISO.
    
- **Código Bacen**: código da moeda conforme definido pelo Banco Central.

---

### 3.7.2 Moeda x Valor

Rotina utilizada para o controle dos valores de cotação das moedas ao longo do tempo, permitindo o registro histórico de valores conforme a data de vigência.

![[menuUnicoFinancasMoedaXValor.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** valores atrelados às moedas. Os campos disponíveis para cadastro, edição e visualização são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **[[#3.7.1 Moeda|Moeda]]**: moeda vinculada ao valor informado.
    
- **Data Inicial**: data a partir da qual o valor da moeda passa a ser válido.
    
- **Valor**: valor da cotação da moeda na data informada.

---

### 3.7.3 Forma Pagamento

Rotina responsável pelo cadastro das formas de pagamento utilizadas nas operações financeiras do sistema.

![[menuUnicoFinancasFormaPagamento.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** formas de pagamento. Os campos disponíveis para cadastro, edição e visualização são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição da forma de pagamento.
    
- **Situação**: define se a forma de pagamento está ativa ou inativa.

---

### 3.7.4 Condição Pagamento

Rotina utilizada para definir as condições de pagamento aplicadas às operações de compra e venda, incluindo regras de parcelamento e rateio de valores.

![[menuUnicoFinancasCondicaoPagamento.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** condições de pagamento. Os campos disponíveis para cadastro, edição e visualização são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição da condição de pagamento.
    
- **Descrição Abreviada**: descrição resumida da condição de pagamento.
    
- **Quantidade de Parcelas**: quantidade total de parcelas previstas.
    
- **Aplicação**: define se a condição se aplica a todos os tipos de operação, apenas compras ou apenas vendas.
    
- **Diferença**: define como eventuais diferenças de valores serão tratadas, podendo ser rateadas entre as parcelas, aplicadas na primeira parcela ou na última parcela.
    
- **Situação**: define se a condição de pagamento está ativa ou inativa.
    
- **Parcelas**:
	
	- **Quantidade de Parcelas**: quantidade de parcelas do parcelamento.
	    
	- **Dias de Intervalo**: número de dias entre uma parcela e outra.
	    
	- **% Rateio**: percentual do valor total aplicado à parcela.

---

## ==3.8 Modelo de Planos==

### ==3.8.1 Modelo de Planos==

==Rotina responsável pelo cadastro e manutenção dos modelos de planos utilizados no sistema. Esses modelos servem como base estrutural para a organização de informações como produtos, serviços, centros de custos e planos contábeis e financeiros, garantindo padronização e hierarquia conforme a estrutura de negócio definida.==

==A rotina permite **cadastrar, editar, excluir, visualizar e configurar** modelos de planos.==

==Os campos disponíveis para cadastro, edição e visualização são:==

- ==**Descrição**: descrição do modelo de plano.==
    
- ==**Tipo de Modelo**: define a finalidade do modelo, podendo ser:==
    
    - ==produto==
        
    - ==serviços==
        
    - ==centro de custos==
        
    - ==plano contábil==
        
    - ==plano financeiro==
        
    - ==plano contábil auxiliar==
    
- ==**[[#==3.10 Estrutura de Negócio==|Estrutura Negócio ID]]**: estrutura de negócio vinculada ao modelo de plano.==
    

==Ao acessar a ação **Configurar**, o sistema abre uma tela específica para a definição da estrutura hierárquica do modelo de planos.==

==Essa tela é composta por uma organização em **pastas**, onde:==

- ==Cada pasta representa um **nível hierárquico** do modelo.==
    
- ==As pastas podem ser abertas e navegadas conforme a profundidade da estrutura definida.==
    
- ==Essa hierarquia permite organizar os dados de forma estruturada e alinhada à lógica do modelo escolhido.==

==Dentro da configuração, é possível vincular:==

- ==**[[#5.4.1 Grupo de Dados|Grupo de Dados]]**: grupo de dados associado a cada nível da estrutura, definindo quais informações serão utilizadas naquele ponto do modelo.==

==---==

## ==3.9 Estrutura de Produtos==

### ==3.9.1 Estrutura de Produto==

==Essa rotina é destinada à definição da estrutura hierárquica dos produtos, permitindo organizá-los em níveis de forma padronizada e consistente. A **Estrutura de Produto** serve como base para vincular produtos a classificações e modelos, facilitando a organização e aplicação de regras de negócio no sistema.==

==Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** estruturas de produtos.  (REVER)==

==---==

### ==3.9.2 Produto==

==Essa rotina é responsável pelo cadastro e manutenção dos produtos utilizados no sistema. Os produtos cadastrados poderão ser utilizados nos fluxos operacionais, fiscais, logísticos, financeiros e de estoque, conforme as permissões e parametrizações definidas.==

==Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** produtos.==

==Na visualização, cadastro e edição de produto, os seguintes campos estão disponíveis:==

- ==**[[#==3.9.1 Estrutura de Produto==|Estrutura Produto ID]]**: estrutura de produto à qual o produto está vinculado==
    
- ==**Código**: código interno de identificação do produto==
    
- ==**Descrição Detalhada**: descrição completa do produto==
    
- ==**Descrição Complementar**: informações adicionais sobre o produto==
    
- ==**Descrição para Nota Fiscal**: descrição que será utilizada nos documentos fiscais==
    
- ==**[[#3.1.1 Unidade de Medida|Unidade de Medida]]**: unidade de medida principal do produto==
    
- ==**[[#3.6.1 Classificação Fiscal|Classificação Fiscal ID]]**: classificação fiscal vinculada ao produto==
    
- ==**Código de Barras**: código de barras do produto==
    
- ==**Preço de Custo**: valor de custo do produto==
    
- ==**Data Base do Preço de Custo**: data de referência do preço de custo==
    
- ==**Preço Médio**: preço médio calculado ou informado do produto==
    
- ==**Data Base do Preço Médio**: data de referência do preço médio==
    
- ==**Situação**: indica se o produto está **Ativo** ou **Inativo**==
    
- ==**Permite Vender**: define se o produto pode ser utilizado em operações de venda==
    
- ==**Permite Comprar**: define se o produto pode ser utilizado em operações de compra==
    
- ==**Permite Requisitar**: define se o produto pode ser requisitado em processos internos==
    
- ==**Peso Bruto**: peso bruto do produto==
    
- ==**Peso Líquido**: peso líquido do produto==
    
- ==**Volume**: volume do produto==
    
- ==**Largura**: largura do produto==
    
- ==**Altura**: altura do produto==
    
- ==**Comprimento**: comprimento do produto==
    
- ==**[[#3.1.4 Cor|Cor]]**: cor associada ao produto==
    
- ==**GTIN da Unidade Tributável**: código GTIN utilizado para fins tributários==
	
- ==**Tags do Produto**:==
	
	- ==**[[#==3.9.4 Tags==|Tag]]**: tag vinculada ao produto==


==---==

### ==3.9.3 Embalagem==

==Essa rotina é responsável pelo cadastro das embalagens associadas aos produtos, permitindo definir diferentes formas de acondicionamento, apresentação ou comercialização. As embalagens auxiliam na padronização de unidades, cálculos logísticos e controle operacional.==

==Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** embalagens.==  

==---==

### ==3.9.4 Tags==

==Rotina utilizada para o cadastro de tags, que funcionam como identificadores adicionais para os produtos, possibilitando classificações flexíveis e dinâmicas. As tags facilitam filtros, buscas e relatórios, além de apoiar regras específicas de negócio.==

==Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** tags.==  

==---==

### ==3.9.5 Categorias de Tag==

==Essa rotina é destinada ao cadastro das categorias de tags, permitindo organizar e padronizar os diferentes tipos de tags utilizadas no sistema. As categorias garantem maior organização e controle no uso das tags vinculadas aos produtos.==

==Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** categorias de tag.==  

==---==

## ==3.10 Estrutura de Negócio==

==Essa rotina é responsável por definir **estruturas hierárquicas de negócio** dentro do sistema. Ela é utilizada para organizar informações em formato de **árvore (tree)**, permitindo a criação de níveis, subníveis e regras estruturais que serão reaproveitadas por outras rotinas, como produtos, planos, centros de custo, entre outras.==

==A Estrutura de Negócio define **como os dados serão organizados**, **quantos níveis podem existir** e **como cada nível será apresentado visualmente no sistema**.==

==Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** uma estrutura de negócio.==

==Campos disponíveis no cadastro/edição/visualização==

- ==**[[#2.2 Rotina|Rotina]]**: rotina à qual a estrutura de negócio estará vinculada==
    
- ==**Nome**: nome da estrutura de negócio==
    
- ==**Profundidade**: quantidade máxima de níveis permitidos na estrutura==

 ==Estrutura em Árvore (Tree)==

- ==**Raiz / Níveis**: exibição hierárquica da estrutura, organizada em formato de árvore==
    
    - ==Cada nível representa uma camada da estrutura de negócio==
        
    - ==Os nós podem ser expandidos ou recolhidos, funcionando de forma semelhante a pastas==
	

 ==Configurações do Nível Selecionado==

- ==**Profundidade Atual**: indica em qual nível da hierarquia o nó selecionado se encontra==
    
- ==**Limite de Filhos**: define a quantidade máxima de nós filhos que aquele nível pode possuir==


 ==Configurações Visuais==

==Essas configurações determinam como os níveis da estrutura serão apresentados visualmente no sistema:==

- ==**Ícone**: ícone utilizado para representar o nível==
    
- ==**Cor do Ícone**: cor aplicada ao ícone==
    
- ==**Cor do Título**: cor do texto do título==
    
- ==**Intensidade**: intensidade visual do texto==
    
- ==**Transformador**: tipo de transformação aplicada ao texto (exemplo: letra normal)==
    
- ==**Tamanho**: tamanho do texto==
    
- ==**Itálico**: define se o texto será exibido em itálico==

==---==

# 4. Leite

![[menuLeite.png]]

## 4.1 Produtores

![[menuLeiteProdutores.png]]

### 4.1.1 Rotas

Essa rotina é responsável pelo **cadastro e gerenciamento de rotas de coleta**, utilizadas no processo de transporte do leite. Uma rota representa o **trajeto que o motorista irá percorrer**, passando por diversas **[[#4.1.2 Propriedade|propriedades]]** para realizar a coleta do leite e, ao final, **finalizar a rota**.

![[menuLeiteProdutoresRotas.png]]

Cada rota está vinculada a uma **transportadora** e a um **motorista**, garantindo o controle operacional de quem executa o trajeto e por qual empresa o transporte está sendo realizado.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir**, **Visualizar** e **Configurar** rotas.

![[botoesCadastrarEditarExcluirVisualizar.png]]

![[botaoConfigurar.png]]

Campos disponíveis no cadastro/edição/visualização

- **Descrição**: descrição da rota.
    
- **Situação**: indica se a rota está ativa ou inativa.
    
- **Preço por Km**: valor cobrado por quilômetro percorrido na rota.
    
- **Total de Km**: distância total da rota.
    
- **[[#3.5.2 Transportadora|Transportadora]]**: transportadora responsável pela execução da rota.
    
- **[[#3.5.5 Motorista|Motorista]]**: motorista responsável por realizar a rota.

Configuração da Rota

Na opção **Configurar**, o usuário pode definir as **[[#4.1.2 Propriedade|propriedades]]** que fazem parte da rota.

- As propriedades são vinculadas à rota e organizadas de acordo com a ordem de passagem.
    
- Essa configuração determina o **trajeto que o motorista irá seguir** durante a coleta.
    
- A rota só poderá ser executada corretamente após a configuração das propriedades.

---

### 4.1.2 Propriedade

Essa rotina é responsável pelo cadastro e gerenciamento das **propriedades rurais** onde ocorre a produção de leite. As propriedades representam os pontos físicos de coleta e fazem parte do fluxo operacional de transporte e rotas.

![[menuLeiteProdutoresPropriedade.png]]

As propriedades podem ser posteriormente vinculadas a **rotas de coleta**, permitindo definir a ordem de passagem do motorista e organizar o processo de coleta de forma estruturada.

Nessa tela, é possível **Cadastrar**, **Editar**, **Excluir** e **Visualizar** propriedades. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Nome da Propriedade**: nome identificador da propriedade.
    
- **Proprietário**: referência à **[[#3.3.1 Pessoa|Pessoa]]** responsável pela propriedade.
    
- **Endereço da Propriedade**: endereço vinculado à propriedade, obtido a partir dos **[[#3.3.3 Pessoa x Endereço|endereços da pessoa]]**.
    
- **Área (ha)**: área total da propriedade em hectares.
    
- **Área arrendada (ha)**: área arrendada da propriedade em hectares.
    
- **Número INCRA**: número de registro da propriedade junto ao INCRA.
    
- **Situação**: indica se a propriedade está ativa ou inativa.
    
- **Observação**: campo livre para informações adicionais sobre a propriedade.

---

### 4.1.3 Grupo de Produtores

Essa rotina permite agrupar produtores que possuam alguma relação em comum, como localização, tipo de produção ou critérios operacionais definidos pelo negócio.

![[menuLeiteProdutoresGrupoDeProdutores.png]]

Nessa tela, é possível **Cadastrar**, **Editar**, **Excluir** e **Visualizar** grupos de produtores. O campo disponível é:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Nome**: nome do grupo de produtores

---

### 4.1.4 Produtor

Essa rotina é destinada ao cadastro de **produtores de leite**, responsáveis pela produção do leite coletado pelo sistema. Cada produtor está vinculado a uma **propriedade**, onde o motorista realiza a coleta durante a execução de uma **rota** previamente definida.

![[menuLeiteProdutoresProdutor.png]]

O cadastro de produtor é utilizado como base para o apontamento das coletas de leite, podendo ser identificado também por meio de **QR Code**, facilitando a identificação correta do produtor no momento da coleta.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir**, **Visualizar**, **Gerar QR Code** e **Informar Rateio**. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

![[botaoGerarQrCode.png]]

![[botaoRateio.png]]

- [[#4.1.2 Propriedade|Propriedade]]: propriedade vinculada ao produtor, local onde ocorre a coleta do leite.
    
- **Nome do Produtor**: nome do produtor responsável pela produção do leite.
    
- [[#3.3.1 Pessoa|Pessoa]]: pessoa física ou jurídica associada ao produtor.
    
- [[#3.3.3 Pessoa x Endereço|Endereço de Coleta]]: endereço onde o leite será coletado.
    
- [[#4.1.3 Grupo de Produtores|Grupo de Produtores]]: grupo ao qual o produtor pertence, utilizado para organização e regras específicas do sistema.
    
- **Código CIDASC**: código de identificação do produtor junto à CIDASC (quando aplicável).
    
- **Situação**: define o status do produtor no sistema (por exemplo, ativo ou inativo).
    
- **Coleta Leite**: indica, por meio de um checkbox (**Sim** ou **Não**), se o produtor realiza coleta de leite.
    
- **Latitude**: coordenada geográfica de latitude da propriedade.
    
- **Longitude**: coordenada geográfica de longitude da propriedade.
    
- **Altitude**: altitude da propriedade em relação ao nível do mar.
    
- **Observação**: campo livre para informações adicionais sobre o produtor.
    
- [[#4.1.1 Rotas|Rotas]]: rotas vinculadas ao produtor, indicando por onde o motorista passará para realizar a coleta.
    
    - **Rota**: rota associada ao produtor.
    

Gerar QR Code

A ação **Gerar QR Code** permite gerar um QR Code exclusivo para o produtor. Esse QR Code é utilizado no processo de apontamento da coleta, garantindo que a coleta seja registrada corretamente para o produtor correspondente.

Rateio do Produtor

Ao acionar a funcionalidade de **Rateio**, são apresentados os seguintes campos:

- **ID**: identificador do produtor, preenchido automaticamente a partir do cadastro principal.
    
- **Nome do Produtor**: nome do produtor, preenchido automaticamente a partir do cadastro principal.
    
- **Produtor Rateado**: produtor que participará do rateio.
    
- **Produtor Vinculado**: produtor principal ao qual o rateio está associado, preenchido automaticamente.
    
- **Tipo de Rateio**: define a forma de cálculo do rateio, podendo ser:
    
    - **Litros Fixo**
        
    - **Percentual Absoluto**
        
    - **Percentual Relativo**
    
- **Valor do Rateio**: valor correspondente ao rateio, de acordo com o tipo selecionado.
    
- **Sequência**: define a ordem de aplicação do rateio.

---

### 4.1.5 Notas

Essa rotina é responsável pelo registro e gerenciamento de **notas** relacionadas ao fluxo operacional do sistema, podendo representar documentos fiscais, registros internos ou informações relevantes para controle e histórico.

![[menuLeiteProdutoresNotas.png]]

As notas auxiliam na **organização administrativa e operacional**, garantindo rastreabilidade das informações e suporte às demais rotinas do sistema.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** notas. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- [[#3.4.2 Filial|Filial]]: filial à qual a nota está vinculada.
    
- **Série**: série da nota utilizada para identificação e organização do documento.
    
- [[#4.1.4 Produtor|Produtor]]: produtor relacionado à nota.
    
- **Série Legal**: série legal do documento, conforme legislação vigente.
    
- **Número**: número identificador da nota.
    
- **Competência**: data de competência da nota.
    
- **Valor**: valor total da nota.
    
- **Data de Emissão**: data em que a nota foi emitida.
    
- **Data de Entrada**: data em que a nota foi registrada ou entrou no sistema.
    
- **Chave**: chave de identificação da nota (por exemplo, chave de acesso).
    
- **Observação**: campo livre para informações adicionais sobre a nota.

---

## 4.2 Coletas

![[menuLeiteColetas.png]]

### 4.2.1 Carga

Essa rotina é responsável pelo gerenciamento da **carga de leite durante a execução das coletas** realizadas pelos motoristas ao longo de uma rota.

![[menuLeiteColetasCarga.png]]

Ao **iniciar uma rota**, o motorista inicia automaticamente a **carga**, que passa para a situação **Em Coleta**. Durante esse processo, o motorista deve passar pela propriedade de cada **produtor** vinculado à rota para realizar a coleta do leite.

Após finalizar todas as coletas, é necessário **fechar a carga**, encerrando a rota. Nesse momento, a situação da carga é alterada para **Fechada**. A partir disso, a carga passa por outros processos operacionais, como a [[#4.2.4 Pesagem|Pesagem]] e a **Análise do Leite**, realizados em suas respectivas rotinas.

Conforme a carga avança pelos processos, sua situação é atualizada automaticamente, seguindo o fluxo:

- **Em Coleta**: carga em andamento durante a execução da rota.
    
- **Fechada**: rota finalizada e coletas concluídas.
    
- **Aguardando Descarga**: carga fechada e aguardando início da pesagem.
    
- **Em Análise**: carga em processo de análise do leite.
    
- **Finalizada**: carga concluída após a finalização manual pelo usuário.

Apesar de os processos de pesagem e análise ocorrerem em rotinas específicas, nesta tela ainda é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir**, **Visualizar**, **Finalizar** e **Análise** da carga.

![[botoesCadastrarEditarExcluirVisualizar.png]]

![[botaoFinalizar.png]]

![[botaoAnalise.png]]

Os campos disponíveis são:

- [[#3.5.5 Motorista|Motorista]]: motorista responsável pela execução da rota e coleta do leite.
    
- [[#3.5.4 Veículo|Veículo]]: veículo utilizado para a realização da carga.
    
- [[#4.1.1 Rotas|Rota]]: rota associada à carga.
    
- [[#4.2.2 Coleta|Coletas]]: registros das coletas realizadas durante a carga.
    
    - **Compartimento do Veículo**: compartimento onde o leite coletado será armazenado.
        
    - [[#4.1.4 Produtor|Produtor]]: produtor de onde o leite foi coletado.
        
    - [[#4.2.3 Frasco|Frasco]]: frasco utilizado para armazenar a amostra destinada à análise.
        
    - **Quantidade**: quantidade de leite coletada.
        
    - **Data da Coleta**: data em que a coleta foi realizada.
        
    - **Hora da Coleta**: horário em que a coleta foi realizada.
        
    - **Alizarol**: resultado do teste de alizarol, podendo ser **Normal** ou **Alterado**.
        
    - **Temperatura**: temperatura do leite no momento da coleta.
        
    - **Coletado**: indica se a coleta foi realizada (**Sim** ou **Não**).
        
    - **QR Code**: código utilizado para identificação da coleta e do produtor.
        
- **Compartimentos**: informações consolidadas dos compartimentos do veículo.
    
    - **Compartimento do Veículo**: identificação do compartimento.
        
    - **Quantidade**: quantidade total armazenada no compartimento.
        
    - **Densidade**: densidade do leite armazenado.
        
    - **Peso Calculado**: peso calculado com base na quantidade e densidade.


### 4.2.2 Coleta

Essa rotina é responsável pelo registro e gerenciamento das **coletas de leite realizadas dentro de uma carga**. Cada coleta representa uma ação específica de coleta realizada em uma **propriedade de produtor**, vinculada a um **compartimento do veículo**.

![[menuLeiteColetasColeta.png]]

Para cada vez que uma coleta é adicionada em um mesmo compartimento, porém em **propriedades diferentes**, é gerado um **novo registro de coleta** no sistema, garantindo o controle individualizado e a rastreabilidade das informações.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** coletas. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- [[#4.2.1 Carga|Carga]]: carga à qual a coleta está vinculada.
    
- **Compartimento do Veículo**: compartimento utilizado para armazenar o leite coletado.
    
- [[#4.1.4 Produtor|Produtor]]: produtor onde a coleta foi realizada.
    
- [[#4.2.3 Frasco|Frasco]]: frasco utilizado para armazenar a amostra destinada à análise.
    
- **Quantidade**: quantidade de leite coletada.
    
- **Data da Coleta**: data em que a coleta foi realizada.
    
- **Hora da Coleta**: horário em que a coleta foi realizada.
    
- **Alizarol**: resultado do teste de alizarol realizado no momento da coleta.
    
- **Temperatura**: temperatura do leite no momento da coleta.
    
- **Coletado**: indica se a coleta foi realizada (**Sim** ou **Não**).
    
- **QR Code**: código utilizado para identificar o produtor e registrar a coleta.
    
- **Latitude**: coordenada geográfica de latitude do local da coleta.
    
- **Longitude**: coordenada geográfica de longitude do local da coleta.
    
- **Motivo da Não Coleta**: motivo informado quando a coleta não é realizada.
    
- **Foto**: imagem registrada no momento da coleta, utilizada como evidência ou apoio operacional.

---

### 4.2.3 Frasco

Essa rotina tem como objetivo o **cadastro e gerenciamento de frascos** que serão utilizados no processo de **análise do leite** das cargas e coletas.

![[menuLeiteColetasFrasco.png]]

Cada **coleta** deve possuir um **frasco exclusivo**, pois é nele que ficará armazenada uma parte do leite coletado na propriedade do produtor, destinada à análise posterior na rotina de **Análise**. Um frasco **nunca pode ser reutilizado** em mais de uma coleta, garantindo a rastreabilidade e a integridade das informações.

Nessa tela, é possível visualizar os frascos cadastrados e **Gerar QR Code**.

![[botaoGerarQrCode.png]]

Ao acionar a ação **Gerar QR Code**, o sistema abre uma nova tela onde o usuário deverá informar a **quantidade de frascos** que deseja criar.

Após informar a quantidade, basta clicar em **Gerar** para que o sistema crie automaticamente os frascos e seus respectivos **QR Codes**. Esses QR Codes serão utilizados pelo motorista no momento da coleta para vincular corretamente cada frasco a uma coleta específica.

> **Observação:** um mesmo frasco **não pode ser utilizado em mais de uma coleta**.

---

### 4.2.4 Pesagem

Essa rotina tem como objetivo realizar a **pesagem da carga** por meio de uma balança, registrando o **peso bruto** e o **peso tara** para fins de controle operacional.

![[assets/Imagens Languiru/menuLeiteColetasPesagem.png]]

Quando uma **carga é fechada**, ela passa para a situação **Pesagem Inicial**. Somente cargas que estejam nessa situação **são exibidas** na rotina de Pesagem.

Nessa tela, o usuário pode **selecionar a carga** e acionar a ação **Iniciar Pesagem**. Ao iniciar a pesagem, o usuário deverá informar os seguintes campos:

![[botaoIniciarPesagem.png]]

- **Peso Bruto**: peso total da carga, incluindo o veículo e o leite.
    
- **Peso Tara**: peso do veículo vazio, utilizado para cálculo posterior.
    

Após o preenchimento dos campos, basta **salvar** para concluir a pesagem e permitir o avanço da carga para as próximas etapas do processo, possibilitando sua posterior finalização.

O processo é composto por dois tipos de pesagem: inicial e final. A **pesagem inicial** ocorre logo após o término da rota e, uma vez registrada, a carga é liberada para a [[#4.2.5 Descarga|descarga]]. Já a **pesagem final** é realizada após a carga ter sido analisada e descarregada. Ao salvar esta etapa, o sistema finaliza o registro da carga e encerra o processo.

---

### 4.2.5 Descarga

Essa rotina tem como objetivo realizar o **processo de descarga do leite** das cargas.

![[menuLeiteColetasDescarga.png]]

Ao acessar a rotina, o usuário tem disponível o botão **Iniciar Descarga**, que ao ser acionado libera a carga para o preenchimento das seguintes informações:

![[botaoIniciarDescarga.png]]

- **Número do Cesto**: identificação do cesto utilizado na descarga.
    
- **Compartimentos**: exibe os compartimentos utilizados durante a coleta.
    
    - **Número do Caneco**: número do caneco associado a cada compartimento.
        

Após o preenchimento dos dados, o usuário poderá optar por **Analisar** ou **Descarregar**, conforme a etapa em que a carga se encontra dentro do fluxo operacional.

![[botoesDescarregarAnalisar.png|200]]

Após a realização da **pesagem inicial**, a carga é liberada para a descarga e passa para o status **Aguardando Descarga**. Somente cargas que estejam nessa situação são exibidas nesta rotina; caso não exista nenhuma carga com esse status, a tela permanecerá vazia.

Durante a descarga, é necessário organizar as coletas informando o **número do cesto** e os **números dos canecos** correspondentes, indicando corretamente onde o leite será inserido.

Após o preenchimento dessas informações, o usuário pode:

- Clicar em **Analisar**, enviando a carga para o processo de [[#4.2.6 Carga Análise|análise]].
    
- Ou, dependendo da fase da carga, prosseguir com a descarga.
    

Após a realização da **Análise**, a carga vai para a situação **Análise Completa** e é feita a descarga novamente clicando no botão **Descarregar**, liberando a carga para a **pesagem final** e depois permitindo que o processo seja finalizado. 

---

### 4.2.6 Carga Análise

Essa rotina tem como objetivo realizar a **análise completa das cargas de leite**, validando a qualidade do produto após o processo de descarga.

![[assets/Imagens Languiru/menuLeiteColetasCargaAnalise.png]]

Ao acessar a rotina, são exibidas **apenas as cargas que estão com a situação _Em Análise_**. Essa etapa ocorre **sempre após a descarga** da carga.

Na tela principal existe o botão **Análise**, que ao ser clicado abre a tela específica para realização da análise da carga.

![[botaoAnalise.png]]

Ao iniciar a **Análise**, o usuário terá acesso aos campos necessários para o preenchimento e acompanhamento das informações da carga (Os campos já vem preenchidos com os valores corretos). Os campos disponíveis são:

- [[#3.5.5 Motorista|Motorista]]: motorista vinculado a análise
    
- [[#3.5.4 Veículo|Veículo]]: veículo vinculado ao motorista e a carga atual
    
- [[#4.1.1 Rotas|Rota]]: rota atual
    

Compartimentos

Nesta seção são exibidos os compartimentos utilizados na carga. Alguns campos são **apenas informativos**, ou seja, não podem ser alterados e servem para exibir dados importantes da carga.  
Os **7 primeiros campos** são exclusivamente informativos:

- Compartimento do Veículo: informa o compartimento
    
- Número do Caneco
    
- Quantidade
    
- Densidade
    
- Peso Calculado
    
- Situação (altera conforme o avanço do processo)
    
- Status da Análise (altera conforme o avanço do processo)
    

Após esses campos, estão disponíveis os campos de **preenchimento da análise**, que registram os resultados laboratoriais e de qualidade do leite:

- Temperatura
    
- Alizarol: Normal ou Alterado
    
- Acidez
    
- Densidade
    
- Crioscopia
    
- Gordura
    
- Proteína
    
- Lactose
    
- Extrato Seco Desengordurado (ESD)
    
- Sólidos Totais
    
- Pesquisa de Antimicrobianos: Presença (+), Ausência (-) ou Não Aplicável
    
- Pesquisa de Reconstituintes: Presença (+), Ausência (-) ou Não Aplicável
    
- Pesquisa de Neutrabilidade de Acidez: Presença ou Ausência
    
- Fosfatase: Positivo ou Negativo
    
- Peroxidase: Positivo ou Negativo
    
- CBT
    
- CCS
    
- Destino do Leite: **Liberado ou Condenado**
    
    - Caso o leite seja **Condenado**, ele será descartado
        
- Silo de Armazenagem
    

Após a conclusão da análise, a situação da carga muda para **Análise Concluída** e depois ela é encaminhada novamente para a rotina de [[#4.2.5 Descarga|descarga]], que após ser **Descarregada**, a carga é liberada para **Pesagem Final**

Finalizada essa etapa, a carga retorna para [[#4.2.4 Pesagem|pesagem]] e após inserir os valores é **definitivamente finalizada** no sistema.

---

## 4.3 Análises

![[menuLeiteAnalises.png]]

### 4.3.1 Item

Essa rotina é destinada ao cadastro dos **itens de análise**, que representam os parâmetros ou características que podem ser avaliadas durante a análise do leite.

![[menuLeiteAnalisesItem.png]]

Os itens de análise são utilizados como base para a composição dos tipos de análise e para o registro dos resultados, garantindo que as avaliações sigam critérios previamente definidos.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** itens de análise. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Título**: título do item de análise.
    
- **Slug**: identificador único do item, utilizado internamente pelo sistema.
    
- **Situação**: define se o item está **Ativo** ou **Inativo**.
    
- **Tipo**: define o tipo de dado do item, podendo ser:
    
    - Texto
        
    - Inteiro
        
    - Decimal
        
    - Lista
        
    - Lista Múltipla
        
    - Data
        
    - Hora
        
- **Largura (col)**: define a largura do campo em colunas.
    
- **Largura no Grid (rem)**: define a largura do campo no grid, em rem.
    
- **Valor Default**: valor padrão atribuído ao item, quando aplicável.
    
- **Descrição**: descrição do item de análise.
    
- **Obrigatório**: indica, por meio de um checkbox, se o preenchimento do item é obrigatório.
    
- **Filtrável**: indica, por meio de um checkbox, se o item pode ser utilizado como filtro.
    
- **Visível na Consulta**: indica se o item será exibido nas telas de consulta.
    
- **Apenas Leitura**: indica se o item será apenas para visualização, não permitindo edição.
    
- **Mínimo**: valor mínimo permitido para o item.
    
- **Máximo**: valor máximo permitido para o item.

---

### 4.3.2 Tipo

Essa rotina tem como objetivo o cadastro dos **tipos de análise**, que definem o conjunto de itens que serão avaliados em uma determinada análise.

![[menuLeiteAnalisesTipo.png]]

Os tipos de análise permitem padronizar o processo analítico, garantindo que análises semelhantes sigam a mesma estrutura e critérios de avaliação.

Nessa tela, é possível realizar as ações de **Editar** e **Visualizar** os tipos de análise. Os campos disponíveis são:

![[botoesEditarVisualizar.png]]

- **Descrição**: descrição do tipo de análise.
    
- **Uso**: define a finalidade ou contexto de utilização do tipo de análise no sistema.
    
- **Itens**: conjunto de itens vinculados ao tipo de análise.
    
    - [[#4.3.1 Item|Item da Inspeção]]: itens de análise associados a este tipo de análise.
        
    - **Inspeção Grupo**: grupo de inspeção ao qual o item pertence, utilizado para organização dos itens dentro do tipo de análise.

---

### 4.3.3 Análise

Essa rotina é responsável pelo **registro das análises realizadas** a partir das amostras de leite coletadas nas cargas.

![[menuLeiteAnalisesAnalise.png]]

Por meio dessa rotina, o usuário executa e acompanha o processo de análise, associando os resultados obtidos aos itens e tipos de análise previamente cadastrados, garantindo o controle e o histórico das análises realizadas.

Nessa tela, é possível realizar as ações de **Nova Análise**, **Editar**, **Excluir** e **Visualizar** as análises. Ao clicar em nova análise aparecem todas as opções cadastradas anteriormente nos [[#4.3.2 Tipo|tipos de análises]]. Os campos disponíveis são:

![[botoesNovaAnaliseEditarExcluirVisualizar.png]]

- [[#4.3.2 Tipo|Tipo de Inspeção]]: tipo de análise selecionado, conforme os tipos previamente cadastrados.
    
- **Uso**: finalidade ou contexto da análise realizada.
    
- [[#4.1.4 Produtor|Produtor]]: produtor ao qual a análise está associada.
    
- **Data**: data em que a análise foi realizada.
    
- **Hora**: horário em que a análise foi realizada.
    
- **Observação**: campo livre para informações adicionais sobre a análise.
    
- **Itens**: conjunto de itens vinculados ao tipo de análise.
    
    - [[#4.3.1 Item|Item da Inspeção]]: itens de análise associados ao tipo selecionado.
        
    - **Valor**: valor informado para o item de análise.

---

## 4.4 Fechamento

![[menuLeiteFechamento.png]]

### 4.4.1 Títulos

Essa rotina é destinada ao gerenciamento dos **títulos financeiros** gerados a partir dos processos operacionais do sistema.

![[menuLeiteFechamentoTitulos.png]]

Nela, é possível acompanhar, organizar e encerrar os títulos relacionados aos lançamentos financeiros, permitindo o controle adequado dos valores envolvidos no fechamento e garantindo que todas as obrigações e registros financeiros estejam corretamente vinculados e finalizados.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** os títulos. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- Tipo: define se o título é **a Receber** ou **a Pagar**.
    
- [[#3.4.2 Filial|Filial]]: filial à qual o título financeiro está vinculado.
    
- [[#4.1.4 Produtor|Produtor]]: produtor relacionado ao título, quando aplicável.
    
- Número do Título: identificação numérica do título financeiro.
    
- Valor: valor monetário do título.
    
- Data de Emissão: data em que o título foi gerado.
    
- Data de Vencimento: data limite para pagamento ou recebimento do título.
    
- Observação: campo livre para informações adicionais relacionadas ao título.

---

### 4.4.2 Parâmetros

![[menuLeiteFechamentoParametros.png]]

#### 4.4.2.1 Proventos

Essa rotina é responsável pelo gerenciamento dos **proventos** gerados no sistema, permitindo o controle dos valores a serem apurados, distribuídos ou considerados nos processos de fechamento.

![[menuLeiteFechamentoParametrosProventos.png]]

Os proventos representam valores calculados a partir das regras definidas pelo sistema e são utilizados como base para composições financeiras, rateios e consolidações dentro do fechamento.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** proventos. Os campos disponíveis são: 

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição do provento.
    
- **Tipo**: define se o provento é do tipo **Débito** ou **Crédito**.

---

#### 4.4.2.2 Tipos de Fechamento

Essa rotina tem como objetivo o cadastro e a manutenção dos **tipos de fechamento**, que definem as regras e classificações utilizadas no processo de fechamento financeiro.

![[menuLeiteFechamentoParametrosTiposDeFechamento.png]]

Os tipos de fechamento permitem padronizar os processos de apuração, garantindo que os fechamentos sigam critérios previamente definidos e organizados conforme a necessidade do negócio.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** tipos de fechamento. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição do tipo de fechamento.
    
- **Tipo de Folha**: define o tipo de folha associada ao fechamento, podendo ser **Leite** ou **Frete**.
    
- **Proventos**: conjunto de proventos vinculados ao tipo de fechamento.
    
    - [[#4.4.2.1 Proventos|Provento]]: provento associado ao tipo de fechamento.
        
    - [[#5.2 Regras de Negócio|Regra de Negócio]]: regra de negócio aplicada ao provento.
        
    - **Situação**: define se o provento está **Ativo** ou **Inativo**.
        
    - **Soma Valor na Nota**: indica se o valor do provento será somado ao valor da nota (**Sim** ou **Não**).
        
    - **Ordem de Execução**: define a ordem em que o provento será aplicado durante o fechamento.

---

#### 4.4.2.3 Faixa de Valor

Essa rotina é destinada ao cadastro e gerenciamento das **faixas de valor** utilizadas nos processos de cálculo e fechamento do sistema.

![[menuLeiteFechamentoParametrosFaixaDeValor.png]]

As faixas de valor permitem definir intervalos que influenciam regras de cálculo, classificações ou aplicações específicas durante o fechamento, garantindo flexibilidade e precisão nos resultados apurados.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** faixas de valor. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição da faixa de valor.
    
- **Usa Índice 2**: indica, por meio de um checkbox, se a faixa utiliza o índice 2.
    
- **Usa Índice 3**: indica, por meio de um checkbox, se a faixa utiliza o índice 3.
    
- **Usa Classe**: indica, por meio de um checkbox, se a faixa utiliza classificação por classe.
    
- **Validade**: define o período de validade da faixa de valor.
    
    - **Início**: data de início da validade.  
	    
        Logo ao lado deste campo existe o botão **Duplicar**, que permite criar uma nova validade a partir da configuração atual.  
        
        ![[botaoDuplicar.png]]
        
    - **Itens**: conjunto de itens que compõem a faixa de valor dentro da validade.
        
        - **Limite**: limite máximo aplicado à faixa.
            
        - **Índice 1**: valor do índice 1.
            
        - **Índice 2**: valor do índice 2.
            
        - **Índice 3**: valor do índice 3.
            
        - **Classe**: classificação associada à faixa de valor.

---

### 4.4.3 Folha

![[menuLeiteFechamentoFolha.png]]

#### 4.4.3.1 Processar

A rotina de **Processar** é responsável por executar o **cálculo do processo de fechamento financeiro**, tanto para **Folha Leite** quanto para **Folha Frete**, com base nos **tipos de fechamento**, regras e parâmetros definidos no sistema.

![[menuLeiteFechamentoFolhaProcessar.png]]

Nessa tela, o usuário pode **iniciar novos processamentos** ou **visualizar fechamentos já realizados**, permitindo acompanhar os resultados, validar informações e identificar possíveis inconsistências antes da consolidação final.

Nessa tela, é possível realizar as ações de **Folha Leite**, **Folha Frete** e **Visualizar** os fechamentos.

![[botoesFolhaLeiteFolhaFreteVisualizar.png]]

Ao clicar na ação **Folha Leite**, é aberta a tela de cálculo do processo de fechamento referente ao **leite**, onde o usuário define os parâmetros que serão utilizados no processamento. Os campos disponíveis são:

- [[#4.4.2.2 Tipos de Fechamento|Tipos de Fechamento]]: tipo de fechamento que será aplicado no cálculo.
    
- **Tipo**: define se o processamento será:
    
    - **Efetivo**
        
    - **Simulado**
        
- **Competência**: período de referência do fechamento.
    
- [[#4.1.1 Rotas|Rotas]]: definição das rotas e produtores que participarão do processamento.
    
    - **Todas as Rotas**: indica, por meio de um checkbox, que todas as rotas serão consideradas.
        
    - **Rota X**: seleção de uma rota específica.
        
        - **Todos os [[#4.1 Produtores|Produtores]]**: indica que todos os produtores da rota serão considerados.
            
        - **Apenas o Produtor X da Rota**: permite selecionar um produtor específico dentro da rota.
		

Ao clicar na ação **Folha Frete**, é aberta a tela de cálculo do processo de fechamento referente ao **frete**, onde o usuário define os parâmetros que serão utilizados no processamento. Os campos disponíveis são:

- [[#4.4.2.2 Tipos de Fechamento|Tipos de Fechamento]]: tipo de fechamento que será aplicado no cálculo.
    
- **Tipo**: define se o processamento será:
    
    - **Efetivo**
        
    - **Simulado**
        
- **Competência**: período de referência do fechamento.
    
- [[#3.5.2 Transportadora|Transportadoras]]: definição das transportadoras e motoristas que participarão do processamento.
    
    - **Todas as Transportadoras**: indica, por meio de um checkbox, que todas as transportadoras serão consideradas.
        
    - **Transportadora X**: seleção de uma transportadora específica.
        
        - **Todos os [[#3.5.5 Motorista|Motoristas]]**: indica que todos os motoristas da transportadora serão considerados.
            
        - **Apenas o Motorista X da Transportadora**: permite selecionar um motorista específico dentro da transportadora.
        

Ao selecionar a ação **Visualizar** em um dos processos já executados, o sistema apresenta as informações do processamento realizado. Os campos exibidos são:

- [[#4.4.2.2 Tipos de Fechamento|Tipos de Fechamento]]: tipo de fechamento utilizado no processamento.
    
- **Tipo**: indica se o processamento foi **Efetivo** ou **Simulado**.
    
- **Competência**: período de referência do fechamento.
    
- **Erros do Cálculo**: bloco de código apenas para visualização, que exibe logs de possíveis erros ocorridos durante o processamento.
    
- **Resumo do Cálculo**: bloco de código que apresenta os arrays e estruturas de dados gerados pelo cálculo, servindo como apoio para conferência e auditoria do processamento.

---

#### 4.4.3.2 Lançamentos

Essa rotina é destinada ao gerenciamento dos **lançamentos financeiros** vinculados à folha, permitindo o controle e a organização dos valores que compõem o fechamento.

![[menuLeiteFechamentoFolhaLancamentos.png]]

Os lançamentos possibilitam ajustes, inclusões ou análises dos registros financeiros, garantindo que os valores processados reflitam corretamente a realidade operacional.

Nessa tela, é possível realizar a ação de **Visualizar** lançamentos. Os campos disponíveis são:

![[botaoVisualizar.png]]

- **Competência**: período de referência do lançamento.
    
- [[#4.4.2.2 Tipos de Fechamento|Processo de Fechamento]]: processo de fechamento ao qual o lançamento está vinculado.
    
- [[#4.1.4 Produtor|Produtor]]: produtor relacionado ao lançamento.
    
- **Valor Créditos**: valor total de créditos do lançamento.
    
- **Valor Débitos**: valor total de débitos do lançamento.
    
- **Proventos**: conjunto de proventos que compõem o lançamento.
    
    - [[#4.4.2.1 Proventos|Proventos]]: provento aplicado no lançamento.
        
    - **Quantidade**: quantidade utilizada para o cálculo do provento.
        
    - **Referência**: referência utilizada para identificação ou cálculo do provento.
        
    - **Valor**: valor calculado ou informado do provento.
        
- **Nota Fiscal**: informações relacionadas à nota fiscal do lançamento.
    
    - **Nota Fiscal**: identificação da nota fiscal.
        
        - **Situação**: situação da nota fiscal no processo, podendo assumir estados específicos do fluxo (por exemplo, _Aguardando NF do Produtor_, entre outros).
            
        - **Valor Total**: valor total da nota fiscal.
            
        - [[#4.4.3.3 Notas Fiscais|Nota do Produtor]]: nota fiscal vinculada ao produtor.
            
- **Acerto Financeiro**: informações relacionadas ao acerto financeiro do lançamento.
    
    - [[#4.4.1 Títulos|Título]]: título financeiro associado ao lançamento.

---

#### 4.4.3.3 Notas Fiscais

Essa rotina é responsável pelo **gerenciamento das notas fiscais** vinculadas aos lançamentos do fechamento financeiro, permitindo o acompanhamento da situação, conferência dos valores e integração das informações fiscais ao processo de fechamento.

![[menuLeiteFechamentoFolhaNotasFiscais.png]]

Nessa tela, é possível realizar as ações de **Editar**, **Visualizar** e **Sincronizar** notas fiscais.

![[botoesEditarVisualizar.png]]

![[botaoSincronizar.png]]

O botão **Sincronizar** é utilizado para **sincronizar a nota fiscal selecionada**, atualizando suas informações conforme a origem dos dados fiscais.

Campos Disponíveis

- [[#4.4.3.2 Lançamentos|Lançamento]]: lançamento financeiro ao qual a nota fiscal está vinculada.
    
- **Situação**: situação atual da nota fiscal no fluxo do sistema, podendo assumir estados específicos (por exemplo, _Aguardando NF do Produtor_).
    
- **Quantidade**: quantidade utilizada para composição da nota fiscal.
    
- **Valor Unitário**: valor unitário aplicado na nota fiscal.
    
- **Valor Total**: valor total da nota fiscal, calculado a partir da quantidade e do valor unitário.
    
- [[#4.4.3.3 Notas Fiscais|Nota do Produtor]]: nota fiscal informada ou vinculada pelo produtor.
    
- **Mensagem**: mensagens ou observações relacionadas à nota fiscal.
    
- **Dados da Nota**: informações detalhadas da nota fiscal, exibidas para conferência.

---

#### 4.4.3.4 Acerto Financeiro

Essa rotina tem como finalidade realizar o **acerto financeiro** da folha, consolidando os valores finais após o processamento, lançamentos e conferências.

![[menuLeiteFechamentoFolhaAcertoFinanceiro.png]]

O acerto financeiro assegura que os valores estejam corretos e prontos para quitação, pagamento ou integração com outros sistemas financeiros.

Nessa tela, é possível realizar a ação de **Visualizar** acerto financeiro. Os campos disponíveis são:

![[botaoVisualizar.png]]

- [[#4.4.3.2 Lançamentos|Lançamento]]: lançamento financeiro associado ao acerto.
    
- [[#4.4.1 Títulos|Título]]: título financeiro vinculado ao acerto.

---

#### 4.4.3.5 Imprimir

Essa rotina é destinada à **emissão e impressão de documentos e relatórios** relacionados ao fechamento financeiro, permitindo ao usuário gerar informações consolidadas de acordo com os filtros selecionados.

![[menuLeiteFechamentoFolhaImprimir.png]]

Ao acessar a rotina, a tela já é aberta com campos disponíveis para preenchimento, possibilitando definir os critérios que serão utilizados na geração dos documentos.
Essa tela já abre com campos para preencher:

- **Competência**: seleção do período de referência para a impressão.
    
- [[#4.1.1 Rotas|Rotas]]: seleção da rota para filtragem das informações.
    
- [[#4.1 Produtores|Produtores]]: seleção do produtor para filtragem das informações.

---

# 5. Recursos

![[menuRecursos.png]]

## 5.1 API

O módulo de **API** é responsável por gerenciar as **integrações do sistema com serviços externos**, permitindo a comunicação, troca de dados e automação de processos por meio de interfaces de programação.

Esse módulo centraliza as configurações necessárias para garantir segurança, padronização e controle das integrações utilizadas pelo sistema.

![[menuRecursosAPI.png]]

### 5.1.1 Provedor

Essa rotina é destinada ao cadastro e gerenciamento dos **provedores de API**, que representam as entidades responsáveis por disponibilizar serviços de integração ao sistema.

![[menuRecursosAPIProvedor.png]]

Os provedores permitem organizar e identificar a origem dos serviços integrados, facilitando a manutenção, o controle de acessos e a configuração das integrações.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** provedor. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição do provedor de API.
    
- **Slug**: identificador único do provedor, utilizado internamente pelo sistema.
    
- **URL Base**: endereço base utilizado para comunicação com o provedor.
    
- **Comunicação**: define o tipo de comunicação utilizada pelo provedor, podendo ser **SOAP** ou **REST**.
    
- **Padrão do Sistema**: indica, por meio de um checkbox (**Sim** ou **Não**), se o provedor é o padrão do sistema.
    
- **Situação**: define se o provedor está **Ativo** ou **Inativo**.

---

### 5.1.2 Serviço

Essa rotina é responsável pelo cadastro e gerenciamento dos **serviços de API** disponibilizados pelos provedores, permitindo configurar os pontos de integração utilizados pelo sistema conforme o tipo de comunicação adotado.

![[menuRecursosAPIServico.png]]

Nessa tela, é possível realizar as ações de **Novo Serviço**, **Editar**, **Excluir** e **Visualizar** serviço.

![[botoesNovoServiçoEditarExcluirVisualizar.png]]

Quando o serviço utiliza comunicação **SOAP**, os campos disponíveis são:

- [[#5.1.1 Provedor|Provedor]]: provedor de API ao qual o serviço está vinculado.
    
- **Descrição**: descrição do serviço.
    
- **Slug**: identificador único do serviço, utilizado internamente pelo sistema.
    
- **Situação**: define se o serviço está **Ativo** ou **Inativo**.
    
- **Padrão do Sistema**: indica se o serviço é o padrão do sistema (**Sim** ou **Não**).
    
- **URL Base**: endereço base utilizado para comunicação com o serviço.
    
- **Caminho**: caminho da operação SOAP.  
    Ao lado deste campo existe o botão **Obter Operações**, que permite buscar automaticamente as operações disponíveis no serviço.  
    
    ![[botaoObterOperacoes.png]]
    
- **Operação**: operação SOAP que será utilizada pelo serviço.
    

Quando o serviço utiliza comunicação **REST**, os campos disponíveis são:

- [[#5.1.1 Provedor|Provedor]]: provedor de API ao qual o serviço está vinculado.
    
- **Descrição**: descrição do serviço.
    
- **Slug**: identificador único do serviço, utilizado internamente pelo sistema.
    
- **Situação**: define se o serviço está **Ativo** ou **Inativo**.
    
- **Padrão do Sistema**: indica se o serviço é o padrão do sistema (**Sim** ou **Não**).
    
- **Método**: método HTTP utilizado pelo serviço (por exemplo, GET, POST, PUT, DELETE).
    
- **URL Base**: endereço base utilizado para comunicação com o serviço.
    
- **Serviço**: endpoint ou recurso REST que será consumido.

---

## 5.2 Regras de Negócio

O módulo de **Regras de Negócio** é responsável por definir, organizar e executar as **lógicas e condições** que influenciam o comportamento do sistema.

Por meio dessas regras, é possível automatizar decisões, cálculos e validações utilizadas em diferentes rotinas, garantindo padronização, flexibilidade e aderência às necessidades do negócio.

![[menuRecursosRegrasDeNegocio.png]]

### 5.2.1 Regra

Essa rotina é destinada ao cadastro e gerenciamento das **regras de negócio**, que representam as lógicas responsáveis por determinar como determinadas ações, cálculos ou validações devem ser executadas no sistema.

![[menuRecursosRegrasDeNegocioRegra.png]]

As regras podem ser reutilizadas em diferentes contextos, permitindo centralizar a lógica de negócio e facilitar a manutenção e evolução do sistema.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir**, **Visualizar** e **Executar** regra. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

![[botaoExecutar.png]]

- **[[#2.1 Sistema|Sistema]]**: sistema ao qual a regra de negócio está vinculada.
	
- **Nome**: nome identificador da regra, utilizado para facilitar sua identificação no sistema.
	
- **Slug**: identificador único da regra, utilizado internamente para referência técnica.
	
- **Situação**: define se a regra está **Ativa** ou **Inativa**.
	
- **Monitora Execução**: indica se a execução da regra será monitorada pelo sistema (Sim ou Não), permitindo o acompanhamento e registro das execuções.
	
- **Padrão do Sistema**: indica se a regra é considerada padrão do sistema (**Sim** ou **Não**).
	
- **Template (Twig)**: campo de código onde é definida a lógica da regra de negócio, utilizando a linguagem de template Twig.
	
- **Métodos Globais Disponíveis**: exibe a lista de métodos globais que podem ser utilizados dentro do Template (Twig) para construção da regra.

---

### 5.2.2 Associar Rotina

Essa rotina tem como objetivo **associar regras de negócio às rotinas do sistema**, definindo onde e quando cada regra deve ser aplicada.

![[menuRecursosRegrasDeNegocioAssociarRotina.png]]

Por meio dessa associação, o sistema consegue executar automaticamente as regras no momento correto do fluxo operacional, garantindo que os comportamentos definidos sejam respeitados em cada rotina.

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** associação de rotina. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **[[#2.2 Rotina|Rotina]]**: rotina do sistema onde a regra será aplicada.
    
- **[[#2.3 Ação|Ação]]**: ação da rotina que executará a regra.
    
- **Evento**: momento de execução da regra (**Antes** ou **Depois** da ação).
    
- [[#5.2 Regras de Negócio|Regra de Negócio]]: regra que será associada à rotina.
    
- **Observação**: informações adicionais sobre a associação.

---

### 5.2.3 Execuções

Essa rotina é responsável por **registrar e acompanhar as execuções das regras de negócio** realizadas pelo sistema.

![[menuRecursosRegrasDeNegocioExecucoes.png]]

Nela, é possível visualizar quando uma regra foi executada, em qual contexto e com quais resultados, facilitando auditorias, análises de comportamento e identificação de possíveis inconsistências.

Nessa tela, é possível realizar a ação de **Visualizar** execuções. Os campos disponíveis são:

![[botaoVisualizar.png]]

- **[[#5.2 Regras de Negócio|Regra de Negócio]]**: regra de negócio executada.
    
- **[[#2.6 Usuário|Usuário]]**: usuário responsável pela execução.
    
- **[[#2.2 Rotina|Rotina]]**: rotina onde a regra foi executada.
    
- **[[#2.3 Ação|Ação]]**: ação da rotina que disparou a execução.
    
- **Log**: bloco de código com o registro da execução.
    
- **Debug**: bloco de código com informações detalhadas para análise.

---

## 5.3 E-mail

Este módulo é responsável pelo gerenciamento e envio de e-mails pelo sistema, permitindo configurar parâmetros de envio e executar comunicações automáticas ou manuais conforme as regras definidas.

![[menuRecursosEmail.png]]

### 5.3.1 Enviar E-mail

Essa rotina é destinada ao **envio de e-mails pelo sistema**, permitindo disparar mensagens para destinatários definidos, seja de forma manual ou automática, conforme os fluxos do sistema.

![[menuRecursosEmailEnviarEmail.png]]

Logo ao entrar nessa rotina, aparecem os seguintes campos:

- **Servidor**: servidor de e-mail utilizado para o envio da mensagem.
    
- **De**: endereço de e-mail do remetente.
    
- **Para**: endereço(s) de e-mail do(s) destinatário(s).
    
- **Assunto**: título do e-mail.  
	
    Ao lado deste campo, está disponível o botão **CC e CCO**, que ao serem acionados exibem campos adicionais:
	
	![[botaoCCeCCO.png]]
    
    - **CC (Separar com vírgula)**: destinatários que receberão uma cópia do e-mail.
        
    - **CCO (Separar com vírgula)**: destinatários que receberão uma cópia oculta do e-mail.
    
- **Anexos**: permite adicionar arquivos para envio junto ao e-mail.
    
- **Template**: modelo de e-mail a ser utilizado no corpo da mensagem.
    
- **Mensagem**: conteúdo do e-mail a ser enviado.

---

### 5.3.2 Configuração

Essa rotina tem como objetivo o **cadastro e gerenciamento das configurações de e-mail do sistema**, como parâmetros necessários para o envio das mensagens.

![[menuRecursosEmailConfiguracao.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** configurações de e-mail. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: identificação da configuração de e-mail.
    
- **Protocolo**: protocolo utilizado para comunicação com o servidor de e-mail (**SMTP**, **POP3** ou **IMAP**).
    
- **Servidor**: endereço do servidor de e-mail.
    
- **Segurança (SSL/TLS)**: tipo de segurança utilizada na conexão (**Sem Criptografia**, **SSL** ou **TLS**).
    
- **Porta**: porta de comunicação do servidor de e-mail.
    
- **Usuário**: usuário utilizado para autenticação no servidor.
    
- **Senha**: senha do usuário para autenticação.
    
- **Situação**: define se a configuração está **Ativa** ou **Inativa**.
    
- **Principal**: indica se a configuração é a principal do sistema (**Sim** ou **Não**).

---

## 5.4 Personalização de Dados

Este módulo é responsável pela **configuração e personalização de dados no sistema**, permitindo agrupar, organizar e relacionar informações de acordo com as necessidades das rotinas, proporcionando maior flexibilidade e adaptação do sistema às regras de negócio.

![[menuRecursosPersonalizacaoDeDados.png]]

### 5.4.1 Grupo de Dados

Essa rotina é destinada ao **cadastro e gerenciamento de grupos de dados**, que representam conjuntos de informações utilizadas para personalização e organização dos dados no sistema.

![[menuRecursosPersonalizacaoDeDadosGrupoDeDados.png]]

Por meio dessa rotina, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** grupos de dados. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição do grupo de dados.
    
- **Nome**: nome do grupo de dados.
    
- **Tipo**: define se o grupo será do tipo **Campo** ou **Grid**.
    
- **Situação**: define se o grupo de dados está **Ativo** ou **Inativo**.

---

### 5.4.2 Rotina x Grupo de Dados

Essa rotina tem como objetivo **associar grupos de dados às rotinas do sistema**, definindo quais conjuntos de informações estarão disponíveis ou aplicáveis em cada rotina.

![[menuRecursosPersonalizacaoDeDadosRotinaXGrupoDeDados.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** associações entre rotinas e grupos de dados. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **[[#5.4.1 Grupo de Dados|Grupo de Dados]]**: grupo de dados a ser associado.
    
- **[[#2.2 Rotina|Rotina]]**: rotina do sistema vinculada ao grupo de dados.

---

### 5.4.3 Item de Grupo de Dados

Essa rotina é responsável pelo **cadastro e gerenciamento dos itens que compõem um grupo de dados**, permitindo definir e manter as informações individuais pertencentes a cada grupo.

![[menuRecursosPersonalizacaoDeDadosItemDeGrupoDeDados.png]]

Por meio dessa rotina, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** itens de grupo de dados. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **[[#5.4.1 Grupo de Dados|Grupo de Dados]]**: grupo de dados ao qual o item pertence.
    
- **Título**: título exibido para o item.
    
- **Nome**: identificador do item.
    
- **Ordem**: ordem de exibição do item.
    
- **Tipo**: tipo do dado do item (lista, decimal, texto, inteiro, entre outros).
    
- **Situação**: define se o item está **Ativo** ou **Inativo**.
    
- **Largura (col)**: largura do campo em colunas.
    
- **Largura no Grid (rem)**: largura do item quando exibido em grid.
    
- **Valor Default**: valor padrão atribuído ao item.
    
- **Descrição**: descrição do item.
    
- **Obrigatório**: define se o preenchimento do item é obrigatório.
    
- **Filtrável**: indica se o item pode ser utilizado como filtro.
    
- **Visível na Consulta**: define se o item será exibido nas consultas.
    
- **Apenas Leitura**: define se o item será somente para visualização.
    
- **Itens da Lista**: lista de valores disponíveis quando o tipo do item for **Lista**.  
	
    Ao lado tem o botão de adicionar item, que ao ser clicado adiciona mais um item para preenchimento com os campos abaixo.
	
	![[botaoAdicionarItem.png]]
	
    - **Valor**: valor do item da lista.
        
    - **Descrição**: descrição do item da lista.
        
    - **Ordem**: ordem de exibição do item da lista.
        
    - **Situação**: define se o item da lista está **Ativo** ou **Inativo**.

---

## 5.5 Arquivos

Este módulo é responsável pelo **gerenciamento de arquivos no sistema**, permitindo configurar provedores de armazenamento e definir campos relacionados ao uso e controle de arquivos nas rotinas do sistema.

![[menuRecursosArquivos.png]]

### 5.5.1 Provedores

Essa rotina é destinada ao **cadastro e gerenciamento dos provedores de arquivos**, que definem onde e como os arquivos serão armazenados e acessados pelo sistema.

![[menuRecursosArquivosProvedores.png]]

Por meio dessa rotina, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** provedores de arquivos. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: identificação do provedor de arquivos.
    
- **Situação**: define se o provedor está **Ativo** ou **Inativo**.
    
- **Driver**: tipo de armazenamento utilizado pelo provedor (**Banco de Dados**, **Diretório Público**, **Amazon S3** ou **Google**).
    
- **Principal**: indica se o provedor é o principal do sistema (**Sim** ou **Não**).

---

### 5.5.2 Campos

Essa rotina tem como objetivo o **cadastro e gerenciamento dos campos de arquivos**, permitindo definir características e comportamentos relacionados ao uso de arquivos nas rotinas do sistema.

![[menuRecursosArquivosCampos.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** campos de arquivos. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição do campo de arquivo.
    
- **Slug**: identificador único do campo, utilizado internamente pelo sistema.
    
- **[[#5.5.1 Provedores|Provedor]]**: provedor de arquivos utilizado pelo campo.
    
- **Configurações**: parâmetros adicionais do campo de arquivo:
    
    - **Extensões Permitidas**: tipos de arquivos aceitos.
        
    - **Tamanho Máximo (em KB)**: tamanho máximo permitido para cada arquivo.
        
    - **Quantidade Mínima (Anexos)**: quantidade mínima de arquivos exigida.
        
    - **Quantidade Máxima (Anexos)**: quantidade máxima de arquivos permitida.

---

## 5.6 Integração

Este módulo é responsável pela **configuração e gerenciamento das integrações entre o sistema e sistemas externos**, permitindo definir parâmetros, controles e mapeamentos necessários para a comunicação entre as partes.

![[menuRecursosIntegracao.png]]

### 5.6.1 Sistema Integração

Essa rotina é destinada ao **cadastro e gerenciamento dos sistemas integrados**, representando os sistemas externos ou internos que se comunicam com a aplicação.

![[menuRecursosIntegracaoSistemaIntegracao.png]]

Por meio dessa rotina, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** sistemas de integração. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **Descrição**: descrição do sistema de integração.
    
- **Sigla Sistema**: sigla utilizada para identificar o sistema integrado.
    
- **Situação**: define se o sistema está **Ativo** ou **Inativo**.

---

### 5.6.2 Chaveamento

Essa rotina tem como objetivo o **gerenciamento do chaveamento das integrações**, permitindo definir chaves, identificadores e regras utilizadas na comunicação entre os sistemas integrados.

![[menuRecursosIntegracaoChaveamento.png]]

Nessa tela, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** chaveamentos de integração. Os Campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **[[#5.6.1 Sistema Integração|Sistema Integração]]**: sistema de integração relacionado ao chaveamento.
    
- **[[#2.1 Sistema|Sistema]]**: sistema interno vinculado ao chaveamento.
    
- **[[#2.2 Rotina|Rotina]]**: rotina associada ao chaveamento.
    
- **[[#2.6 Usuário|Usuário]]**: usuário relacionado ao chaveamento.
    
- **Chave Interna**: chave utilizada internamente pelo sistema.
    
- **Chave Externa**: chave utilizada pelo sistema externo.
    
- **Chave Externa Composição**: bloco de código que define a composição da chave externa.

---

## 5.7 Processos Automáticos

Este módulo é responsável pelo **gerenciamento de processos executados automaticamente pelo sistema**, permitindo configurar rotinas que são disparadas sem intervenção manual, conforme regras e condições definidas.

![[menuRecursosProcessosAutomaticos.png]]

### 5.7.1 Processo Automático

Essa rotina é destinada ao **cadastro e gerenciamento de processos automáticos**, que definem tarefas executadas pelo sistema de forma periódica ou baseada em eventos.

![[menuRecursosProcessosAutomaticosProcessoAutomatico.png]]

Por meio dessa rotina, é possível realizar as ações de **Cadastrar**, **Editar**, **Excluir** e **Visualizar** processos automáticos. Os campos disponíveis são:

![[botoesCadastrarEditarExcluirVisualizar.png]]

- **[[#2.6 Usuário|Usuário]]**: usuário responsável pelo processo.
    
- **[[#3.4.2 Filial|Filial]]**: filial onde o processo será executado.
    
- **[[#5.2 Regras de Negócio|Regra de Negócio]]**: regra de negócio associada ao processo.
    
- **Descrição**: descrição do processo automático.
    
- **Data Criação**: data de criação do processo.
    
- **Data Inicial**: data de início da execução do processo.
    
- **Data Final**: data final da execução do processo.
    
- **Situação**: define se o processo está **Ativo** ou **Inativo**.
    
- **Período Exec. Inicial**: data e hora inicial do período de execução.
    
- **Período Exec. Final**: data e hora final do período de execução.
    
- **Periodicidade**: define a frequência de execução do processo (**Minuto**, **Hora**, **Diário**, **Semanal**, **Mensal** ou **Anual**).
    
- **Hora Inicial**: horário inicial para execução do processo.
    
- **A Cada**: intervalo de execução em minutos.
    
- **Parâmetros**: bloco de código com os parâmetros utilizados na execução do processo.

---

# 6. Dicionário de Dados

- **Token**: é um identificador de segurança que permite ao sistema **reconhecer e validar** o acesso a determinados serviços.
- **Log**: registro de informações sobre a execução do sistema, usado para monitorar ações e identificar erros.
- **Array**: estrutura de dados que armazena vários valores em uma única variável, organizados por índice.
- **URL**: endereço que identifica e permite acessar um recurso na internet, como uma  página ou serviço.
- **Slug**: parte legível da URL, geralmente derivada de um nome ou título, usada para identificar o recurso de forma simples e amigável.
- **Checkbox**: campo de seleção que permite ao usuário marcar ou desmarcar uma opção, geralmente representando valores verdadeiro ou falso.
- **SOAP**: protocolo de comunicação entre sistemas que utiliza XML e regras rígidas para troca de mensagens.
- **REST**: estilo de arquitetura para APIs que usa HTTP e operações simples (como GET e POST) para comunicação entre sistemas, geralmente com dados em JSON.
