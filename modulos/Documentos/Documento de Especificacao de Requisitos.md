# Documento de Especificacao de Requisitos

Lippel - Montagem v1.0.0

---

## Versao, Alteracoes e Autor

|Versao|Data|Alteracoes|Fonte|Autor||
|---|---|---|---|---|---|
|1.0.0|2026-02-05|Documento inicial de requisitos|Reunião com Amarildo + alinhamento interno|Davi Lemes||
|1.1.0|2026-02-05|Inclusao de troca de componentes e aba Expedicao|Alinhamento interno|Davi Lemes||

---

## Sumario

1. Introducao e Visao Geral do Sistema
    
2. Dicionario de Dados
    
3. Usuarios do Sistema
    
4. Requisitos do Sistema
    
    - Requisitos Gerais do Sistema
        
    - Requisitos Especificos
        
5. Detalhamento dos Requisitos do Sistema
    
6. Modelos do Sistema
    

---

## Introducao e Visao Geral do Sistema

O app **Montagem** da **Lippel** suporta o processo pos-venda da filial de Nova Trento em duas etapas operacionais: **Montagem** e **Expedicao**.

Na aba **Montagem**, o operador lista itens de pedido, inicia a montagem para gerar OP, acompanha itens em andamento e pode ajustar os componentes consumidos por meio da ficha tecnica e busca no ERP. Ao finalizar a montagem, o ERP encerra a OP, realiza baixa de estoque e altera o item para **Aguardando Expedicao**.

Na aba **Expedicao**, o operador lista itens aguardando expedicao, seleciona itens, organiza os itens em volumes, informa peso e dimensoes por volume e finaliza a expedicao. Ao finalizar, o ERP imprime etiquetas por volume e segue o faturamento. Itens expedidos deixam de aparecer no app.

O app atua como orquestrador do processo, enquanto o ERP executa as regras de negocio. O app e 100% online e roda em dispositivo Android.

---

## Dicionario de Dados

|Dado|Significado|Fonte|
|---|---|---|
|ERP|Sistema de gestao empresarial da Lippel|Reunião com Amarildo|
|OP|Ordem de Producao gerada pelo ERP|Reunião com Amarildo|
|NF|Nota Fiscal de saida|Reunião com Amarildo|
|Item do Pedido|Unidade de trabalho do app (por item do pedido)|Alinhamento interno|
|Ficha Tecnica|Sugestao de componentes retornada no item pelo WS de listagem de montagem|Alinhamento interno|
|Volume|Agrupamento de itens para expedicao com medidas e peso|Alinhamento interno|
|Cubagem|Calculo volumetrico a partir de altura, largura e profundidade|Alinhamento interno|
|Status do Item|Etapa do item: 1 Esperando Montagem, 2 Em andamento, 3 Aguardando Expedicao|Alinhamento interno|

**Detalhamento dos status etapa correspondente:**

- **Status 1 Esperando Montagem**: item do pedido sem OP criada.
    
- **Status 2 Em andamento**: item do pedido com OP criada e nao finalizada.
    
- **Status 3 Aguardando Expedicao**: item do pedido com montagem finalizada e aguardando expedicao.
    
- **Pos Expedicao**: item expedido deixa de ser exibido no app.
    

---

## Usuarios do Sistema

|Usuario|Funcoes|
|---|---|
|Operador|Autenticar no app, listar itens de montagem e expedicao, iniciar montagem, ajustar componentes, finalizar montagem, organizar volumes, informar medidas e peso, finalizar expedicao|

---

## Requisitos do Sistema

### Requisitos Gerais do Sistema

