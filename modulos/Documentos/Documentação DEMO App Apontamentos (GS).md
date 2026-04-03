# 📱 Aplicativo de Apontamento de Produção
> **Objetivo:** Facilitar o registro das horas de trabalho, produção realizada e inspeções de qualidade pelos operadores da empresa.

---

## 🔐 Login

- Primeira tela exibida ao abrir o aplicativo.
- O usuário deve informar **Usuário** e **Senha**, previamente cadastrados ==(Nesse caso foi usado uma conta de testes).==
- Existe a opção **“Lembrar de mim”**; quando marcada, o login fica salvo para acessos futuros.
- Após clicar em **Validar**, o sistema exibirá um campo para seleção da **Empresa**.
- Basta escolher a empresa e clicar em **Confirmar** para entrar no app.

---

## 👤 Operador

- Primeira tela após o login bem-sucedido.
- O usuário pode:
  - **Escanear o QR Code** do operador, ou  
  - **Digitar manualmente** o código do operador.
- Após identificar o operador, o sistema avança para a tela de Apontamento.

---

## 🛠️ Apontamento

### Identificação do Equipamento / OP

- Tela semelhante à anterior, mas agora voltada para identificar o **equipamento** ou **OP**.
- O usuário pode:
  - **Escanear o QR Code** do equipamento, ou
  - Informar manualmente **codCre** e **codEqp**.
    - Caso digite manualmente, é necessário clicar em **Validar**.

### Seleção da Ordem de Produção (OP)

- Após validar, o usuário acessa a lista de **OPs ativas** associadas ao operador.
- É possível aplicar filtros clicando no ícone de **funil** no canto superior direito.
- Cada OP exibe:
  - Informações específicas
  - Botões de **Pausar**, **Retomar** (quando pausada) e **Apontar**
  - É possível verificar o estado da Ordem de Produção
	  - Exemplos de estados: 
		  - Liberado
		  - Em Andamento
		  - Pausado
		  - Suspenso
```mermaid
stateDiagram-v2
    %% Estilos personalizados
    classDef liberado fill:#66B2FF,color:#000,stroke:none;      %% azul claro
    classDef andamento fill:#90EE90,color:#000,stroke:none;     %% verde claro
    classDef pausado fill:#D9D9D9,color:#000,stroke:none;       %% cinza

    %% Fluxo
    [*] --> Liberado

    Liberado --> Pausado : pausar/(escolher motivo)
    Liberado --> EmAndamento : iniciar

    EmAndamento --> Pausado : pausar (escolher motivo)
    Pausado --> EmAndamento : retomar
    Liberado --> Suspenso : pausar (Suspender)
    EmAndamento --> Suspenso : pausar (Suspender)
    Suspenso --> EmAndamento: retomar

    EmAndamento --> [*] : apontar e finalizar

    %% Aplicando estilos
    class Liberado liberado
    class EmAndamento andamento
    class Pausado pausado
```
#### 🔸 Pausar OP
- Ao clicar em **Pausar**, abre-se um modal (tela menor) solicitando o **motivo da pausa**.
- O usuário pode:
  - Cancelar, ou  
  - Confirmar a pausa  
- Uma OP pausada pode ser retomada clicando em **Retomar**.

#### 🔸 Apontar Produção

Ao clicar em **Apontar**, o aplicativo abre a tela de registro onde o usuário deve preencher:

- **Quantidade produzida (UN)**

- **Houve refugo?**  
  - Checkbox utilizada para indicar se houve refugo.  
  - Ao marcar, surgem campos para:  
    - Quantidade de refugo  
    - Motivo do refugo  
    - Opção de **Adicionar Outro Refugo** ou excluir algum já adicionado  

- **Houve consumo de material?**  
  - Ao marcar essa opção, o app exibe os materiais disponíveis e libera o botão **Selecionar Lotes**.  
  - Clicando em **Selecionar Lotes**, abre-se uma nova tela contendo:  
    - A ordem de produção em uso  
    - Lista de materiais consumidos  
    - Para cada item, podem aparecer as opções **Adicionar Lote** ou **Adicionar Outro Refugo**  

    - **Adicionar Lote:**  
      - Abre uma tela onde o usuário pode:  
        - Selecionar o lote pelo menu suspenso  
        - Digitar manualmente o código  
        - Escanear o QR Code  
      - Qualquer uma dessas ações já adiciona o lote.

    - **Adicionar Outro Refugo:**  
      - O app pergunta se será registrado um **Refugo** ou uma **Não Conformidade**.  
      - Após escolher, o usuário informa a quantidade e o motivo.

- **Pesagem** (pode não aparecer dependendo da OP):  
  - Peso total produzido  
  - Tara  
  - Volume(s)

- **Registro de Qualidade**
  - Ao clicar nesse botão, o app redireciona para a tela de inspeção.  
  - Na tela de inspeção, o usuário visualiza a **OP correspondente** e deve definir a **situação** da inspeção:  
    - Em aberto  
    - Conforme  
    - Não Conforme  
    - Não Conforme c/ Desvio  
    - Cancelada  
  - Também há um campo para **Observação Complementar** da inspeção.  
  - Em seguida, o usuário deve preencher os valores de verificação:  
    - **Vlr. Verif.**  
    - **Vlr Mín.**  
    - **Vlr Máx.**  
    - **OBS**  
  - Depois de preencher tudo, basta clicar em **Confirmar** para registrar o apontamento de qualidade.


- Após preencher todos os campos necessários, clique em **Apontar** para registrar.


---

## 📋 Abas Internas: Apontamento e Qualidade

A tela contém duas abas:

1. **Apontamento** (padrão)
2. **Qualidade**

---

## 🧪 Aba Qualidade

Ao acessar a aba de qualidade, o usuário visualiza duas opções:

---

### ✅ 1. Inspeção de Recebimento de Mercadoria

- O usuário deve escanear ou informar manualmente o **QR Code/NFe**.
- Após validar, a tela exibirá as informações da Nota Fiscal.
- Ao clicar nos itens, são exibidos campos para registro da inspeção:
  - Quantidade inspecionada
  - Situação:
    - Em aberto  
    - Conforme  
    - Não conforme  
    - Não conforme c/ desvio  
    - Cancelada
  - Observação complementar
  - Abertura/Download do documento da NFe
  - Campos de inspeção:
    - Valor verificado
    - Valor mínimo
    - Valor máximo
    - Observações
- Após preencher, basta clicar em **Confirmar**.

---

### 🔧 2. Inspeção OP – Livre

- Tela para leitura de QR Code ou digitação manual da OP.
- Após clicar em **Validar**, o usuário é levado à tela da OP.
- A inspeção funciona como na anterior:
  - Visualizar documentos
  - Informar situação
  - Preencher campos técnicos (vlr verif, mínimo, máximo, obs.)
  - Confirmar para registrar

---
