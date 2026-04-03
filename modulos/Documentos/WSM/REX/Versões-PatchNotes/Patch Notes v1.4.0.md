
# Glossário

- 🐞 Bug Resolvido

- ✅ Melhoria no Sistema

- ☑️ Nova Funcionalidade


---
# Bugs

## Web

- 🐞O dashboard de tarefas agora mostra apenas tarefas que realmente foram executadas dentro do dia selecionado, evitando informações incorretas quando a tarefa começa ou termina em dias diferentes.

- 🐞 Na tela de Endereço foi corrigido erro ao tentar filtrar o endereço pelo nome. 

- 🐞O filtro de responsável na consulta de tarefas de saída passou a funcionar corretamente.

- 🐞Na tela de histórico do produto foram adicionadas as informações de OP e data de movimentação no histórico de saídas (para casos de pré-fatura).

- 🐞Ao importar pré-faturas que já tinham sido importadas antes, o sistema não altera mais o status delas por engano quando ocorre algum erro.

---
## Mobile

### Almoxarifado

- 🐞Na tela de entradas foi corrigido o problema onde as informações do celular ficavam sobre os botões da ação.

- 🐞Corrigido erro onde o nome do fornecedor ficava sobreposto ao botão de detalhes.

### Expedição

- 🐞Resolvido o problema em que usuários do perfil **Separador** não conseguiam visualizar suas tarefas na tela de **Consulta de Tarefas de Saída**. Agora as tarefas são exibidas corretamente para cada usuário. Também foi corrigida a exibição incorreta ao acessar com perfil de administrador.

- 🐞Corrigido erro que exibia repetidamente a mensagem “Too Many Attempts“.

- 🐞Corrigido o botão **"Ver Informações Adicionais"** que não estava funcionando na tela de detalhes da tarefa de saída.

- 🐞Corrigido problema onde o **botão de criar nova embalagem** não era exibido na tela de seleção de embalagens para a tarefa de saída.

- 🐞Corrigido problema onde, ao logar como **separador** ou **armazenador**, o menu não era exibido, deixando o usuário preso no dashboard.


---

# Melhorias

## Web

- ✅ **Ajustes nas permissões e filtros de endereço (Almoxarifado)**

	- Adicionadas novas opções de filtro para o setor de almoxarifado.
	    
	- Mantidas as opções existentes para expedição.
	    
	- Busca de produtos atualizada.
	    
	- Corrigido bug na busca de origem e família.

- ✅Usuários do almoxarifado agora podem consultar fornecedores em todos os níveis de acesso.

- ✅ Alterada a ordem das colunas (Peso e Quantidade) na tela de geração de tarefa de separação.

- ✅ Adicionada informação da sequência do item no pedido, nas telas de detalhes da tarefa e detalhes da saída.

- ✅ Adicionada visualização das entradas pendentes em cada produto. (Apenas no Almoxarifado)

- ✅ **Ajustes de permissões no menu conforme o setor do usuário:**

	- Administrador da Conferência agora pode consultar Usuários.
	    
	- Portaria da Conferência agora pode consultar Notas Fiscais.
	    
	- Administrador do Almoxarifado agora pode consultar Endereços.
	    
	- Administrador da Expedição não vê mais Notas Fiscais no menu.

-  ✅ Na tela de Endereços foi adicionada a opção de filtrar o endereço pelo id.

---
## Mobile

### Almoxarifado

- ✅**Tela de Entradas – Detalhes da Nota**

	- Removidas as informações de **Origem**, **Família** e **Observação**.
	    
	- Aplicada **formatação no valor da quantidade**.
	    
	- Agora o sistema exibe corretamente o **tipo da prioridade** e o **valor da prioridade** do produto.

- ✅"OP" e "CodRef" esses campos foram removidos da visualização.

- ✅A tela de execução da **Transferência** foi ajustada para respeitar a configuração de **priorização de saída** definida para cada produto.

- ✅A validação de produtos agora é feita **exclusivamente pela leitura do QR Code**.

- ✅Ajustados os nomes dos botões para manter o padrão entre mobile e web.

- ✅Na tela de consulta de entradas, os filtros estão funcionando de uma maneira melhor.

- ✅O filtro por fornecedor agora faz buscas mais rápidas.

### Expedição

- ✅A lista agora atualiza automaticamente ao aplicar filtros, sem necessidade de arrastar a tela para recarregar.

- ✅Atualizado o layout da tela de detalhes para o novo padrão visual.

- ✅Removido botão indevido da tela de edição de perfil.

- ✅Retirado o componente que contabiliza as embalagens na tela de selecionar a embalagem para a tarefa de saída.

	- Nessa mesma tela foi definido como filtros padrão o _Tipo: Separação_ e _Situação: Iniciada e Pausada_.

