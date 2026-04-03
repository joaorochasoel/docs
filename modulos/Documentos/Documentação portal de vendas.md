
# Portal de Pedidos de Vendas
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