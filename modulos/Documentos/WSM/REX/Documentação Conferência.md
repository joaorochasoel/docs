# Sumário

1. [[#1. Conferência|Conferência]]
2. [[#2. Dashboard|Dashboard]]
3. [[#3. Consultar|Consultar]]
	1. [[#3.1 Usuários|Usuários]]
	2. [[#3.2 Notas Fiscais|Notas Fiscais]]
4. [[#4. Dicionário de Dados|Dicionário de Dados]]
# 1. Conferência

O módulo de **Conferência** é responsável pela **conferência de entrada de mercadorias**, realizada de forma **cega**, ou seja, sem que o operador tenha acesso prévio às quantidades esperadas.  

A conferência é feita com base na **Nota Fiscal (NF)**, garantindo maior confiabilidade, redução de erros e maior controle sobre os itens que ingressam no estoque.

## 2. Dashboard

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

## 3. Consultar

## 3.1 Usuários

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

## 3.2 Notas Fiscais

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

---

# 4. Dicionário de Dados

- **ERP (Enterprise Resource Planning):** Sistema de gestão central da empresa que integra dados fiscais e de estoque, servindo como a fonte primária de informações para o WMS.
    
- **WMS (Warehouse Management System):** Software especializado na gestão e automação de todas as operações do armazém.
    
- **Job de Sincronização:** Processo automático que executa em segundo plano para realizar a troca de dados (importação/exportação) entre o ERP e o WMS.
    
- **Chave da Nota:** Identificador numérico único de 44 dígitos que representa a Nota Fiscal Eletrônica (NF-e) na base de dados nacional.
    
- **Modal:** Janela de interface que se sobrepõe à tela atual para execução de uma tarefa específica ou exibição de informações sem trocar de página.
    
- **Switch:** Componente de interface (chave liga/desliga) utilizado para ativar ou desativar filtros e parâmetros específicos.
    
- **Select:** Campo de formulário que permite a seleção de uma ou mais opções dentro de uma lista pré-definida de dados.
    
- **QR Code (Quick Response Code):** Código de barras bidimensional de alta densidade utilizado para identificação rápida de produtos, endereços e embalagens via coletores ou câmeras.
    
- **Login / Autenticação:** Processo de verificação de identidade do usuário através de credenciais (e-mail e senha) para garantir a segurança dos dados.
    
- **Log / Histórico:** Registro eletrônico de todas as transações e alterações realizadas no sistema, contendo data, hora e o usuário responsável.