|ID|Descricao|Versao|Data|Fonte|Responsavel pelo Levantamento|
|---|---|---|---|---|---|
|RG-01|O app deve funcionar 100% online.|1.1.0|2026-02-05|Alinhamento interno|Davi Lemes|
|RG-02|O app deve rodar em Android.|1.1.0|2026-02-05|Alinhamento interno|Davi Lemes|
|RG-03|O app deve usar o webservice AuthenticateJAAS padrao Senior sem detalhar I/O.|1.1.0|2026-02-05|Alinhamento interno|Davi Lemes|
|RG-04|O app deve ter as abas Montagem e Expedicao com fluxos independentes por status.|1.1.0|2026-02-05|Alinhamento interno|Davi Lemes|

### Requisitos Especificos

|ID|Descricao|Versao|Data|Fonte|Responsavel pelo Levantamento|
|---|---|---|---|---|---|
|RAP-01|Listar itens de montagem com status 1 Esperando Montagem e 2 Em andamento, incluindo ficha tecnica e informacoes para exibicao.|1.1.0|2026-02-05|Reunião com Amarildo + alinhamento interno|Davi Lemes|
|RAP-02|Iniciar montagem de item de pedido, criando OP no ERP e retornando ID da OP.|1.1.0|2026-02-05|Reunião com Amarildo + alinhamento interno|Davi Lemes|
|RAP-03|Permitir ajuste de componentes durante status 2, com adicao e remocao a partir de ficha tecnica e busca no ERP.|1.1.0|2026-02-05|Alinhamento interno|Davi Lemes|
|RAP-04|Buscar componentes por nome ou codigo_barra_qrcode e permitir selecao do resultado retornado pelo ERP.|1.1.0|2026-02-05|Alinhamento interno|Davi Lemes|
|RAP-05|Finalizar montagem enviando id_op e componentes consumidos com quantidade, para encerrar OP, baixar estoque e mover item para status 3 Aguardando Expedicao.|1.1.0|2026-02-05|Alinhamento interno|Davi Lemes|
|RAP-06|Listar itens da aba Expedicao com status 3 Aguardando Expedicao.|1.1.0|2026-02-05|Alinhamento interno|Davi Lemes|
|RAP-07|Permitir organizar itens selecionados em volumes sem volume vazio, com itens distribuidos conforme decisao do operador.|1.1.0|2026-02-05|Alinhamento interno|Davi Lemes|
|RAP-08|Exigir por volume os campos peso, altura, largura e profundidade para calculo de cubagem.|1.1.0|2026-02-05|Alinhamento interno|Davi Lemes|
|RAP-09|Finalizar expedicao enviando volumes ao ERP para impressao de etiquetas por volume e sequencia do faturamento, removendo itens expedidos das listas do app.|1.1.0|2026-02-05|Alinhamento interno|Davi Lemes|
|RAP-10|O processo de criacao de volumes e local no app e nao possui persistencia intermediaria. Se o operador sair do fluxo, o progresso e perdido.|1.1.0|2026-02-05|Alinhamento interno|Davi Lemes|

---

## Detalhamento dos Requisitos do Sistema

### Detalhamento dos Requisitos Gerais do Sistema

#### DG1 - Fluxo Principal da Aba Montagem - [Fluxo Principal]

**Descricao Sucinta:**  
Operador autentica, lista itens de montagem, inicia montagem, ajusta componentes quando item estiver em andamento e finaliza montagem para mover o item para aguardando expedicao.

**Atores:**  
Operador.

**Pre-Condicoes:**  
Operador com usuario valido no ERP. Item do pedido disponivel na aba Montagem.

**Pos-Condicoes:**  
OP finalizada, baixa de estoque realizada e item movido para status 3 Aguardando Expedicao.

**Fluxo Basico:**

1. Operador autentica no app.
    
2. App lista itens de montagem com status 1 e 2.
    
3. Operador seleciona um item e inicia montagem quando aplicavel.
    
4. App recebe ID da OP e item passa a status 2 Em andamento.
    
5. Operador ajusta componentes na tela de montagem com base na ficha tecnica e busca no ERP.
    
6. Operador finaliza montagem e app envia OP e componentes consumidos.
    
7. ERP encerra montagem e altera item para status 3 Aguardando Expedicao.
    

