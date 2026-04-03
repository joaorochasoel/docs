# Visão Geral

O aplicativo de **Expedição** tem como objetivo organizar e facilitar o processo de leitura, separação e conferência de cargas e produtos pelos operadores. Através do app, o usuário pode escanear uma carga e, em seguida, realizar a leitura dos itens associados a ela, adicionando os produtos um a um até que todos os itens pendentes sejam devidamente conferidos. Após a conclusão desse processo, a carga pode ser finalizada e expedida.

Além do fluxo padrão de expedição, o aplicativo conta com a funcionalidade de **Montagem de Caixas**. Essa funcionalidade segue a mesma lógica da expedição convencional, porém com uma diferença fundamental: ao escanear os QR Codes nesse modo, o usuário realiza, no ambiente físico, a montagem real de uma caixa contendo os itens lidos. Durante esse processo, os produtos são separados, embalados e associados à caixa montada. Ao final, é possível imprimir uma etiqueta que identifica a caixa e descreve os itens que foram inseridos nela.

---

# Licença

Ao acessar o aplicativo pela primeira vez, o usuário deverá informar uma **licença válida** para habilitar o uso do sistema. Nesse momento, será exibido um **modal** na tela contendo um campo para digitação da licença e um botão de confirmação (**OK**) para prosseguir.

![[licençaGram.png]]

O aplicativo realiza a validação da licença informada e, após a confirmação, libera o acesso às funcionalidades disponíveis.

Exemplos de Licenças

- `500gramserv` | Ambiente de Produção
    
- `500gramH` | Ambiente de Homologação

---

# Login

Nesta tela, o usuário deve informar seu **login** e **senha** para acessar o aplicativo e iniciar sua utilização. Abaixo dos campos de credenciais, há a opção **“Lembrar de mim”**, que pode ser ativada para que, nos próximos acessos, o login e a senha sejam automaticamente preenchidos.

Após o preenchimento dos campos, o usuário deve clicar no botão **Login** para realizar a autenticação e entrar no sistema.

![[loginGram.png]]

---

# Carregamento

Após realizar o login, o usuário é direcionado para a tela de **Carregamento**, que apresenta as opções iniciais de operação do aplicativo. Nessa tela, o usuário pode:

- Clicar no **ícone de câmera** para escanear o **QR Code de uma carga**;
    
- Selecionar uma carga já listada e utilizar o botão **Finalizar** para concluir sua expedição, caso esteja apta para finalização.
    

![[carregamentoCargaGram.png]]

Ao optar por escanear uma carga, a **câmera do dispositivo** é aberta na tela, permitindo a leitura do QR Code. Após a leitura bem-sucedida, a carga é automaticamente adicionada à listagem exibida. Com a carga visível na lista, o usuário pode selecioná-la para avançar para a próxima etapa do processo.

![[carregamentoCamera.png]]

---

# Expedição

Na tela de **Expedição**, o usuário pode realizar todas as ações relacionadas à conferência e separação dos produtos de uma carga previamente escaneada.

**Listagem de Produtos**

Ao acessar a tela, é exibida uma **lista de produtos** pertencentes à carga selecionada. Essa listagem apresenta, para cada produto:

- **Nome do produto**;
    
- **Quantidade necessária** para a expedição;
    
- **Status visual da cota**.
    

Quando a quantidade exigida de um produto é totalmente atingida, o aplicativo destaca esse item em **verde**, indicando que não é mais necessário adicioná-lo à carga.

![[expedicaoGram.png]]

**Leitura de Itens**

A tela disponibiliza uma área destinada à **leitura de códigos**, onde o usuário pode escolher, por meio de um **switch**, entre leitura de **Barcode** ou **QR Code**.

Após escanear um código, o aplicativo exibe duas opções de ação:

![[escanearProduto.png]]

- **❌ Excluir**: descarta o item escaneado;
    
- **✅ Confirmar**: adiciona o item escaneado ao respectivo produto da carga.
    

**Ações Principais da Tela**

A tela de Expedição possui **quatro ações principais**, acessíveis por botões fixos, além de ações condicionais após a leitura de itens.

**Ações Fixas**

Os botões disponíveis são:

