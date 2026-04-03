

Documento de Especificação de Requisitos
## [EMPRESA] – App Expedição 1.0
 


## Sumário

1. Introdução e Visão Geral do Sistema
2. Dicionário de Dados
3. Usuários do Sistema
4. Requisitos do Sistema
5. Detalhamento dos Requisitos do Sistema
6. Modelos do Sistema







## 1. INTRODUÇÃO E VISÃO GERAL DO SISTEMA
O App de Expedição  tem como objetivo apoiar a separação e conferência de cargas no
processo de distribuição. Ele permite ao operador bipar (ler via código de barras ou QR Code) a carga e seus itens, validar dados no ERP e registrar a separação, garantindo maior confiabilidade, rastreabilidade e agilidade no processo logístico.
O sistema interage diretamente com o ERP, validando as informações de carga e item em tempo real, e registrando os resultados da conferência.

## 2. DICIONÁRIO DE DADOS
Esta seção busca definir termos usados no decorrer do documento, facilitando o
entendimento dele. Os termos aqui descritos estão relacionados às rotinas do processo
de expedição e podem incluir dados específicos do ERP e do App de Expedição.

| Dado      | Significado                                                                                                                              |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Item      | Produto pertencente a uma carga<br>que  deve  ser  bipado  e  conferido<br>pelo operador.<br>                                            |
| Bipagem   | Ação   de   leitura   do   código   de<br>barras  ou  QR  Code  da  carga  ou<br>item  realizada pelo  operador  no<br>App de Expedição. |
| ERP       | Sistema  de  gestão  integrado  que<br>armazena e valida as informações<br>de cargas e itens.                                            |
| Separação | Processo   de   conferência   física<br>dos itens da carga em<br>comparação com os itens<br>previstos no ERP.                            |
| Carga     | Conjunto de itens agrupados para<br>expedição. Cada carga possui um<br>identificador único no ERP.<br>                                   |

## 3. USUÁRIOS DO SISTEMA
Essa seção descreve todos os usuários do sistema, através do seu papel e da
sua   responsabilidade. Devem   ser   explícitas   possíveis   diferenças   de   papéis   de
permissões de usuário.


| Usuário   | Descrição                                                                                                                                                                                                                                            |     | Responsabilidades                                                                                                                                                                                                                                                                                                                    |     |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --- |
| Expedidor | Usuário principal do sistema,<br>responsável por executar as<br>atividades operacionais de<br>conferência e separação. Seu<br>papel está diretamente ligado<br>ao manuseio físico dos produtos<br>e ao registro digital das etapas<br>no aplicativo. |     | - Realizar a bipagem das<br>cargas e itens através de<br>código de barras ou QR Code.<br>- Validar, via aplicativo, se as<br>cargas e itens conferem<br>com os dados do ERP.<br>- Registrar no sistema a<br>separação de cada item<br>confirmado.<br>- Encerrar a separação da<br>carga após a conferência<br>de todos os itens.<br> |     |
|           |                                                                                                                                                                                                                                                      |     |                                                                                                                                                                                                                                                                                                                                      |     |

## 4. REQUISITOS DO SISTEMA
4.1 Requisitos Gerais do Sistema

