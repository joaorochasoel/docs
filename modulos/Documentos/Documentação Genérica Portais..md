
## 🔐 Acesso ao Sistema
**Campos:**
- Usuário  
- Senha  

**Ações disponíveis:**
- **Conectar:** acessa o sistema.  
- **Esqueci minha senha:** redefine credenciais.  

---

# 🧩 Estrutura do Portal

## 🛒 Portal de Pedidos de Compras
> **Objetivo:** Facilitar e organizar o processo de solicitação, cotação e aprovação de compras dentro da empresa.

### 🧠 Como funciona
O portal de pedidos de compras permite que as empresas realizem pedidos de fornecedores previamente cadastrados no **ERP**.  
Cada empresa possui uma lista de produtos e serviços que já consome regularmente, e o sistema facilita o controle desses pedidos por filial ou por empresa.

No canto superior direito da tela, tanto o **comprador** (empresa) quanto o **fornecedor** podem alternar entre **empresa** e **filial**, para realizar ou responder pedidos específicos de cada unidade.

- **Para o comprador:** pode alternar livremente entre empresas e filiais, conforme sua permissão.  
- **Para o fornecedor:** só é possível alternar entre empresas e filiais **que tenham ordens de compra/cotações associadas a ele**. Caso não exista nenhuma ordem/cotação, a troca não será permitida. (Para esse módulo, existe uma configuração no portal é possível colocar ou tirar n)

---

### 📂 Abas Disponíveis

#### 1. **Home**
- Painel inicial com uma visão geral das **solicitações** e **cotações** em andamento.

---

#### 2. **Painel do Comprador**
- Área destinada ao **gerenciamento das solicitações e cotações de compra**.  
- Contém duas abas principais:

##### 🔹 Cotações Ativas (Aba Principal)
- Exibe todas as **cotações já cadastradas**.  
- Permite filtrar as cotações por **usuário, situação, número, data**, entre outros critérios.  
- A tabela apresenta diversas ações possíveis:
  - **Selecionar cotação** → para dar andamento ao processo.  
  - **Editar cotação** → para revisar informações.  
  - **Sincronizar** → atualiza a cotação com dados mais recentes.  
  - Também é possível **clicar na linha** para ver mais detalhes da cotação.

###### Ao clicar em **Selecionar**
- O usuário é direcionado para uma nova tela com duas abas:
  1. **Itens a Aprovar**
     - Permite **aprovar** as cotações desejadas clicando no ícone de 👍 (joinha).  
     - É possível **filtrar** os itens por **melhor preço** ou **fornecedor**.  
  2. **Itens Aprovados**
     - Permite **cancelar** cotações aprovadas clicando no ícone de 👎 (polegar para baixo).  
     - Também é possível **comprar os itens aprovados**:
       - Selecione a cotação e clique em **“Comprar Itens Aprovados”**.
       - Uma nova janela se abrirá solicitando informações de **pagamento**, **transportadora** e outros **dados necessários**.
       - Após preencher, adicione um item e clique em **Comprar**.  
       - Caso deseje voltar, basta clicar em **Fechar**.

###### Ao clicar em **Editar Cotação**
- Abre uma nova tela com opções avançadas:
  - **Deletar cotação** → remove a cotação selecionada.  
  - **Adicionar fornecedores** → abre uma tela para informar **código, CNPJ e nome** do fornecedor.  
  - **Selecionar** → exibe os detalhes dos itens e permite ações adicionais:
    - Ver **anexos**.  
    - **Retornar** cotação ao fornecedor.  
    - **Avisar** fornecedor para preencher cotação.  
    - Visualizar **histórico** da cotação.  
  - **Editar cotações enviadas** → permite alterar informações da cotação.  
  - **Alterar data limite** → muda o prazo final do processo.  
  - **Gerenciar anexos** → permite **adicionar, enviar ou cancelar** anexos relacionados à cotação.

##### 🔹 **Ordem de Compra**
- Exibe as **ordens de compra geradas** a partir das **cotações cadastradas**.  
- Nessa aba, há uma **tabela** com todas as ordens de compra realizadas.  
- É possível **filtrar** as ordens por diversos critérios, como **usuário comprador**, **número** e **fornecedor**, facilitando a localização de registros específicos.  
- Cada linha da tabela possui **botões de ação** no lado direito, que permitem:
  - **Imprimir** a ordem de compra.  
  - **Cancelar** a ordem.  
  - **Selecionar** uma ordem específica para visualização detalhada.  

###### ➤ Ao clicar em **Selecionar**
- Abre-se uma **nova janela** onde o usuário pode **visualizar todas as informações da ordem de compra** selecionada.  
- Nessa tela, também é possível **cancelar o saldo de itens individuais**, clicando no ícone **“✖”** ao lado de cada item.