![[botoesExpediçao.png]]

- **Preferência de Impressão** (ícone de impressora):  
    Abre um modal com a lista de impressoras disponíveis para impressão de etiquetas. O usuário pode:
	
	![[preferenciaDeImpressao.png]]
	
    - Selecionar uma impressora como padrão;
        
    - Ativar ou desativar a opção **“Imprimir itens individualmente”**;
        
    - Salvar ou cancelar as preferências configuradas.
        
- **Histórico de Caixas** (ícone de relógio):  
    Abre uma tela contendo o histórico completo das caixas montadas, exibindo as informações correspondentes de cada caixa.  
    Nessa tela, é possível utilizar a opção **“Reimprimir etiqueta”** para realizar uma nova impressão, quando necessário. Para retornar à tela de expedição, o usuário deve clicar no botão **Fechar**.
	
	![[historicoDeCaixas.png]]
	
- **Montagem de Caixa** (ícone de caixa):  
    Redireciona o usuário para a tela de [[#Montagem de Caixa]].
    
- **Finalizar**:  
    Conclui o processo de expedição.  
    Esse botão só fica disponível após todas as cotas de produtos serem completamente preenchidas. Ao finalizar, o sistema gera uma **etiqueta contendo todos os itens presentes na carga**, permitindo o envio da mesma.

---

# Montagem de Caixa

A tela de **Montagem de Caixa** possui uma interface semelhante à tela de **Expedição**, porém com uma finalidade distinta. Nesse fluxo, cada leitura realizada pelo usuário representa a ação física de **separar e inserir um produto dentro de uma caixa específica**.

**Funcionamento**

Ao escanear um código nessa tela, o usuário indica que determinado produto está sendo colocado na caixa em montagem. Esse processo pode ser repetido quantas vezes forem necessárias, até que todos os itens desejados sejam adicionados à caixa.

Os produtos exibidos nessa tela aparecem **exclusivamente após serem escaneados**. Após a finalização da caixa, esses produtos deixam de ser exibidos na tela de montagem.

**Finalização da Caixa**

Após concluir a inclusão dos produtos, o usuário deve clicar no botão **“Finalizar caixa e imprimir”**. Ao executar essa ação:

- Caso as **preferências de impressão** ainda não tenham sido configuradas, o aplicativo abrirá automaticamente a tela de configuração para que o usuário realize os ajustes necessários;
    
- Após a configuração (ou caso já exista uma configuração prévia), a caixa é finalizada;
    
- Uma **etiqueta** é gerada e enviada para impressão;
    
- O usuário é redirecionado para a tela de **Histórico de Caixas**, onde é possível visualizar a caixa recém-montada e confirmar o envio da etiqueta.
    

![[montagemDeCaixas.png]]

**Integração com a Expedição**

As quantidades de produtos informadas durante a montagem da caixa são automaticamente refletidas na tela de **Expedição**, atualizando as cotas de acordo com os itens adicionados à caixa.

**Leitura de Códigos**

Assim como na tela de Expedição, o usuário pode realizar a leitura de **QR Codes** e **Barcodes**, seguindo o mesmo comportamento de leitura e confirmação dos itens escaneados.

---

# Fila de Leituras

A **Fila de Leituras** não corresponde a uma tela específica, mas sim a uma **seção informativa** exibida quando ocorre algum erro durante o processo de leitura de um produto.

![[filaDeLeituras.png]]

Sempre que um produto escaneado apresentar falha no processamento, essa seção é apresentada ao usuário contendo:

- A **descrição do erro** ou o **motivo da falha** ocorrida;
    
- As opções de ação disponíveis para o tratamento do item com erro.
    

**Ações Disponíveis**

Para cada item listado na Fila de Leituras, o usuário pode escolher entre:

- **Reenviar**: realiza uma nova tentativa de envio e processamento do produto escaneado;
    
- **Descartar**: remove o produto da fila, desconsiderando o item escaneado.
    

**Disponibilidade**

A Fila de Pedidos pode ser exibida tanto na tela de **Expedição** quanto na tela de **Montagem de Caixa**, garantindo que o usuário possa tratar erros de leitura em qualquer etapa do fluxo operacional.