| ID     | Descrição                                                                                                                                                       | Versão | Data           | Fonte | Responsável pelo Levantamento |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------- | ----- | ----------------------------- |
| RG-01  | O sistema deve permitir<br>que o usuário (expedidor)<br>realize login utilizando<br>suas credenciais do ERP.                                                    | 1.0    | {{00/00/2000}} |       |                               |
| RG-02  | O sistema deve permitir a<br>leitura de um QR Code<br>presente no relatório de<br>separação (Gerado pelo<br>ERP) para iniciar a<br>conferência de uma<br>carga. | 1.0    | {{00/00/2000}} |       |                               |
| RG-03  | Após a leitura do QR<br>Code da carga, o sistema<br>deve consultar o ERP<br>para validar a existência<br>e o status da carga.                                   | 1.0    | {{00/00/2000}} |       |                               |
| RG-04  | Caso a carga seja<br>inválida ou não<br>encontrada no ERP, o<br>sistema deve exibir uma<br>mensagem de erro ao<br>usuário.                                      | 1.0    | {{00/00/2000}} |       |                               |
| RG-05  | Após validar a carga, o<br>sistema deve habilitar a<br>função de bipar os itens<br>pertencentes a ela.                                                          | 1.0    | {{00/00/2000}} |       |                               |
| RG-06  | A cada item bipado, o<br>sistema deve validar no<br>ERP se o item pertence à<br>carga que está em conferência e se<br>quantidade informada<br>está correta.     | 1.0    | {{00/00/2000}} |       |                               |
| RG-07  | Se o item for inválido, o<br>sistema deve apresentar<br>uma mensagem de<br>confirmação ao usuário.                                                              | 1.0    | {{00/00/2000}} |       |                               |
| RG-08  | Para cada item válido, o<br>sistema deve gravar a<br>informação de separação<br>no ERP.                                                                         | 1.0    | {{00/00/2000}} |       |                               |
| RG-09  | O sistema deve permitir<br>que o usuário finalize o<br>processo de separação<br>da carga.                                                                       | 1.0    | {{00/00/2000}} |       |                               |
| RG-010 | O sistema deve exibir um<br>contador geral para a<br>carga, atualizando-o em<br>tempo real a cada item<br>conferido.                                            | 1.0    | {{00/00/2000}} |       |                               |
| RG-011 | O sistema deve fornecer<br>feedback visual,<br>alterando a cor de um<br>item para verde quando<br>sua contagem for<br>concluída.                                | 1.0    | {{00/00/2000}} |       |                               |
| RG-012 | O sistema deve permitir<br>que o usuário finalize a<br>separação mesmo que<br>nem todos os itens<br>tenham sido conferidos,<br>registrando a<br>divergência.    | 1.0    | {{00/00/2000}} |       |                               |
| RG-013 | O sistema deve exibir um<br>contador para o item,<br>atualizando-o em tempo real a cada item<br>conferido.                                                      | 1.0    | {{00/00/2000}} |       |                               |
| RG-014 | O sistema deve fornecer<br>feedback visual,<br>alterando a cor de uma<br>carga para verde quando<br>concluída.                                                  | 1.0    | {{00/00/2000}} |       |                               |



## 5. DETALHAMENTO DOS REQUISITOS DO SISTEMA
5.1 Detalhamento dos Requisitos Gerais do Sistema

## DG-01 - Fluxo de Autenticação do Usuário [RG-01]
## DESCRIÇÃO SUCINTA
O usuário informa as credenciais cadastradas no ERP, o sistema valida as credenciais
através do WebService de autenticação.

## ATORES
- Expedidor
- ERP

## PRÉ-CONDIÇÕES
- Ter acesso a internet

## PÓS-CONDIÇÕES
O   usuário   é   autenticado   com sucesso e direcionado para a tela principal de leitura de carga.

## FLUXO BÁSICO
- O expedidor abre o aplicativo e visualiza a tela de login.
- O Usuário digita as credenciais existentes no ERP. [RG-01]
- O sistema se comunica com o ERP através do WebService AuthenticateJAAS e faz a validação das credenciais informadas.
	- Caso o usuário tenha selecionado "Lembrar de Mim" o sistema persiste suas credenciais localmente.
- O ERP valida as credenciais e retorna uma confirmação de sucesso.
- O sistema navega para a tela inicial, que ativa a câmera para a leitura do QR Code da carga.

## EXCEÇÃO AO PASSO (3) - LOGIN INVÁLIDO
- O sistema exibe uma notificação de erro “Erro de Autenticação” a mensagem devolvida pelo WebService.
	- O Sistema não armazena as credenciais mesmo que o usuário tenha selecionado "Lembrar de Mim".
- O Fluxo retorna para o Passo 2.

## EXCEÇÃO AO PASSO (3) - FALHA DE COMUNICAÇÃO
- O sistema não consegue se comunicar com o serviço do ERP.
- O  sistema  exibe  uma notificação ao  expedidor,  como  "Erro  de  conexão. Verifique a rede."
- O Fluxo retorna para o Passo 2.