- ✅Ajustado o erro na notificação de feedback ao alterar o perfil e a senha.

- ✅Corrigida a exibição do **título da tela de criação de tarefa de transferência**, que antes não aparecia corretamente.

- ✅A tela de **detalhes dos produtos** foi atualizada para seguir o **novo padrão visual** adotado no app.

- ✅Liberadas as **tarefas de transferência** para usuários do perfil **Armazenador**.

- ✅Removida a opção **“Embalagem de Expedição“** do menu para o perfil **Armazenador**.

- ✅Removida a opção **“Tarefas“** do menu para usuários do perfil **Conferente**.

- ✅"Prioridade" e "Valor de Prioridade" esses campos foram removidos da visualização.

---

# Novas Funcionalidades 

## Web (Almoxarifado)

- ☑️ **Novas funções no processo de armazenamento de itens:**

	- Agora é possível escolher a quantidade que será armazenada.
	    
	- Mensagens de erro ajustadas para ficarem mais claras ao usuário.

- ☑️ **Sugestão automática de endereços mais precisa para armazenamento:**

	- O sistema agora indica automaticamente os melhores endereços para armazenar um produto, considerando onde ele já está armazenado e as permissões de origem/família.

- ☑️ **Novas funções na tela de itens da entrada:**

	- Adicionadas ações para imprimir o QR Code e identificar o item.
	    
	- A tela não fecha mais automaticamente ao gerar um item (sucesso ou erro).
	    
	- Layout dos botões ajustado e melhorias de formatação na exibição da quantidade.
	    
	- Exibição do campo de data quando a prioridade é definida como “Data de Validade“.


- ☑️ **Nova tela de detalhes da Nota Fiscal para o Almoxarifado:**

	- Adicionada a opção **“Ver detalhes”** na consulta de entradas.
	    
	- Nova visualização completa mostrando as informações da NF.
	    
	- Para cada produto, agora é possível **abrir uma seção** para ver os itens já criados.
	    
	- Incluídas seções para **Itens Identificados** e **Endereços Sugeridos**.
	    
	- Melhorias de navegação: ficou mais fácil abrir as seções de informações.

- ☑️ **Nova tela de consulta de itens pendentes no Almoxarifado:**

	- Criada uma nova tela para o Almoxarifado consultar itens pendentes de entrada.
	    
	- A tela antiga de entradas permanece somente para o setor de Expedição.
	    
	- Adicionados filtros para facilitar a busca, com situação inicial “Não Iniciada”.
	    
	- Ajuste no filtro de data, agora exibido como **Data da Entrada**.
	    
	- Ajustada a coluna de data para mostrar corretamente a data de criação.
	    
	- Adicionado filtro pelo código do fornecedor (CODFOR).

---
## Mobile

### Almoxarifado

- ☑️Na tela de entradas foi adicionada a ação para **imprimir a etiqueta (QR Code)** diretamente a partir da **lista de entradas**.

	- ☑️Criados os componentes necessários e adicionadas mensagens claras de erro durante o processo de impressão.

- ☑️Criada uma nova interface para ação de **Armazenamento**, permitindo identificar o produto usando a **câmera para ler o QR Code**.

	- A identificação do produto agora é feita **somente via QR Code**

- ☑️Criada ação na tela de consulta de entrada para visualizar os detalhes.

	- A situação agora é exibida corretamente logo abaixo da chave da nota.

- ☑️Desenvolvida nova tela de **consulta de entradas** para os perfis **Administrador** e **Armazenador**.

	- **Administradores** podem visualizar todas as informações e detalhes.
	    
	- **Armazenadores** podem visualizar e também **executar o armazenamento** diretamente pela tela.

- ☑️Adicionado loading ao realizar uma consulta na tela de consulta de entradas.

- ☑️Adicionado filtro por chave da nota, incluindo opção para ler o código de barras da NF diretamente pela câmera.

### Expedição

- ☑️Adicionado o nome da tela no topo das seguintes páginas: Histórico de Notificações, Notificações, Transferência, Notas Fiscais, Endereços, Ajuste de Estoque, Editar Perfil e Editar Senha. 

- ☑️**Adicionado carregamento nas listas**

	- Implementado loading nas listas das telas de **Produtos** e **Consulta de NF**.
	    
	- Adicionado loading ao **expandir endereços filhos** (ex.: filhos do endereço “43 - Galpão 01”).

- ☑️Adicionado um **modal de confirmação** ao cancelar uma tarefa de transferência.

- ☑️Adicionado **loading** durante o carregamento da lista de produtos e ajustado o comportamento do checkbox **“Exibir Endereços Inativos“**.

---




