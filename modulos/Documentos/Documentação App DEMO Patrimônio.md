## 1. Objetivo do Aplicativo

O aplicativo de Patrimônio tem como finalidade:

- Realizar a **transferência de patrimônios entre setores**
    
- Efetuar a **adição de patrimônios a um setor específico**
    
- Controlar e acompanhar todo o fluxo de transferências e inventários de forma centralizada
    

Todo o trâmite ocorre dentro do aplicativo, desde a criação da transferência até a aprovação ou negação pelos usuários responsáveis.

---

## 2. Estrutura Geral do Aplicativo

O aplicativo é composto pelas seguintes áreas principais:

- **Home**
    
- **Transferências**
    
- **Inventários**
    

As abas de **Transferências** e **Inventários** são complementares e se relacionam diretamente no fluxo de controle patrimonial.

---

## 3. Home

A tela inicial (Home) apresenta um resumo geral do aplicativo, contendo:

- Notificações relevantes
    
- Inventários em aberto
    
- Transferências pendentes
    

Essa tela tem como objetivo fornecer uma visão rápida do que exige atenção do usuário.

---

## 4. Transferências

### 4.1 Visualização de Transferências Pendentes

Ao acessar a aba **Transferências**, o usuário visualiza imediatamente as transferências pendentes (caso existam).

Cada transferência exibe informações como:

- Item a ser transferido
    
- Etiqueta do patrimônio
    
- Código do item
    
- Usuários aprovadores
    
- Local de origem e local de destino
    
- Status da transferência por usuário:
    
    - Aceito
        
    - Pendente
        
    - Negado
        

> Observação: Cada usuário aprovador pode tomar uma decisão individual. É possível que um usuário aceite a transferência enquanto outro a negue.

---

### 4.2 Ações em uma Transferência

Ao clicar sobre uma transferência pendente, o usuário pode:

- **Aceitar** a transferência
    
- **Negar** a transferência
    

Essas ações atualizam o status individual do usuário dentro da transferência.

---

### 4.3 Criação de Nova Transferência

Na mesma tela de Transferências, existe um botão **“+”** para criar uma nova transferência.

#### Passo 1 – Seleção do Local de Destino

- Ao clicar no botão **“+”**, é aberto um modal
    
- O usuário informa o **local de destino** da transferência
    
- Após confirmar, o usuário é direcionado para a próxima tela
    

---

#### Passo 2 – Confirmação do Local ou Leitura do Item

Nesta tela, o usuário pode:

- **Alterar Local Selecionado**
    
    - Retorna para a tela anterior de seleção do local de destino
        
- **Leitura**
    
    - Realizar a leitura de:
        
        - QR Code
            
        - Código de barras
        
    - Ou informar o código do item manualmente
        

---

#### Passo 3 – Adição de Itens

- Após informar ou ler o código do item, o usuário clica em **Confirmar**
    
- O item é adicionado à transferência
    
- É possível adicionar **mais de um item**, repetindo o processo de leitura/inclusão
    

---

#### Passo 4 – Envio da Transferência

- Após adicionar todos os itens desejados, o usuário clica em **Enviar**
    
- Uma nova transferência é gerada e fica disponível para aprovação dos usuários responsáveis


## 5. Inventários

### 5.1 Visualização de Inventários em Aberto

Ao acessar a aba **Inventários**, a primeira informação exibida ao usuário são os **inventários em aberto**.

Para cada inventário, o usuário possui as seguintes interações:

- **Arrastar da direita para a esquerda**
    
    - Exibe a opção:
        
        - **Finalizar Inventário**
            
- **Clique sobre o inventário**
    
    - Abre a tela de **Locais do Inventário**
        

---

### 5.2 Locais do Inventário

Na tela de **Locais do Inventário**, o usuário visualiza os locais associados ao inventário selecionado.

As ações disponíveis nesta tela são:

- **Arrastar o local da direita para a esquerda**
    
    - Permite **Finalizar o Local**
        
- **Clique sobre o local**
    
    - Abre a tela de **Local de Destino**
        

---

### 5.3 Local de Destino

Na tela de **Local de Destino**, o usuário tem acesso às informações e ações relacionadas ao local selecionado.

#### Informações exibidas

- Lista de itens que estão **pendentes de aprovação de transferências**
    

---

#### Ações disponíveis

##### Alterar Local Selecionado

- Retorna o usuário para a tela anterior
    
- Permite selecionar outro local dentro do inventário
    

---

##### Menu de Opções (ícone de três pontos)

Ao clicar no botão de **três pontos**, o usuário visualiza as seguintes opções:

![[Pasted image 20251224103248.png]]

- **Visualizar Ocorrências**
	
	![[Pasted image 20251224103355.png]]
	
    - Exibe a lista de ocorrências do local
        
    - Uma ocorrência é criada quando:
        
        - O usuário realiza a leitura de um item que possui etiqueta
            
        - O item ainda não está cadastrado no sistema
            
- **Adicionar Item (Câmera)**
	
	![[Pasted image 20251224103430.png]]
	
    - Permite adicionar um item por meio de:
        
        - Leitura de QR Code
            
        - Digitação manual do código do item
            
- **Solicitar Cadastro de Patrimônio (+)**
	
	![[Pasted image 20251224103507.png]]
	
    - Abre a tela de solicitação de cadastro de patrimônio
        
    - Nesta tela, o usuário pode:
        
        - Informar a **descrição do patrimônio**
            
        - Acessar a **câmera** para tirar foto do item