## DG-02 - Fluxo de Validação da Carga [RG-02, RG-03, RG-04, RG-05]
## DESCRIÇÃO SUCINTA
O  expedidor  inicia  o processo  lendo  o QR  Code de uma  carga. O  sistema  busca  e
exibe os  dados  da  carga  após  validá-la  junto ao ERP,  preparando para  a  etapa de
conferência dos itens.

## ATORES
- Expedidor
- ERP

## PRÉ-CONDIÇÕES
- O     expedidor     deve estar   autenticado   no sistema  (fluxo  DG-01 concluído).
- O relatório de separação  com  o  QR Code  da  carga  deve estar disponível.

## PÓS-CONDIÇÕES
A carga é validada com sucesso e   o   sistema  está   pronto   para navegar para a tela de conferência de itens.

## FLUXO BÁSICO

- Na tela "Carregamento", o expedidor aciona o ícone da câmera para iniciar a leitura do QR Code do relatório de carga. [RG-02]
- O aplicativo captura a imagem, captura o QR Code e envia conteúdo para o ERP realizar a validação.
- O ERP confirma a validade da carga e retorna seus dados principais (ID, Cliente, Pedido). [RG-03]
- O aplicativo preenche o campo "Carga ID" e exibe as informações do cliente na lista "Clientes" da mesma tela.
- O expedidor seleciona a carga na lista para avançar, e o sistema navega para a tela "Expedição". [RG-05]

## EXCEÇÃO AO PASSO (3) – CARGA INVÁLIDA
- O ERP retorna um erro indicando que a carga é inválida.
- O sistema exibe uma mensagem de erro ao expedidor. [RG-04]
- O Fluxo retorna para o Passo 1.

## DG-03 - Fluxo de Conferência de Itens [RG-06, RG-07, RG-08, RG-10, RG- 11, RG-13, RG-14]
## DESCRIÇÃO SUCINTA
Na tela de expedição, o expedidor confere cada item da carga através da leitura de seu QR Code. O sistema valida, atualiza os contadores e fornece feedback visual do progresso.

## ATORES
- Expedidor
- ERP

## PRÉ-CONDIÇÕES
- O  fluxo  de  validação da  carga  (DG-02)  foi concluído com sucesso.
- As etiquetas dos itens devem estar disponíveis para leitura.

## PÓS-CONDIÇÕES
Os itens da carga são conferidos (parcial    ou    totalmente)    e    o sistema    está    pronto    para    a finalização.

## FLUXO BÁSICO
- Na tela "Expedição", o sistema exibe a lista de "Produtos" a serem separados, mostrando para cada um a descrição e um contador de progresso (ex: 0/100). A câmera permanece ativa na parte superior da tela para a leitura dos itens.
- O expedidor aponta a câmera para o código de barras/QR code do item físico que deseja separar.
- O sistema valida se o item lido corresponde a um dos produtos da lista e se a quantidade está correta. [RG-06]
- Para cada leitura válida, o sistema envia a informação de separação para o ERP. [RG-08]
- O aplicativo atualiza o contador do produto correspondente na tela em tempo real (ex:  o contador muda de "0/100" para "1/100"). [RG-13]
- O aplicativo atualiza o contador geral de progresso da carga. [RG-10]
- Caso o contador de um item atinja o total esperado, o sistema atualiza a cor desse item na lista para verde. [RG-12]
- Caso o contador da carga atinja o total esperado, o sistema atualiza a cor dessa carga na lista para verde. [RG-14]
- O fluxo repete-se a partir do Passo 2 para a leitura do próximo item.

## EXCEÇÃO AO PASSO (3) – ITEM INVÁLIDO
- O sistema identifica que o item lido é inválido (não pertence à carga, quantidade excedida, etc.).
- O sistema exibe uma mensagem confirmação ao expedidor. [RG-07]
- O fluxo retorna ao Passo 2.


## DG-04 - Fluxo de Finalização da Separação [RG-09, RF-12]
## DESCRIÇÃO SUCINTA
Após conferir os itens, o expedidor aciona a função para finalizar o processo. O
sistema permite a finalização mesmo com divergências na contagem e atualiza o
status final da carga no ERP.

## ATORES
- Expedidor
- ERP