**Excecao ao Passo:**

1. Item nao retornado pelo ERP na listagem de montagem.
    

**Restricoes:**

- App 100% online.
    
- Ajuste de componentes permitido apenas com item em status 2 Em andamento.
    

**Criterios de Aceitacao:**

- Lista da aba Montagem exibe somente status 1 e 2.
    
- Ao iniciar montagem, o app recebe ID da OP.
    
- Ao finalizar montagem, ERP baixa estoque e move item para status 3.
    

---

#### DG2 - Fluxo Principal da Aba Expedicao - [Fluxo Principal]

**Descricao Sucinta:**  
Operador lista itens aguardando expedicao, seleciona itens, organiza volumes, informa medidas e peso e finaliza expedicao.

**Atores:**  
Operador.

**Pre-Condicoes:**  
Operador autenticado. Itens em status 3 Aguardando Expedicao.

**Pos-Condicoes:**  
Etiquetas impressas por volume, faturamento sequenciado e itens expedidos removidos das listas do app.

**Fluxo Basico:**

1. Operador acessa aba Expedicao e lista itens status 3.
    
2. Operador seleciona um ou mais itens para expedicao.
    
3. Operador cria volumes e distribui itens nos volumes.
    
4. Operador informa peso, altura, largura e profundidade em cada volume.
    
5. App calcula cubagem por volume.
    
6. Operador finaliza expedicao e app envia volumes ao ERP.
    
7. ERP imprime etiquetas por volume e segue faturamento.
    
8. Itens expedidos deixam de aparecer no app.
    

**Excecao ao Passo:**

1. Volume vazio nao pode ser finalizado.
    

**Restricoes:**

- Processo de volumes e local no app sem persistencia intermediaria.
    
- Se o operador sair da tela, os volumes montados sao perdidos.
    

**Criterios de Aceitacao:**

- Aba Expedicao exibe somente status 3.
    
- Nao e permitido finalizar expedicao com volume vazio.
    
- Etiquetas sao impressas por volume.
    

---

### Detalhamento dos Requisitos Especificos

#### DG3 - WS ListarItensMontagem - [Integracao]

**Descricao Sucinta:**  
Listar itens para aba Montagem com status 1 e 2, incluindo ficha tecnica e dados de exibicao.

**Atores:**  
Operador.

**Pre-Condicoes:**  
Sessao autenticada.

**Pos-Condicoes:**  
Itens de montagem exibidos no app.

**Fluxo Basico:**

1. App chama o WS ListarItensMontagem sem parametros.
    
2. ERP retorna itens com numero do pedido, identificador do item, status, ficha tecnica e informacoes para exibicao.
    

**I/O simples:**

- **Entrada:** sem parametros.
    
- **Saida:** lista com `numero_pedido`, `id_item`, `status_item`, `ficha_tecnica_componentes` e `informacoes_exibicao`.
    
- Sugestão de campos de retorno do WS: `numPed`, `desEqp`, `codEqp`, `codPro`, `desPro`, `codCli`, `nomCli`, `datIni`, `horIni` e `status`
    

**Criterios de Aceitacao:**

- Retorno contem somente itens status 1 e 2 para a aba Montagem.
    

---

#### DG4 - WS IniciarMontagem - [Integracao]

**Descricao Sucinta:**  
Iniciar montagem de item de pedido e gerar OP no ERP.

**Atores:**  
Operador.

**Pre-Condicoes:**  
Item selecionado na aba Montagem.

**Pos-Condicoes:**  
OP criada e ID retornado ao app.

**Fluxo Basico:**

1. App chama WS IniciarMontagem com id_pedido e id_item.
    
2. ERP cria inicia OP e devolve id_op.
    

**I/O simples:**

- **Entrada:** `id_pedido`, `id_item`.
    
- **Saida:** `id_op`, `informacoes_exibicao`.
    
- Sugestão de campos de envio do WS: `numPed`, `codPro`
    
