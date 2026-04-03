---
created: 2026-03-11 15:42
tipo: "[[solicitacao-mudanca]]"
empresa / cliente: "[[NmCompensados]]"
projeto: "[[recebimento]]"
indexes: "[[soeltech]]"
---
*Nome do Arquivo: 11/03/2026 . MB-1508 . Cancelamento de Romaneio*

# Documento de Solicitação de Mudanças

**Versão:** 0.1 
**Data do Documento:** 11/03/2026
**Data de Requisição da Mudança:** 02/03/2026
**Conteúdo:** Solicitação de funcionalidade de cancelamento de romaneio 
**Fonte:** solicitação do usuário
**Autor da Solicitação:** Usuário
**Autor do Detalhamento:** Gabriel Vagner

---

## 1. Solicitação de Mudanças

**Data da Solicitação:**02/03/2026

### 1.1. Pedido Realizado

Solicitação do usuário quanto à adição de um botão de exclusão do ticket por parte do supervisor. Para que quando fosse necessário reprovar para refazer um ticket novo com as informações corretas, ele pudesse excluir o registro.

### 1.2. Razão para a Mudança

Para que quando fosse necessário recriar um romaneio com as informações corretas fosse possível excluir o original.

### 1.3. Impacto no Escopo

Terá quer ser adicionado um novo botão em tela, uma nova rota na api e um novo ws, além de criar a logica relacionada a operação a todos os 3 elementos citados.

### 1.4. Análise de Riscos

- Impacto no escopo inicial do projeto
- Prazo de entrega

### 1.5. Aprovações Necessárias

- Bota Cliente NM
- Vitor Alves
- Eli

---

## 2. Detalhamento das Mudanças

### M01 - Exclusão de Romaneio

**Descrição:**  
Criação da rota do api e layout do app para implementar a rotina de exclusão de romaneio

#### Desenvolvimento Mobile (M01)

- **M01.1 – Tarefa: Criar rota na api** (Tempo: 30m)
    - Criação da rota da api que se conecta ao ws de exclusão.

- **M01.2 – Tarefa: Adicionar rotina no app** (Tempo: 1h 30m)
    - Adicionar a rotina que se comunica com nova rota da api;
    - Adicionar botão que chame a rotina e ajustar o layout de acordo.



---

## 3. Testes Internos e QA

- **Tarefa: Criação e exclusão** (Tempo: 1h)
    - Criar e excluir romaneios para testar a funcionalidade do ws, api e app
    

---

## 4. Implantação e Deploy

- **Tarefa: Atualizar api** (Tempo: 30m)
    - Atualizar api no servido da soeltech
    
- **Tarefa: Publicação do app** (Tempo: 1h)
    - Publicar nova versão do aplicativo
    
---

## 5. Total Estimado de Horas

5h 30m

---

## 6. Conclusão

O cliente solicitou a possibilidade de excluir romaneios pelo app, após as aprovações necessárias será dado prosseguimento a criação do ws necessário e os tratamentos da api e app.