## PRÉ-CONDIÇÕES
- O  expedidor  está  na tela  "Expedição"  com os   itens   parcial   ou totalmente conferidos.

## PÓS-CONDIÇÕES
O status da carga é atualizado no ERP e o aplicativo retorna à tela inicial.

## FLUXO BÁSICO
- Ao terminar a conferência (parcial ou total), o expedidor aciona o botão "Finalizar". [RG-09]
- O sistema verifica se a contagem de todos os itens está em 100%.
- Se a contagem não estiver completa, o sistema exibe uma mensagem de confirmação, alertando sobre a finalização com divergência. [RF-12]
- O expedidor confirma a finalização.
- O sistema envia uma requisição de finalização ao ERP.
- O ERP processa a requisição, altera o status da carga e retorna uma confirmação de sucesso.
- O sistema exibe uma mensagem de sucesso e retorna para a tela "Carregamento".

## EXCEÇÃO AO PASSO (6) - ERRO NA FINALIZAÇÃO RETORNADO PELO ERP
- O ERP recebe a requisição, mas ocorre algum erro interno ou retorna que não é possível finalizar devido a alguma regra de negócio.
- O sistema exibe a mensagem de erro específica retornada pelo ERP ao expedidor.
- O fluxo retorna ao Passo 1, permitindo que o usuário verifique a situação da carga antes de uma nova tentativa.

## Tempos de Desenvolvimento
| ID    | Tempo de Desenvolvimento |
| ----- | ------------------------ |
| DG-01 |                          |
| DG-02 |                          |
| DG-03 |                          |
| DG-04 |                          |
| Total | 4h                       |


## 6. MODELOS DO SISTEMA

## 6.1 Diagrama de Sequência

![[diagramdesequenciaExp.png]]


## 6.2 Inputs e Outputs de Ws's

### ListarCargasParaCarregamento

#### Input:
![[Pasted image 20260316144733.png]]
**Atributos de "parameters":**

| Nome   | Preenchimento | Tipo    | Descrição              |
| ------ | ------------- | ------- | ---------------------- |
| idCar  | Opcional      | Integer | Identificador da Carga |
| codEmp | Opcional      | Integer | Empresa da Carga       |
| codFil | Opcional      | Integer |                        |
#### Output:
![[Pasted image 20260316144915.png]]
**Atributos de "result":**