- Sugestão de campos de retorno do WS: `codOpr`e lista de `detalhes`
    

**Criterios de Aceitacao:**

- App recebe ID da OP para operacao de montagem.
    

---

#### DG5 - WS ListaComponentes - [Integracao]

**Descricao Sucinta:**  
Buscar componentes no ERP para adicao ou remocao durante montagem em andamento.

**Atores:**  
Operador.

**Pre-Condicoes:**  
Item em status 2 Em andamento.

**Pos-Condicoes:**  
Lista de componentes disponivel para selecao no app.

**Fluxo Basico:**

1. Operador informa nome ou realiza leitura de codigo_barra_qrcode.
    
2. App chama WS ListaComponentes com o filtro utilizado.
    
3. ERP retorna resultados para selecao do operador.
    

**I/O simples:**

- **Entrada:** `nome` ou `codigo_barra_qrcode`.
    
- **Saida:** lista de componentes com identificador e informacoes para exibicao.
    
- Sugestão de campos de envio do WS: `desCmp`, `qrCode`
    
- Sugestão de campos de retorno do WS: `codCmp`, `desCmp` e `derCmp`
    

**Criterios de Aceitacao:**

- Operador consegue selecionar componente retornado pelo ERP para ajuste de consumo.
    

---

#### DG6 - WS FinalizarMontagem - [Integracao]

**Descricao Sucinta:**  
Finalizar montagem e registrar consumo final de componentes.

**Atores:**  
Operador.

**Pre-Condicoes:**  
OP iniciada e item em status 2 Em andamento.

**Pos-Condicoes:**  
OP encerrada, baixa de estoque efetuada e item movido para status 3 Aguardando Expedicao.

**Fluxo Basico:**

1. App chama WS FinalizarMontagem com id_op e componentes consumidos.
    
2. ERP finaliza OP, realiza baixa de estoque conforme componentes consumidos e atualiza item para status 3.
    

**I/O simples:**

- **Entrada:** `id_op`, lista `componentes_consumidos` com `id_componente` e `quantidade_consumida`.
    
- **Saida:** confirmacao de finalizacao e informacoes para exibicao.
    
- Sugestão de campos de envio do WS: `codOpr` e `lstCmp`com `codCmp`, `derCmp` e `qtdUti`
    
- Sugestão de campos de retorno do WS: `msgRet` = OK significa sucesso, outras mensagens são erros ou inconsistências.
    

**Criterios de Aceitacao:**

- Montagem finalizada sem impressao de etiqueta e sem faturamento nesta etapa.
    

---

#### DG7 - WS ListarItensExpedicao - [Integracao]

**Descricao Sucinta:**  
Listar itens prontos para expedicao na aba Expedicao.

**Atores:**  
Operador.

**Pre-Condicoes:**  
Sessao autenticada.

**Pos-Condicoes:**  
Itens aguardando expedicao exibidos no app.

**Fluxo Basico:**

1. App chama WS ListarItensExpedicao sem parametros.
    
2. ERP retorna itens com status 3 Aguardando Expedicao e dados de exibicao.
    

**I/O simples:**

- **Entrada:** sem parametros.
    
- **Saida:** lista com `numero_pedido`, `id_item`, `status_item`, `informacoes_exibicao`.
    
- Sugestão de campos de retorno do WS: `numPed`, `desEqp`, `codEqp`, `codPro`, `desPro`, `codCli`, `nomCli`, `datIni`, `horIni` e `status`
    

**Criterios de Aceitacao:**

- Retorno contem somente itens status 3 para aba Expedicao.
    

---

#### DG8 - WS FinalizarExpedicao - [Integracao]

**Descricao Sucinta:**  
Finalizar expedicao com base em volumes montados no app.

**Atores:**  
Operador.

**Pre-Condicoes:**  
Itens selecionados e volumes montados sem volume vazio.

**Pos-Condicoes:**  
Etiquetas impressas por volume, faturamento sequenciado e itens removidos das listas do app.