---

###### ⚙️ Botões disponíveis antes da tabela

###### 🔸 **Incluir Ordem de Compra**
- Ao clicar, o sistema abre uma **nova tela** utilizada para **efetivar a compra de itens aprovados**.  
- O usuário pode:
  - **Adicionar** ou **remover** itens utilizando os botões **“+”** e **“–”**, localizados à direita da tabela.  
  - Informar a **transportadora**, **forma de pagamento** e outras **informações complementares** necessárias para concluir a compra.

###### 🔸 **Liberar Fornecedor**
- *(Função pendente de revisão — verificar com Guilherme o comportamento exato deste botão.)*


---

#### **3. Painel do Fornecedor**
- Exibe as **cotações recebidas** pelos fornecedores.  
- Essa é a tela principal de acesso dos **usuários fornecedores**.  
- O painel é dividido em **três abas**: **Cotações Ativas**, **Ordem de Compra** e **Últimas Cotações**.

##### 🔹 **Cotações Ativas (Aba Principal)**
- Exibe todas as **cotações em andamento** que o fornecedor recebeu.  
- É possível **filtrar** os registros para localizar uma cotação específica, além de **selecionar**, **editar** ou **sincronizar** uma cotação já cadastrada.  
- O funcionamento dessa aba é o mesmo do painel do comprador: [[#🔹 Cotações Ativas (Aba Principal)|Cotações Ativas]].

##### 🔹 **Ordem de Compra**
- Exibe as **ordens de compra vinculadas às cotações aprovadas**.  
- O fornecedor pode:
  - **Visualizar** os detalhes da ordem de compra.
  - **Imprimir** o documento.
  - **Selecionar** uma ordem específica para abrir mais informações.
  - **Filtrar** as ordens exibidas conforme necessário.
- Ao clicar em **Selecionar**, é aberta uma nova tela com os **detalhes completos da ordem de compra**, onde o fornecedor também pode **cancelar o saldo dos itens**, se aplicável.
- Diferente do painel do comprador, **não há os botões “Incluir Ordem de Compra”** e **“Liberar Fornecedor”** nesta tela.

##### 🔹 **Últimas Cotações**
- Apresenta um **histórico recente das cotações já encerradas**.  
- A estrutura é semelhante à aba de **Cotações Ativas**, mas aqui **nenhuma cotação está em aberto** — são exibidas apenas as **últimas cotações realizadas**.

---

#### **4. Nova Cotação**
- Essa tela permite ao **comprador** criar **novas cotações**.  
- Para iniciar o processo, é necessário:
  - Definir a **data limite**.
  - Selecionar a **forma de pagamento** (campo *Cód. Condição de Pagamento*).
  - Escolher a **solicitação de compra** na tabela exibida logo abaixo.  
- Após preencher essas informações, clique em **“Selecionar Fornecedores e Enviar”**, localizado no canto superior direito da tela.

##### ➤ **Seleção de Fornecedores**
- Ao clicar para selecionar os fornecedores, o sistema solicita:
  - O **código do fornecedor**.  
  - A **transportadora** responsável pelo envio dos itens.  
- Para efetivamente adicionar o fornecedor, clique em **“Adicionar Fornecedor”** após preencher o código.

##### ➤ **Botões disponíveis**
- **Cancelar:** interrompe o processo e retorna à tela anterior.  
- **Enviar:** envia a cotação ao fornecedor selecionado.  
- **Gerenciar Anexos:** permite **adicionar** ou **excluir arquivos** vinculados à cotação.


---

#### **5. Compra Direta por Cotação**
- Essa aba permite ao **comprador realizar uma compra direta**, sem a necessidade de aprovação prévia de uma cotação.  
- O usuário pode **selecionar uma solicitação de compra já cadastrada** e clicar no botão **“Selecionar Fornecedor e Comprar”**.  
- Também é possível **filtrar** as solicitações existentes para localizar uma específica.

##### ➤ **Processo de Compra Direta**
- Ao clicar em **“Selecionar Fornecedor e Comprar”**, é aberta uma nova tela com diversas informações que devem ser preenchidas para efetuar a compra direta.  
- Nessa tela, o comprador deve informar:
  - **Código do fornecedor** e, em seguida, **selecioná-lo**.  
    - Após selecionar, é possível clicar em **“Carregar valores antigos”** para reutilizar dados de compras anteriores.
  - **Forma de pagamento** (*condição de pagamento*).  
  - **Transportadora** responsável.  
  - **Observações** gerais sobre a compra.  
  - **Preço e frete** correspondentes a cada item.  
- Após preencher todos os campos obrigatórios, o usuário pode **enviar a compra direta** para processamento.


---

#### **6. Fornecedor**
- Tela de **listagem dos fornecedores disponíveis**.  
- Exibe informações como **código e nome do fornecedor**, permitindo **filtrar** os resultados por esses campos.  
- No lado direito de cada fornecedor listado, há um ícone de **lupa**, que permite **visualizar os detalhes completos** do fornecedor, exibindo todos os seus dados cadastrais.

---

#### **7. Solicitação de Compra**
- Exibe **todas as solicitações de compra cadastradas** no sistema.  
- O usuário pode **filtrar** as solicitações por diversos campos, como **usuário**, **número da solicitação**, **código do produto**, entre outros.  
- No lado direito de cada item listado na tabela, é possível:
  - **Excluir** a solicitação de compra.  
  - **Sincronizar** as informações da solicitação (caso haja atualizações).

---

#### **8. Histórico de Cotação**
- Exibe o **histórico completo** de todas as cotações realizadas.  
- É possível **filtrar** as cotações por:
  - **Número da cotação**.  
  - **Número da solicitação**.  
  - **Código ou nome do produto**.  
  - **Código ou nome do fornecedor**.  
- No lado direito de cada cotação listada, o usuário pode **visualizar o histórico detalhado** da cotação selecionada.



---

## **Portal de Assistência Técnica**
> **Objetivo:** Registrar, acompanhar e gerenciar ordens de serviço e atendimentos técnicos.

---

### **Abas disponíveis**

---

#### **1. Home**
- Tela inicial com visão geral das ordens de serviço abertas.

---

#### **2. Ordem de Serviço**
- Permite registrar, consultar e acompanhar todas as ordens de serviço (OS) cadastradas no sistema.  
- Possui filtros, botões de inclusão, tramitação, impressão e relatórios detalhados.

##### 🔹 **Filtros disponíveis**
Logo abaixo da barra azul escura, o usuário pode filtrar as ordens de serviço para localizar uma específica ou um conjunto delas.  
Os filtros disponíveis são:

- **Código**
- **Descrição**
- **Tipo**
  - Manutenção Preventiva  
  - Manutenção Corretiva  
  - Entrega Técnica  
  - Manutenção de Bloqueio  
  - Atendimento Online  
  - Atividades Internas  
  - Estimativa  
- **Situação**
  - Aberta  
  - Orçada / Em análise  
  - Aprovada  
  - Reprovada  
  - Concluída  
  - Reabilitada  
  - Cancelada  
  - Em trânsito  
  - Aguardando produção  
- **Cód. Cliente**
- **Fantasia**
- **CPF / CNPJ**

##### 🔹 **Inclusão de nova Ordem de Serviço**
Logo abaixo dos filtros há o botão **“Incluir +”**, que serve para abrir o formulário de criação de uma nova OS.  
Ao clicar nele, o sistema exibe uma nova tela de preenchimento com diversas abas:

###### **Aba: Dados Gerais**
- Permite inserir as informações principais da solicitação.  
- O cliente pode ser pesquisado clicando na **lupa** ao lado do campo **“Cliente Nome”**, o que abrirá uma nova janela de pesquisa.  
- Nessa tela de pesquisa, o usuário pode utilizar os mesmos filtros listados anteriormente para localizar o cliente correto.  
- Após encontrar o cliente desejado, é necessário clicar no botão **“Selecionar Cliente”** (ou equivalente) para adicioná-lo à OS.  
- Logo abaixo, há campos adicionais que devem ser obrigatoriamente preenchidos para confirmar o registro da ordem.

###### **Aba: Equipamento**
- Permite detalhar as informações do equipamento que apresenta o problema.  
- O usuário pode descrever o defeito, informar número de série, modelo, observações, etc.  
- É possível:
  - **Adicionar novos equipamentos** clicando em **“Incluir novo equipamento”**.  
  - **Excluir equipamentos** já adicionados clicando no botão **“Remover”**, localizado no final da página.  
- Essa aba é essencial para que o técnico tenha informações completas sobre o item a ser atendido.

###### **Aba: Agenda**
- Permite definir **datas de eventos** ou **agendamentos** relacionados à OS.  
- Para adicionar um novo evento, clique em **“Novo Evento”** e preencha as informações correspondentes (data, hora, descrição).  
- Vá para a [[#5. **Agenda Gerencial**|Agenda Gerencial]]

###### **Aba: Anexos**
- Nessa aba, o usuário pode incluir **arquivos complementares**, como imagens, vídeos, fotos ou documentos que auxiliem o atendimento.  
- É recomendável anexar evidências visuais do problema, quando aplicável.

##### 🔹 **Visualização e Ações nas Ordens Existentes**
Na listagem principal de ordens de serviço, o usuário encontra uma tabela com todas as OS cadastradas.  
No canto direito de cada linha, há **ícones de ação**, cada um com uma função específica (uma dica aparece ao passar o mouse sobre o botão):

| Ícone | Ação | Descrição |
|-------|------|------------|
| ✏️ | Alterar | Permite editar as informações da OS. |
| 👁️ | Visualizar | Abre a OS em modo de leitura. |
| 🔁 | Tramitar | Envia a OS para a próxima etapa do processo. |
| 🖨️ | Imprimir | Gera o demonstrativo técnico ou relatório. |
| ✅ | Finalizar | Conclui a ordem de serviço. |
| ♻️ | Reabilitar | Reabre uma OS finalizada. (Disponível apenas após a conclusão.) |
| 🗑️ | Excluir | Remove definitivamente a OS. |

##### 🔹 **Personalização da Visualização**
Abaixo da tabela, há um ícone de **engrenagem ⚙️**, que permite ao usuário personalizar quais colunas ou informações deseja exibir na listagem das ordens de serviço.

---

#### **3. Estoques dos Técnicos**
- Nessa tela é possível **consultar quais técnicos e produtos estão vinculados a cada estoque**.  
- O sistema permite aplicar **diversos filtros de pesquisa**, como:
  - **ID**
  - **Tipo de Técnico**
  - **Código do Produto**
  - **Descrição do Produto**
  - **Data de Criação**
  - **Situação** (Ativo / Inativo)
  - E outros filtros complementares conforme necessidade.

##### 🔹 **Consulta de Estoques**
- Após definir os filtros desejados, clique no botão **“Consultar”** para exibir os resultados.  
- A listagem apresentará os técnicos e seus respectivos produtos, conforme os critérios definidos.

##### 🔹 **Movimentação de Estoque**
- Para realizar movimentações, clique no botão **“Movimentar”**.  
- O sistema abrirá uma **nova janela modal**, solicitando informações referentes ao **produto** e ao **técnico** envolvidos na movimentação.

###### **Pesquisa de Produto**
- Nessa tela, há **duas lupas**:
  1. **Lupa de Produto** — permite pesquisar e selecionar o item desejado.
  2. **Lupa de Ordem de Serviço** — permite vincular a movimentação a uma OS específica.
- Ao clicar na **lupa de produto**, o sistema abre uma nova janela para **consulta de derivações** do produto.
  - O usuário pode preencher os filtros desejados e clicar em **“Consultar”** para listar os produtos disponíveis.
  - A tabela resultante mostrará todos os itens encontrados conforme a busca.
  - Para selecionar um produto, clique no ícone em formato de **“mãozinha” (pointer)** — isso adicionará o produto à movimentação.

###### **Pesquisa por Código da Ordem de Serviço**
- Ao utilizar a **lupa de OS**, o sistema abrirá uma nova tela de pesquisa.
  - É possível filtrar a ordem de serviço, clicar em **“Consultar”**, e depois selecionar a OS desejada, da mesma forma que ocorre na pesquisa de produto.

###### **Confirmação da Movimentação**
- Após selecionar o produto e a OS (se aplicável), e preencher os campos obrigatórios (como **Técnico** e **Quantidade**), clique no botão **“Movimentar”**.  
- O sistema registrará a movimentação no estoque do técnico, atualizando automaticamente as quantidades.

---

#### **4. Controle de Garantia Antecipada**
- Essa tela permite **consultar e gerenciar produtos que possuem garantia antecipada**.  
- O usuário pode aplicar filtros para localizar produtos específicos, como:
  - **Código do Cliente**
  - **Nome do Cliente**
  - **Código do Produto / Derivação**
  - **Descrição do Produto / Derivação**

##### 🔹 **Consulta de Produtos com Garantia Antecipada**
- Após definir os filtros desejados, clique em **“Consultar”** para visualizar os resultados. (esse botão não existe no homolog)  
- Abaixo dos filtros, será exibida uma **tabela de resultados**, apresentando os registros de produtos com garantia antecipada de acordo com os critérios informados.

##### 🔹 **Personalização da Visualização da Tabela**
- No canto inferior direito da tabela, há um **ícone em formato de engrenagem ⚙️**, que permite **personalizar a visualização dos campos** da listagem.  
- É possível **adicionar ou remover colunas** conforme a necessidade, para facilitar a análise dos dados.

###### **Campos Disponíveis para Exibição (quando marcados):**
- **Cliente**
- **Nome do Cliente**
- **Códigos**
- **Descrições**
- **Quantidade**
- **Quantidade Devolvida**
- **Saldo**
- **Ações**

---

#### **5. Agenda Gerencial**
- Essa tela permite a **visualização e o agendamento de compromissos e atendimentos técnicos**.  
- O usuário tem acesso a um **calendário**, onde são exibidos todos os eventos cadastrados no sistema.

##### 🔹 **Pesquisa de Eventos**
- Para localizar um evento específico, é possível aplicar filtros por:
  - **Ordem de Serviço**
  - **Sequência da Agenda**
  - **Observação**
  - **Técnico**

##### 🔹 **Cadastro de Novo Evento**
- Para cadastrar um novo evento, clique no botão **“Novo Evento”**.  
- Ao fazer isso, o sistema abrirá uma **nova tela** para o preenchimento das informações do evento.

###### **Campos disponíveis para preenchimento:**
- **Código da Ordem de Serviço:**  
  - O usuário pode localizar a O.S. correspondente clicando na **lupa 🔍** ao lado do campo.  
  - Isso abrirá uma tela de consulta, onde é possível **filtrar, visualizar e adicionar** a O.S. desejada.
- **Equipamento:**  
  - Informar o equipamento relacionado ao atendimento.
- **Técnico Responsável:**  
  - Selecionar o técnico que realizará o serviço.
- **Data e Hora de Início e Fim:**  
  - Definir o período em que o atendimento ocorrerá.
- **Observação:**  
  - Campo livre para inserir observações adicionais sobre o evento.

Após o preenchimento completo, basta clicar em **“Salvar”** para **registrar o evento** no calendário.


---

#### **6. Adiantamento Ordem de Serviço**
- Registro e controle de adiantamentos financeiros relacionados à OS.  
- Nessa aba, aparecem os registros em forma de **tabela**, que mostram todos os adiantamentos de valores referentes à ordem de serviço.  
- É possível **filtrar os adiantamentos** feitos por **código** ou **nome**.  
- Na tabela é possível **alterar**, **visualizar** e **excluir** cada item.  

##### 🔹 **Inclusão de Novo Adiantamento**
- Nessa aba há o botão **“Incluir +”**.  
- Ao clicar nele, o sistema abre uma **nova tela** para cadastrar um novo adiantamento de O.S.

###### **Campos para preenchimento:**
- **Código**
- **Código da O.S.** — é possível clicar na **lupinha 🔍** para selecionar a ordem de serviço respectiva.
- **Tipo**
- **Data**
- **Valor** *(obrigatório)*
- **Fornecedor**
- **Técnico**
- **Situação**
- **Agenda**
- **Tipo de Atendimento** (Exemplo: *Tarefa Externa*)
- **Observação** — campo livre para anotações adicionais.
- **Dados Bancários** *(caso necessário)*

Após o preenchimento, basta **confirmar** para **adicionar o registro na tabela**.


#### **7. Consultas**
- Menu com várias opções de consulta.  
- Dentro do menu de **Consultas** é possível realizar pesquisas por diferentes categorias:

##### 🔹 **Fornecedor**
- Nessa aba há uma **tabela** contendo as informações de todos os **fornecedores cadastrados**.  
- É possível **visualizar** cada fornecedor clicando na **lupa 🔍** presente no lado direito da tabela.  
- É possível **filtrar** os fornecedores por **código** e por **nome**.  
- Também é possível **cadastrar novos fornecedores** clicando no botão **“Incluir +”**.  
  - *(Tela com erro 404 — rever)*

##### 🔹 **Produtos por Cliente**
- Nessa aba há uma **tabela** contendo as informações de todos os **produtos cadastrados por cliente**.  
- É possível **visualizar** cada registro.  
- É possível **filtrar** os produtos por **código** e **descrição**.

##### 🔹 **Ficha Técnica**
- Nessa aba... *(Aba está bugada — carregamento infinito. Rever.)*

##### 🔹 **Transportadora**
- Nessa aba é possível **visualizar todas as transportadoras** cadastradas no sistema.  
- É possível **filtrar** as transportadoras por **nome** e **código**.

#### **8. Cadastros**

- Menu **dropdown** com os principais **registros auxiliares** do sistema (clientes, equipamentos, técnicos, defeitos, entre outros).  
- Dentro desse menu existem diversos tipos de cadastros, cada um com sua função específica.  

##### **Funcionamento Padrão dos Cadastros**
Todos os cadastros seguem a mesma estrutura básica:
- Botão **“Incluir +”** para adicionar novos registros.  
- **Tabela** para visualizar os itens já cadastrados.  
- **Filtros** e **opções de customização** da tabela.  
- Funções de **visualizar**, **editar** e **excluir** registros existentes.

---

##### **8.1. Defeito**
- Permite cadastrar e visualizar os **tipos de defeitos** que um equipamento pode apresentar (ex.: *peça quebrada*, *não funciona*).  
- Para cadastrar um novo defeito:  
  - Clique em **“Incluir +”**, preencha o **código** e a **descrição**, e confirme.  
  - Exemplo: `01 | Peça Quebrada`.

---

##### **8.2. Defeito Causa**
- Permite cadastrar e consultar os **motivos** ou **causas** de um defeito.  
- Exemplo: Defeito = “Não funciona”; Causa = “Queimou”.  
- Funciona da mesma forma que o cadastro de Defeitos, sendo um complemento direto dele.

---

##### **8.3. Vínculo Defeito x Causa**
- Realiza o **relacionamento** entre um defeito e suas possíveis causas.  
- Exemplo:  
  - Defeito: *Peça quebrada*.  
  - Causas possíveis: *Caiu no chão*, *Bateu em outra peça*.  
- Para incluir um vínculo:
  - Clique em **“Incluir +”** e selecione o defeito e a causa correspondente.  
  - É possível pesquisar pelos campos usando o ícone de **lupa**.

---

##### **8.4. Técnico**
- Permite cadastrar e gerenciar **técnicos** que realizam serviços.  
- Campos obrigatórios: código, nome, chave externa, fornecedor, nome do fornecedor (pesquisável via lupa) e status *ativo/inativo*.  
- Também é possível:
  - Associar **atividades** ao técnico.  
  - Definir um **valor padrão** para o serviço prestado.  
  - Usar os botões “+” e “–” para adicionar ou remover atividades.

---

##### **8.5. Despesa**
- Cadastro e consulta de **despesas**, como trocas de peças ou custos adicionais.  
- Para incluir uma nova despesa:
  - Clique em **“Incluir +”**, informe **código**, **descrição** e **valor**, e confirme.

---

##### **8.6. Transação**
- Cadastro e controle de **transações comerciais**.  
- Para cadastrar uma nova transação:
  - Clique em **“Incluir +”** e preencha: código, código da empresa, descrição, se a empresa é **isenta de IPI**, e o **desconto na base do IPI**.

---

##### **8.7. Tipo de Atividade**
- Define os **tipos de atividades** exercidas pelos técnicos.  
- É possível cadastrar, editar, visualizar e excluir atividades.  
- Campos: **código**, **descrição** e **valor**.

---

##### **8.8. Tipo de Atividade x Técnico**
- Permite **vincular uma atividade a um técnico**.  
- Para incluir um vínculo:
  - Clique em **“Incluir +”**, selecione o **técnico**, o **tipo de atividade** e informe o **valor**.

---

##### **8.9. Configuração de Despesa**
- Cadastro de **despesas padronizadas** para o sistema.  
- Clique em **“Incluir +”** e informe:  
  - Descrição da despesa  
  - Descrição do serviço  
  - Empresa vinculada  

---

##### **8.10. Ordem de Serviço – Tipo**
- Cadastro dos **tipos de Ordem de Serviço (O.S.)**.  
- Para incluir um novo tipo:
  - Clique em **“Incluir +”** e preencha:
    - Código  
    - Chave externa  
    - Descrição  
    - Classe do tipo de serviço  
    - Cor (para identificação visual)  
    - Tipo de frente  
  - Em seguida, configure opções específicas como **forma de pagamento**, **frete**, **defeito x causa**, etc.  
  - É possível associar uma ou mais **empresas**, inserir **certificados** e personalizar configurações individuais.

---

##### **8.11. Ordem de Serviço – Situação**
- Define as **situações** possíveis de uma O.S., como *Aberta*, *Orçada*, *Cancelada*, etc.  
- É possível cadastrar novas situações, bem como visualizar, editar e excluir existentes.

---

##### **8.12. Ordem de Serviço Tipo x Situação**
- Relaciona o **tipo** e a **situação** de uma O.S.  
- Para incluir uma nova relação:
  - Clique em **“Incluir +”** e informe **tipo**, **situação**, **cor** e opções adicionais (ex.: envio de e-mails).  

---

##### **8.13. Configuração de Atividade Consulta**
- Tela destinada à **consulta e gestão das atividades cadastradas**.  
- Permite visualizar, adicionar e ajustar atividades conforme necessário.

---

##### **8.14. Veículos**
- Cadastro e gestão de **veículos** utilizados nos serviços.  
- Para incluir um novo veículo:
  - Clique em **“Incluir +”** e preencha **placa**, **descrição** e **status ativo/inativo**.  

---

##### **8.15. Tipo de Km Rodado**
- Define os **tipos de quilometragem** e os **valores correspondentes** a cada tipo de deslocamento.  
- Permite visualizar, editar e excluir tipos já cadastrados.

---

##### **8.16. Cliente Nota Fiscal Consulta**
- Cadastro e gerenciamento de **notas fiscais de clientes**.  
- Para cadastrar uma nova nota:
  - Clique em **“Incluir +”** e preencha todas as informações da nota.  
  - É possível **adicionar produtos** e suas respectivas descrições.  
- A tabela exibe todas as notas cadastradas, com opções de **visualizar**, **editar** e **excluir**.

---

#### **9. Hodômetro Consulta**
- Ferramenta de **acompanhamento de deslocamentos** ou **quilometragens**.  
- Nessa tela é possível verificar **todos os gastos, quilômetros rodados** e demais informações relacionadas ao deslocamento para prestação de serviços.  
- Há uma **tabela** exibindo os seguintes dados:
  - **Ordem de Serviço**
  - **Equipamento**
  - **Veículo**
  - **Tipo Km**
  - **Técnico**
  - **Data Início**
  - **Data Fim**
  - **Distância Total**
  - **Valor da Viagem**
- É possível **filtrar** os registros da tabela por:
  - **Ordem de Serviço**
  - **Data Inicial**
  - **Data Final**
  - **Técnico**
  - **Veículo**

---

## Portal de Pedidos de Vendas
> **Objetivo:** Gerenciar pedidos de venda, clientes e produtos comercializados pela empresa.  
> Esse portal permite que a empresa realize e acompanhe suas vendas.

---

### **Aba 1 — Pedidos de Venda**
- Permite **visualizar todos os pedidos de venda** já cadastrados.
- O usuário pode **filtrar os pedidos** por diversas especificações, como número, cliente, data, situação, entre outros.

---

#### 🔹 **Botões Principais**
- **Incluir Novo Pedido**
  - Redireciona o usuário para a aba **Incluir Pedido**.
- **Consultar**
  - Atualiza/recarega a tabela para verificar se existe algum pedido novo.

---

#### 🔹 **Ações Disponíveis na Tabela**
Ao lado direito de cada pedido listado, existem **6 botões de ação**:

1. **Imprimir Pedido de Venda**  
   - Gera a impressão do pedido.

2. **Documentos Disponíveis**  
   - Exibe todos os **documentos anexados** ao pedido.

3. **Duplicar**  
   - Abre a tela de alteração para duplicar o pedido.  
   - A tela utilizada é a mesma de [[#**Aba 2 — Incluir Pedido**|Incluir Pedido]].

4. **Editar ✏️**  
   - Abre a tela de alteração para editar o pedido.  
   - Também utiliza a mesma interface de [[#**Aba 2 — Incluir Pedido**|Incluir Pedido]].

5. **Visualizar 🔍**  
   - Exibe todos os **detalhes do pedido**.  
   - Caso o pedido tenha falha de integração, podem aparecer as opções:
     - **Reenviar pedido**
     - **Cancelar pedido**

6. **Sincronizar Pedido**  
   - Atualiza os dados do pedido diretamente com o servidor.

---

---

### **Aba 2 — Incluir Pedido**
- Área destinada à **criação de um novo pedido de venda**.
- O processo de inclusão é dividido em **4 etapas sequenciais**:

---

#### 🔹 **1. Cliente**
- O usuário deve selecionar o **cliente comprador** a partir da tabela.
- É possível **filtrar** os clientes para facilitar a busca.
- Para selecionar um cliente, basta clicar no botão **“Selecionar”** localizado à direita de cada item.
- Após a seleção, o sistema avança automaticamente para a etapa **Dados Gerais**.

---

#### 🔹 **2. Dados Gerais**
- Nessa etapa são preenchidas todas as **informações principais do pedido**, como:
  - Tipo do pedido  
  - Forma de frete  
  - Forma de pagamento  
  - Tabela de preços  
  - Observações  
  - Entre outros campos relevantes
- Após preencher todas as informações, o usuário deve clicar no botão **“Próximo”** para avançar para a etapa **Itens do Pedido**.

---

#### 🔹 **3. Itens do Pedido**
- Permite **adicionar itens** ao pedido.
- Também é possível **limpar todos os itens** clicando no botão **“Limpar Pedido”**.
- Para adicionar um item:
  1. Os produtos disponíveis serão listados em uma tabela.
  2. O usuário deve informar:
     - **Unidade de venda (uni. ven.)** — ex.: unidade, peso, cento...
     - **Quantidade**
     - **Desconto** (quando houver)
  3. Após preencher os campos, o usuário avança clicando no botão **“Próximo”**.

---

#### 🔹 **4. Revisão e Envio**
- Tela destinada a **revisar todos os dados** preenchidos nas etapas anteriores.
- Se todas as informações estiverem corretas, basta clicar no botão **“Enviar”** no final da página.
- Após o envio, o usuário é redirecionado automaticamente para a [[#**Aba 1 — Pedidos de Venda**|Pedidos de Vendas]].

---


---

### **Aba 3 — Ligação Prod x Cliente**
- Permite **consultar a relação** entre os produtos vendidos e os clientes compradores.
- Exibe uma **tabela** contendo todas as ligações cadastradas entre produto e cliente.
- O usuário pode **filtrar** os itens da tabela para localizar rapidamente alguma relação específica.


---

### **Aba 4 — Itens de Pedido de Venda**
- Exibe uma **tabela com todos os itens** incluídos nos pedidos de venda.
- É possível **filtrar** os itens por:
  - Número do pedido  
  - Situação  
  - Código do cliente  
  - Data  
  - Unidade de medida  
  - Entre outros filtros disponíveis

---

#### 🔹 Consulta dos Itens
- Para carregar os itens na tabela, o usuário deve clicar no botão **“Consultar 🔍”**.

---

#### 🔹 Ações Disponíveis na Tabela
No lado direito de cada item listado, o usuário tem duas opções:

1. **Sincronizar**
   - Atualiza os dados do item com o servidor.

2. **Duplicar**
   - Duplica o pedido referente ao item selecionado.
   - Ao duplicar, o sistema redireciona o usuário para a tela de [[#**Aba 2 — Incluir Pedido**|Incluir Pedido]].


---

### **Aba 5 — Cadastros**
- Área utilizada para **cadastrar novos clientes**.
- Ao acessar a aba, o usuário visualiza uma **tabela com todos os clientes já cadastrados**.

---

#### 🔹 Cadastro de Novo Cliente
- Para incluir um novo cliente, o usuário deve clicar no botão **“+ Novo Cliente”**, localizado no canto superior esquerdo da tela.
- Ao clicar, é aberta uma tela onde é possível preencher diversas informações, como:
  - Tipo de pessoa (física ou jurídica)
  - Logradouro
  - Número
  - CEP
  - Município
  - Entre outros dados cadastrais necessários

- Após preencher todos os campos obrigatórios, o usuário pode concluir o processo clicando no botão **“Cadastrar”**.

---

---

### **Aba 6 — Consulta Tabelas**
- Essa aba reúne uma série de **tabelas de consulta interna**, cada uma contendo informações específicas do sistema.
- Em todas as tabelas é possível:
  - **Filtrar** os registros por diversos critérios.
  - **Visualizar** os detalhes de cada item listado.

---

#### 🔹 Tabelas Disponíveis para Consulta
O usuário pode acessar e consultar as seguintes tabelas:

- **Tabela de Preço do Representante**
- **Representantes**
- **Condição de Pagamento**
- **Forma de Pagamento**
- **Conversor**
- **Cliente**
- **Cliente x Representante**
- **Empresa**
- **Documento**
- **Documento x Chamado**
- **Filial**
- **Fornecedor Temporário**
- **Grupo**
- **Usuário x Grupo**
- **Usuário x Filial**
- **Usuário x Confirma**
- **Unidade**
- **Moeda**
- **Trâmite**
- **Transação**
- **Produto**
- **Produto x Derivação**
- **Produto x Fornecedor**
- **Serviço**
- **Tabela de Preço**
- **Tabela de Preço — Item**
- **Tabela de Preço — Validade**
- **Transportadora**

---




---

## ⚙️ Funcionalidades Comuns
Essas funções podem aparecer em qualquer uma das telas:

| Função                     | Descrição                                                   |
| -------------------------- | ----------------------------------------------------------- |
| **Filtros de Pesquisa**    | Permitem localizar registros por código, nome, status, etc. |
| **Botão “Incluir +”**      | Adiciona um novo registro (pedido, OS, cotação).            |
| **Botão “Editar ✏️”**      | Altera informações de um registro existente.                |
| **Botão “Visualizar 👁️”** | Abre o registro em modo de leitura.                         |
| **Botão “Excluir 🗑️”**    | Remove o registro (se permitido).                           |
| Botão "Engrenagem ⚙️"      | Altera informações de exibição nas tabelas.                 |



---

## 🧱 Observações Gerais
- Cada empresa pode ter permissões e abas diferentes conforme sua configuração. 
- Para atualizações, mantenha a estrutura e apenas ajuste os nomes e descrições conforme mudanças do sistema.