|Nome|Preenchimento|Tipo|Descrição|
|---|---|---|---|
|erroExecucao|Opcional|String||
|statusProcesso|Opcional|Integer|0-Erro 1-Sucesso|
|mensagemProcesso|Opcional|String|Mensagem do processamento das informações|
|cargas|Opcional|Set||
|cargas.codEmp|Opcional|Integer|Empresa|
|cargas.idCar|Opcional|Integer|Identificador da Carga|
|cargas.plaVei|Opcional|String|Placa do Veículo|
|cargas.obsCar|Opcional|String|Observação registrada na carga|
|cargas.codFil|Opcional|Integer|Código da Filial|
|cargas.displayApp|Opcional|Set|Linhas para apresentação dos dados no App|
|cargas.displayApp.conteudo|Opcional|String|Conteúdo a ser exibido|
|cargas.romaneios|Opcional|Set|Composição dos Romaneios da Carga|
|cargas.romaneios.idRom|Opcional|Integer|Identificador do Romaneio|
|cargas.romaneios.codCli|Opcional|Integer|Código do Cliente|
|cargas.romaneios.nomCli|Opcional|String|Nome do Cliente ou fornecedor|
|cargas.romaneios.displayApp|Opcional|Set||
|cargas.romaneios.displayApp.conteudo|Opcional|String||
|cargas.romaneios.itens|Opcional|Set||
|cargas.romaneios.itens.idIte|Opcional|Integer|Identificador do Item no romaneio|
|cargas.romaneios.itens.codPro|Opcional|String|Produto|
|cargas.romaneios.itens.codDer|Opcional|String|Derivação|
|cargas.romaneios.itens.desPro|Opcional|String|Descrição do Produto|
|cargas.romaneios.itens.uniMed|Opcional|String|Unidade de medida de controle de estoque|
|cargas.romaneios.itens.qtdIte|Opcional|Double|Quantidade do Item para carregamento|
|cargas.romaneios.itens.codDep|Opcional|String|Código do depósito|
|cargas.romaneios.itens.qtdApt|Opcional|Double|Quantidade apontada do item|
|cargas.romaneios.itens.codFam|Opcional|String|Código da Familia|
|cargas.romaneios.itens.desFam|Opcional|String|Desc. da Familia|
|cargas.romaneios.itens.displayApp|Opcional|Set||
|cargas.romaneios.itens.displayApp.conteudo|Opcional|String||
|cargas.romaneios.itens.leituras|Opcional|Set|Identificação dos Itens que foram adicionados na carga|
|cargas.romaneios.itens.leituras.idIte|Opcional|Integer|Id. do Item|
|cargas.romaneios.itens.leituras.idEtq|Opcional|String|Id da Etiqueta|
|cargas.romaneios.itens.leituras.codLot|Opcional|String|Código do Lote|
|cargas.romaneios.itens.leituras.codDep|Opcional|String|Código do Depósito|
|cargas.romaneios.itens.leituras.qtdItm|Opcional|Double|Quantidade do Item|
|cargas.romaneios.itens.leituras.qtdApt|Opcional|Double|Quantidade Apontada do Item|
|cargas.romaneios.itens.lotes|Opcional|Set||
|cargas.romaneios.itens.lotes.seqPes|Opcional|Integer||
|cargas.romaneios.itens.lotes.seqDls|Opcional|Integer||
|cargas.romaneios.itens.lotes.codDep|Opcional|String||
|cargas.romaneios.itens.lotes.datEnt|Opcional|DateTime||
|cargas.romaneios.itens.lotes.datVlt|Opcional|DateTime||
|cargas.romaneios.itens.lotes.codLot|Opcional|String||
|cargas.romaneios.itens.lotes.numSep|Opcional|String||
|cargas.romaneios.itens.lotes.qtdEst|Opcional|Double||
|cargas.romaneios.itens.lotes.obsDls|Opcional|String||
|cargas.romaneios.itens.lotes.qtdPed|Opcional|Double||
|cargas.romaneios.itens.lotes.datFab|Opcional|DateTime||
### FinalizarCarga

#### Input:
![[Pasted image 20260316145049.png]]
**Atributos de "parameters":**

| Nome              | Preenchimento | Tipo    | Descrição              |
| ----------------- | ------------- | ------- | ---------------------- |
| idCar             | Opcional      | Integer | Identificador da Carga |
| codEmp            | Opcional      | Integer | Empresa da Carga       |
| codFil            | Opcional      | Integer |                        |
| consistirLeituras | Opcional      | Integer | 0-Não  <br>1-Sim       |
#### Output:
![[Pasted image 20260316145145.png]]**Atributos de "result":**

|Nome|Preenchimento|Tipo|Descrição|
|---|---|---|---|
|erroExecucao|Opcional|String||
|idCar|Opcional|Integer|Identificador da Carga|
|codEmp|Opcional|Integer|Empresa da Carga|
|statusProcesso|Opcional|Integer|0-Erro 1-Sucesso|
|mensagemProcesso|Opcional|String|Mensagem do processamento das informações|
|inconsistencias|Opcional|Set|Lista de produtos com Inconsistências|
|inconsistencias.seq|Opcional|Integer|Nro do Item da Lista de Produtos|
|inconsistencias.codEmp|Opcional|Integer|Código da Empresa|
|inconsistencias.codFil|Opcional|Integer|Código da Filial|
|inconsistencias.idCar|Opcional|Integer|Identificador da Carga|
|inconsistencias.idRom|Opcional|Integer||
|inconsistencias.idIte|Opcional|Integer|Id do Item|
|inconsistencias.codPro|Opcional|String|Código do Produto|
|inconsistencias.codDer|Opcional|String|Código da Derivação do Produto|
|inconsistencias.desPro|Opcional|String|Descrição do produto|
|inconsistencias.desDer|Opcional|String|Descrição da Derivação|
|inconsistencias.codDep|Opcional|String|Código do Depósito|
|inconsistencias.desDep|Opcional|String|Descrição do Depósito|
|inconsistencias.numLot|Opcional|String|Numero do Lote de produção do produto|
|inconsistencias.qtdPed|Opcional|Double|Quantidade pedida para realizar a carga|
|inconsistencias.qtdApt|Opcional|Double|Quantidade já apontada|
|inconsistencias.msgErro|Opcional|String||