**Fluxo Basico:**

1. App valida volumes e campos obrigatorios.
    
2. App chama WS FinalizarExpedicao enviando lista de volumes com itens e medidas.
    
3. ERP imprime etiquetas por volume e segue faturamento.
    

**I/O simples:**

- **Entrada:** lista `volumes` contendo `id_volume`, `itens`, `peso`, `altura`, `largura`, `profundidade`.
    
- **Saida:** confirmação de expedição e informações para exibição.
    
- Sugestão de campos de envio do WS: lista de `volume` com `numVol`, `peso`, `altura`, `largura`, `profundidade` e lista de`itens` com `numPed`, `codPro`, `codEqp`, `codPro`
    
- Sugestão de campos de retorno do WS: `msgRet` = OK significa sucesso, outras mensagens são erros ou inconsistências e lista de `detalhes`
    

**Criterios de Aceitacao:**

- Expedição finaliza somente com volumes validos e sem volume vazio.
    

---

## Tempos de Desenvolvimento

|Tarefa|Tempo de Desenvolvimento|
|---|---|
|Desenvolvimento Mobile|10h|
|Integração com o ERP via WS|15h|
|Testes de Integração e Usabilidade|5h|
|Build e Deploy|2h|
|**Total**|**32h**|

---

## Modelos do Sistema

### Protótipos de Tela

> Os protótipos podem não refletir o produto final, tem o intuito apenas de facilitar o entendimento do aplicativo.

### Fluxo - Passo a passo do app

```mermaid
flowchart TD
  A[Operador abre o app] --> B[Login AuthenticateJAAS]
  B --> C[Seleciona aba Montagem ou Expedicao]

  C --> D[Listar itens Montagem status 1 e 2]
  D --> E[Selecionar item da Montagem]
  E --> F[Iniciar montagem WS IniciarMontagem]
  F --> G[Item em status 2 Em andamento]
  G --> H[Ajustar componentes com ficha tecnica e WS ListaComponentes]
  H --> I[Finalizar montagem WS FinalizarMontagem]
  I --> J[Item muda para status 3 Aguardando Expedicao]

  C --> K[Listar itens Expedicao status 3]
  J --> K
  K --> L[Selecionar itens para expedicao]
  L --> M[Criar volumes e distribuir itens]
  M --> N[Informar peso altura largura profundidade]
  N --> O[Finalizar expedicao WS FinalizarExpedicao]
  O --> P[ERP imprime etiquetas por volume e segue faturamento]
  P --> Q[Itens expedidos somem do app]
```

### Diagrama de Sequência- App x ERP

```mermaid
sequenceDiagram
  participant Operador
  participant App
  participant ERP

  Operador->>App: Login credenciais
  App->>ERP: WS AuthenticateJAAS
  ERP-->>App: Sessao autenticada

  Operador->>App: Aba Montagem
  App->>ERP: WS ListarItensMontagem
  ERP-->>App: Itens status 1 e 2 com ficha tecnica

  Operador->>App: Inicia montagem item
  App->>ERP: WS IniciarMontagem id_pedido id_item
  ERP-->>App: id_op

  Operador->>App: Busca componente por nome ou codigo
  App->>ERP: WS ListaComponentes nome ou codigo_barra_qrcode
  ERP-->>App: Resultados para selecao

  Operador->>App: Finaliza montagem
  App->>ERP: WS FinalizarMontagem id_op componentes_consumidos
  ERP-->>App: Item status 3 Aguardando Expedicao

  Operador->>App: Aba Expedicao
  App->>ERP: WS ListarItensExpedicao
  ERP-->>App: Itens status 3 Aguardando Expedicao

  Operador->>App: Organiza volumes localmente
  Operador->>App: Informa peso e dimensoes
  App->>ERP: WS FinalizarExpedicao volumes com itens e medidas
  ERP-->>App: Confirmacao expedicao
  Note over ERP: Imprime etiquetas por volume e segue faturamento
```
