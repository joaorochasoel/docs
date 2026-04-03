# Sobre

Este aplicativo tem como objetivo **facilitar o processo de registro, conferência e validação de romaneios de recebimento**, permitindo que conferentes registrem entradas de materiais e que supervisores avaliem, aprovem e finalizem os romaneios de forma simples, rápida e organizada.

---

# Login

A primeira tela exibida ao abrir o app contém dois campos para autenticação:

- **Usuário**
- **Senha**

Ambos devem ser previamente cadastrados.  
Após preencher os campos, basta clicar em **Entrar** para acessar o sistema.

O app possui dois tipos de usuário:
- **Conferente**
- **Supervisor**

Cada tipo tem acesso a funções específicas.

---

# Tela do Conferente

Após o login como **Conferente**, duas ações principais ficam disponíveis:

## Criar Novo Romaneio
Ao clicar em **Novo Romaneio**, abre-se uma página para preenchimento dos dados:

- **Número do Ticket**
- **Fornecedor**
- **Produto**
  - Alguns produtos exigem validação do supervisor.
  - Outros possuem liberação automática.
- **Unidade de Medida**
  - *Metro cúbico* ou *Tonelada*
- **Quantidade**
- **Observações**

Depois do preenchimento, o conferente pode:
- **Salvar** o romaneio  
- **Cancelar** a operação

Também é possível visualizar **romaneios pendentes** juntamente com suas principais informações.

O conferente pode se deslogar clicando no botão **Sair**.

---

#  Tela do Supervisor

Ao acessar como **Supervisor**, o usuário vê todos os **romaneios pendentes**, cada um exibindo:

- Código do romaneio (ex: *RM-2025-0004*)
- Fornecedor
- Produto
- Quantidade
- Tarja vermelha quando a avaliação for obrigatória

O supervisor pode sair do app clicando em **Sair**.

## Abrir Romaneio
Ao clicar em **Abrir Romaneio**, o supervisor visualiza todas as informações registradas pelo conferente e deve preencher:

- **Tipo de Madeira**
- **Classificação / Qualidade**
- **Valor Unitário (R$)**
- **Quantidade Final**
- **Observações do Supervisor**

Após preencher a avaliação, o supervisor pode:

- **Finalizar e gerar nota**
- **Voltar**

---
