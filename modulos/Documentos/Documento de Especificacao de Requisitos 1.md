## I/Os de cada WebService

### 1) WS AuthenticateJAAS

No documento ele é citado como webservice padrão Senior, mas **sem detalhamento de I/O**.

**Entrada:** não detalhada no documento  
**Saída:** não detalhada no documento

---

### 2) WS ListarItensMontagem

**Objetivo:** listar itens para a aba Montagem com status 1 e 2, incluindo ficha técnica e dados de exibição.

**Entrada:** sem parâmetros.

**Saída:** lista com:

- `numero_pedido`
- `id_item`
- `status_item`
- `ficha_tecnica_componentes`
- `informacoes_exibicao`

**Sugestão de campos de retorno citados no documento:**

- `numPed`
- `desEqp`
- `codEqp`
- `codPro`
- `desPro`
- `codCli`
- `nomCli`
- `datIni`
- `horIni`
- `status`

---

### 3) WS IniciarMontagem

**Objetivo:** iniciar a montagem de um item de pedido e gerar OP no ERP.

**Entrada:**

- `id_pedido`
- `id_item`

**Saída:**

- `id_op`
- `informacoes_exibicao`

**Sugestão de campos de envio citados no documento:**

- `numPed`
- `codPro`

**Sugestão de campos de retorno citados no documento:**

- `codOpre`
- lista de detalhes

---

### 4) WS ListaComponentes

**Objetivo:** buscar componentes no ERP para adição ou remoção durante montagem em andamento.

**Entrada:**

- `nome`
- ou `codigo_barra_qrcode`

**Saída:**

- lista de componentes com identificador
- informações para exibição

**Sugestão de campos de envio citados no documento:**

- `desCmp`
- `qrCode`

**Sugestão de campos de retorno citados no documento:**

- `codCmp`
- `desCmp`
- `derCmp`

---

### 5) WS FinalizarMontagem

**Objetivo:** finalizar a montagem e registrar o consumo final de componentes.

**Entrada:**

- `id_op`
- lista `componentes_consumidos` com:
    - `id_componente`
    - `quantidade_consumida`

**Saída:**

- confirmação de finalização
- informações para exibição

**Sugestão de campos de envio citados no documento:**

- `codOpr`
- `lstCmp` com:
    - `codCmp`
    - `derCmp`
    - `qtdUti`

**Sugestão de campos de retorno citados no documento:**

- `msgRet = OK` para sucesso
- outras mensagens para erros ou inconsistências

---

### 6) WS ListarItensExpedicao

**Objetivo:** listar itens prontos para expedição na aba Expedicao.

**Entrada:** sem parâmetros.

**Saída:** lista com:

- `numero_pedido`
- `id_item`
- `status_item`
- `informacoes_exibicao`

**Sugestão de campos de retorno citados no documento:**

- `numPed`
- `desEqp`
- `codEqp`
- `codPro`
- `desPro`
- `codCli`
- `nomCli`
- `datIni`
- `horIni`
- `status`

---

### 7) WS FinalizarExpedicao

**Objetivo:** finalizar a expedição com base em volumes montados no app.

**Entrada:**

- lista de volumes contendo:
    - `id_volume`
    - itens
    - `peso`
    - `altura`
    - `largura`
    - `profundidade`

**Saída:**

- confirmação de expedição
- informações para exibição

**Sugestão de campos de envio citados no documento:**

- lista de volume com:
    - `numVol`
    - `peso`
    - `altura`
    - `largura`
    - `profundidade`
- lista de itens com:
    - `numPed`
    - `codPro`
    - `codEqp`
    - `codPro`

**Sugestão de campos de retorno citados no documento:**

- `msgRet = OK` para sucesso
- outras mensagens para erros ou inconsistências
- lista de detalhes