### DescarregaLeituraItens

#### Input:
![[Pasted image 20260316145226.png]]
**Atributos de "parameters":**

|Nome|Preenchimento|Tipo|Descrição|
|---|---|---|---|
|idCar|Opcional|Integer|Identificador da Carga|
|leituras|Opcional|Set|Lista de produtos|
|leituras.idRom|Opcional|Integer|Identificador do Romaneio|
|leituras.idEtq|Opcional|Integer|Id da Etiqueta|
|leituras.codPro|Opcional|String|Código do Produto|
|leituras.codDer|Opcional|String|Código da Derivação|
|leituras.codDep|Opcional|String|Código do Depósito|
|leituras.numLot|Opcional|String|Nro do lote do produto|
|leituras.qtdApt|Opcional|Integer|Quantidade lida/apontada|
|leituras.uniMed|Opcional|String|Unidade de medida do apontamento|
|leituras.cnvUnm|Opcional|String|Converte unidade de medida  <br>S-Sim  <br>N-Não|
|leituras.datLei|Opcional|DateTime|Data da leitura da etiqueta|
|leituras.horLei|Opcional|String|Hora da Leitura da Etiqueta|
|leituras.dthLei|Opcional|String|Data e Hora da Leitura(Timestamp)|
|leituras.reiLei|Opcional|String|Reinicia contagem das Leituras|
|leituras.uniLei|Opcional|String|Unidade de Medida da Leitura|
|leituras.qrCode|Opcional|String|Dados do Qrcode lido|
|leituras.statusRegistro|Opcional|Integer|Status do processamento do Registro  <br>0-Erro  <br>1-Sucesso|
|leituras.mensagemRegistro|Opcional|String|Mensagem do processamento do Registro|
|codEmp|Opcional|Integer|Empresa da Carga|
|codFil|Opcional|Integer||
#### Output:
![[Pasted image 20260316145318.png]]
**Atributos de "result":**

|Nome|Preenchimento|Tipo|Descrição|
|---|---|---|---|
|erroExecucao|Opcional|String||
|idCar|Opcional|Integer|Identificador da Carga|
|leituras|Opcional|Set|Lista de produtos|
|leituras.idRom|Opcional|Integer|Identificador do Romaneio|
|leituras.idEtq|Opcional|Integer|Id da Etiqueta|
|leituras.codPro|Opcional|String|Código do Produto|
|leituras.codDer|Opcional|String|Código da Derivação|
|leituras.codDep|Opcional|String|Código do Depósito|
|leituras.numLot|Opcional|String|Nro do lote do produto|
|leituras.qtdApt|Opcional|Integer|Quantidade lida/apontada|
|leituras.uniMed|Opcional|String|Unidade de medida do apontamento|
|leituras.cnvUnm|Opcional|String|Converte unidade de medida  <br>S-Sim  <br>N-Não|
|leituras.datLei|Opcional|DateTime|Data da leitura da etiqueta|
|leituras.horLei|Opcional|String|Hora da Leitura da Etiqueta|
|leituras.dthLei|Opcional|String|Data e Hora da Leitura(Timestamp)|
|leituras.reiLei|Opcional|String|Reinicia contagem das Leituras|
|leituras.uniLei|Opcional|String|Unidade de Medida da Leitura|
|leituras.qrCode|Opcional|String|Dados do Qrcode lido|
|leituras.statusRegistro|Opcional|Integer|Status do processamento do Registro  <br>0-Erro  <br>1-Sucesso|
|leituras.mensagemRegistro|Opcional|String|Mensagem do processamento do Registro|
|codEmp|Opcional|Integer|Empresa da Carga|
|codFil|Opcional|Integer||
|mensagemProcesso|Opcional|String|Mensagem do processamento da requisição|
|statusProcesso|Opcional|Integer|Status do processamento  <br>0-Erro  <br>1-Sucesso|
