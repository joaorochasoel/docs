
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
