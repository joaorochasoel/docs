
# Glossário

- 🐞 Bug Resolvido

- ✅ Melhoria no Sistema

- ☑️ Nova Funcionalidade

- Padrão de listagem:
	- Símbolo Card/Branch - **Título**
		- Alteração 1
		- Alteração 2
		- Rotas Afetadas: 
			- Se tiver

---
# Bugs

- 🐞 Rex-1337 - **Deve ser adicionado o transferable do stock_io na rota "stock/input"**
	- Na rota de consulta das entradas, adicionado a informação do transferable, para que consiga pegar a informação para o processo de armazenamento.
	- **Rotas afetadas:** 
		- `/stock/input`

- 🐞 Rex-1329 - **Erro no cálculo do tempo gasto na tarefa para tarefas iniciadas em um dia diferente de quando foi incluída**
	-  Ajustado filtro do relatório para seguir a regra: só retornamos tarefas que têm tempo de execução dentro do dia filtrado, excluindo aquelas que já começaram/terminaram fora do intervalo.
	- Transformação do método em protected
	- Adição de 3 testes unitários para cobrir os seguintes cenários em tests/Unit/Shared/TaskProgressReportServiceTest.php.
		- não mostrar tarefas fora do dia
		- manter pendentes sem início
		- retornar tarefas com execução dentro do período
	- Coluna `users.sector` removida pela migration `2025_10_06_114936_remove_column_sector_users_table.php`
	- Campo `sector` passou a existir na tabela `transactions`
	- Relatório de adm está filtrando as transações de stock-input usando transactions.sector
	- **Rotas Afetadas**: 
		- report/tasks/users/progress-resumed
		- report/picking-order/users/progress

- 🐞 Rex-1324 - **Erro na rota /address/search**
	- Corrigido erro ao tentar filtrar o endereço pelo nome.
	- **Rota afetada:**  
		- `/address/search`

- 🐞 Rex-1321 - **Erro ao filtro do responsável na consulta de tarefas de saídas**
	- Corrigido erro ao consultar picking_orders filtrando o responsável da tarefa.
	- **Rota afetada:** 
		- `stock/expedition/output/picking-order`

- 🐞 REX-1319 - **Não está exibindo OP e Data de movimentação para saídas da Expedição**
	- Adicionada a informação de OP e Data Movimentação para histórico de saídas e ajuste. Essas informações são exclusivas para reason de pré-fatura.

- 🐞 REX-1312 - **O job de importação das invoices está ficando parado ao ser executado pelo worker**
	- CANCELADO.
	- MOTIVO: Corrigido na atualização da versão v1.3.1.

- 🐞 REX-1318 - **Alterar a importação das pré-faturas para não alterar para 5 pré-faturas já iimportadas**
	- Feito ajuste para que ao fazer a importação das pré-faturas e caso a pré-fatura já tenha sido importada anteriormente, caso de algum erro não atualize o status para `sync_fail`.
	- Rota afetada: 
		- `/integration/sync-output`

---

# Melhorias

- ✅ REX-1336 - **Criar v2 da api de geração da tarefa**
	- Criado nova rota para criação de `picking_orders`
	- Criado novas versões dos services para criar a `picking_orders` e `picking_order_products`.
	- Criado `migration` para adicionar o campo de `amount` no `picking_order_products`.
	- Corrigido nova rota geração de `picking_orders` para que não valide se o `stock_io_products` já está em uma `picking_orders`, e somente valide se não excede o amount.
	- Rota criada: POST - `/stock/picking-order/store/{stockIO}`

- ✅REX-1332 - **Ajustar as permissões do endereço para o setor de almoxarifado**
	- Alteradas opções para filtro conforme o setor.
		- Para expedição foi mantida as opções que já existiam.
		- Para o setor almoxarifado foi adicionado novas opções
		- utilzado a api v2 para buscar os produtos.
	- corrigido o bug na busca de origem e família.

- ✅ REX-1323 - **Deve ser liberado para todos os niveis de acesso do setor de almoxarifado a consulta de fornecedores**
	- Adicionado permissão para os usuários do setor de almoxarifado para consulta de fornecedor.
	- Corrigido policy de supplier para que todos consigam consultar os registros de suppliers.
	- Rotas afetadas:
		- `/supplier` - `/supplier/{supplier}`

- ✅ REX-1322 - **Alterar ordem das colunas Peso e Quantidade na tela de criar Tarefa** 
	- Alterada a ordem das colunas na tela de geração de tarefa de separação.


- ✅ REX-1315 - **Adicionar sequencial do item no pedido, nas telas de detalhe da saída e tarefa**
	- Adicionada informação da sequência do item no pedido, nas telas de detalhes da tarefa e detalhes da saída.

- ✅ REX-1307 - **Adicionar application_name nas queries executadas pelo sistema**
	- Feito alteração para que no log de querys, grave junto o application_name, separando entre Jobs e consultas.
	- Corrigido a forma de registrar o application_name, para que seja registrado no banco em `pg_stat_activity` e não nos logs de query, junto com o nome do Job quando era uma query executado pelo job.
	- Rotas Afetadas: 
		- Todas

- ✅ REX-1299 - **Adicionar componente nos detalhes do produto para visualizar as entradas pendentes**
	- Criado componente para visualizar as entradas pendentes de um produto.

- ✅ REX-1282 - **Ajuste do menu e route para considerar o setor do usuário**
	- Refatorada lógica de permissão para menus e rotas.
	- Adicionada consulta de “Usuários” para Administrador do setor de Conferencia
	- Adicionada consulta de “Nota fiscal” para Portaria do setor de Conferencia
	- Adicionada a consulta de “Endereço” para Administrador do setor de Almoxarifado
	- Removida consulta de “Notas Fiscais” para Administrador do setor de Expedição

-  ✅ REX-566 - **Adicionar a possibilidade de filtrar o endereço pelo id**
	- Adicionada a opção de filtrar o endereço pelo id.

---

# Novas Funcionalidades

- ☑️ REX-1254 - **Desenvolvimento da API de armazenamento de itens (Backend)**
	- Ajustado rota de entrada do item para que receba um amount como parâmetro para que o usuário possa selecionar a quantidade que irá ser armazenada no endereço.
	- Criado validação para verificar se a quantidade informada excede a quantidade disponível no item.
	- Ajustado mensagem de quando o produto não faz parte do endereço de origem, para que fique mais genérica.
	- Corrigido parâmetro da request priority_value para que seja string, ao invés de integer, já que os valores podem ser alfanúmericos.
	- Corrigido parâmetro da request amount, que estava como float, e alterado para numeric, pois no validador dos parâmetros de request não existe float, somente numeric.
	- Corrigido processo de transferência do item para que quando precise filtrar algo do integration do item, verifique qual o parâmetro contidos para montar os filtros.
	- Corrigido processo de transferência do item, para que seja possível remover o vinculo com o picked_items do item quando o mesmo se encontrar num StockIO de entrada do almoxarifado.
	- Feito ajuste para que não seja obrigatório a informar o priority_value para fazer a transferencia dos items.
	- Ajustado SQL para identificar o item do produto, para que consiga encontrar os valores null no integrations.
	- Ajustado mensagem quando o item não é encontrado.
	- Criado validação para caso o produto tenha configuração de prioridade mas não foi informado o priority_value.
	- Rota afetada: 
		- `/stock/input/process-item/{fromTransferable}/to/{toTransferable}`

- ☑️ REX-1253 - **Desenvolvimento de API de detalhes da NF e sugestão de endereço (Backend)**
	- Criado migration para adicionar nova função do banco de dados para retornar a sugestão do endereço para o produto, baseado nas regras:
		- Encontrar endereços que tenham aquele produto armazenado;
		- Encontrar endereços que tenham permissão para armazenar aquele produto, ou a família, ou a origem dele;
		- Se não encontrar em nenhuma das regras acima, listar 10 endereços que não tenham produtos armazenados e não tenham configuração de permissão.
		- Criado nova rota para listar a sugestão de endereços consultando a função do banco de dados.
		- Ajustado migration para criar a função de sugestão de endereço para que fique conforme a regra necessária de filtrar o setor do endereço.
		- Ajustado rota de sugestão de endereço para que ao invés de receber direto o id do produto, receba o id do stock_io_products, e para que consiga pegar a informação do setor do stock_ios que ele pertence.
		- No rota de sugestão de endereço, criado validação do tipo do stock_ios do stock_io_products informado, pois deve ser somente do tipo entrada.
	- Rota criada:
		- `/address/{product}/suggestion`

- ☑️ REX-1252 - **Adicionar ação de impressão (Frontend)**
	- Adicionada ação para imprimir o Qrcode e outra ação para identificar um item.
	- Ao gerar um novo item (sucesso ou falha na request) não será mais fechada a tela automaticamente, dessa forma foi necessário adicionar um loading nos itens aguardando o retorno da request que recarrega os detalhes da entrada.
	- Adicionada a informação do priority_field (quando o produto possuir)
	- corrigido o layout dos botões que estavam desalinhados.
	- Ajustes e correções no Título e formatação da quantidade
	- Adicionar campo de data quando a prioridade é definida como “Data de Validade“

- ☑️ REX-1251 - **Ajuste da API de transferência (Backend)**
	- CANCELADO
	- Ajustado o retorno dos items do endereço para que considere o priority_field e priority_order para ordenação.
	- Rota afetada:
		- `/address/{address}`

- ☑️ REX-1250 - **Interface de visualização dos detalhes da NF (Frontend)**
	- Criada ação para “ver detalhes” da entrada na tela de consulta de entradas para o almoxarifado.
	- Alterada label para “Sequência NF“.
	- Adicionado em cada produto um accordion para exibir a lista dos itens que já foram criados para o produto.
	- Ajustadas quantidades dos produtos.
	- Adicionado accordion para os Itens Identificados e Endereços Sugeridos
	- Na rota de sugestão de endereços (`/api/v1/address/122344/suggestion`) está sendo enviado o id do stock_io_product
	- Ajustado para poder clicar para abrir o accordion em toda a parte de cima do componente
	- Cursor pointer está apenas no accordion.
- ☑️ REX-1249 - **Desenvolvimento da API de detalhes dos itens pendentes de entrada (Backend)**
	- Criado rota para detalhes das itens da entrada de almoxarifado.
	- Rota criada:
		- `/stock/input/{stockIO}`

- ☑️ REX-1248 - **Desenvolvimento da API de geração de etiqueta com QR Code (Backend)**
	- Criada API que gera as informações necessárias para a formação do Qr Code do item.
	- Agora o retorno ira procurar (e retornar) pelo campo informado no item (priority_field).
	- Criado um endpoint para gerar o item caso não exista.
	- Criada validação para verificar se o item já foi criado.
	- Criadas policies.
	- Ajustado o endpoint de gerar qrcode.
	- Criado tradução e validações de erro.
	- Ajustado para que ao gerar um item para um produto que tenha configuração de prioridade, gere o picked_item para o item, conforme feito na importação de movimentação.
	- Corrigido parâmetro de priority_value para ser uma string ao invés de um inteiro.
	- Ajustado geração de item para validar se a quantidade informada para o novo item não excede a quantidade do stock_io_product.
	- No processItemQrCode do StockController, corrigido validação do priority_field para que seja pelo número do enum e não pelo label.
	- No job de importação das movimentações do almoxarifado, SeniorSyncInputWarehouseJob, corrigido o DTO do integration do item para que não salve mais com o moviment_date mas salve com o priority_field e priority_value como null.
	- Na Geração do item da entrada do almoxarifado, corrigido busca do item para que o filtro pelo produto seja pelo id do produto.
	- Na geração do item da entrada, ajustado para quando não encontrar o stock_io_products, apresentar mensagem de produto não encontrado.
	- Corrigido geração de item, para que ao gerar o `picked_items` utilize o amount informado na request ao invés do amount do `stock_io_products`.
	- Na rota de geração de item, ajustado para que não tenha mais o parametro de `priority_field`, assim pegando da configuração do produto, família ou origem.
	- Na rota de QrCode, corrigido o retorno para que pegue os valores direto do integration do itens gerados.
	- Corrigido erro ao tentar gerar um items, onde estava retornando o enum completo, e não somente o valor dele, que é a única informação necessária nesse processo.
	- Corrigido processo de gerar item, para que não valide se já foi gerado um item para o produto informado, somente verifique se não excede a quantidade do stockIOProduct dele.
	- Ajustado geração dos items para que caso seja informado as mesmas informações para o mesmo produto da entrada, seja alterado o item que já existe.
	- Corrigido parâmetro amount na rota de gerar o item.
	- Rota nova criada
		- `GET item/{item}/generate-qrcode`
	- Rotas afetadas:
		- `/item/{stockIO}/generate-item`
		- `/integration/sync-warehouse-input`
		- `/stock/input/process-item/{fromTransferable}/to/{toTransferable}`
		- `/item/{item}/qrcode`

- ☑️ REX-1247 - **Interface de Consulta para Itens Pendentes Entrada (Frontend)**
	- Iniciada nova tela de entradas para o setor do almoxarifado. A tela de entradas que já existia foi mantida somente para o setor Expedição.
	- Criada consulta de entradas pendentes.
	- Adicionados filtros conforme a api. Ao abrir a tela, por padrão a situação default será “Não Iniciada“.
	- Alterado nome do filtro para Data da Entrada
	- Alterado o nome da coluna e o atributo utilizado para exibir na coluna agora é o “created_at“
	- Adicionado como filtro de fornecedor o código do fornecedor no erp (CODFOR).

- ☑️ REX-1246 - **Implementação do serviço de sincronização de entrada de itens (Backend)**
	- Desenvolvido ws para importação das movimentações por NF.
	- Criado job para importação das entradas do almoxarifado.
	- No Job de importação, irá buscar as movimentações no Senior, via webservice, e então cadastrar como um `stock_ios`, com type como 1 = Input, e a reason como 3 = Invoice. e sector como 1 = Warehouse.
	- Feito alteração para que após cadastrar itens da entrada(stock_io_products), verifique se os produtos ligados ao item tenho configuração de prioridade informado, caso não tenha irá gerar um Items para aquele itens da entrada.
	- Organizado melhor os imports no arquivo SeniorSyncInputWarehouseJob.
	- Alterado o parâmetro de enterprise_code, para company_code, para seguir o padrão já utilizado em outros lugares.
	- Corrigido erro ao tentar sincronizar entrada do almoxarifado.
	- Feito alteração para que seja possível enviar filtros para a sincronização da entrada do almoxarifado para o webservice.
	- Corrigido importação das entradas para que o stock_ios fique na situação de pendente ao terminar a sincronização.
	- Corrigido integration do item da entrada do almoxarifado, para não salvar a production_order que não existe, e ficava sempre null.
	- Corrigido importação das movimentações da entrada do almoxarifado para que não gere um stock_ios para cada produto de nota fiscal, e sim agrupe os produtos.
	- Ajustado importação das movimentações para que gere o picked_items do items, quando gerado o items na importação.
	- Ajustado validação se o produto tem configuração de prioridade, pois não estava considerando a família e a origem.
	- Verificado que os stock_ios que estavam ficando com o status de sincronizando, estão dando erro de produto não encontrado, ajustado para que caso de erro na sincronização, deixe o stock_ios como sync_fail.
	- Rota criada:
		- `/integration/sync-warehouse-input`

- ☑️ REX-1245 - **Desenvolvimento da API de Consulta de Itens Pendentes (Backend)**
	- Criado endpoint para trazer todas StockIo de entrada com opções de filtros.
	- Ajustada a Policy para receber o nomo método.
	- Criado resource de Product, PickedItem, StockIoInputInvoice e StockIoProductInputInvoice.
	- Criado request para receber os parametros possíveis.
	- Criado classe de filtro para centralizar os filtros vindos da request.
	- O filtro de Key (chave da NF) já existia, porém, o laravel docs não pega bem esse tratamento. Ajustado para que mostre no laravel-docs, feito de uma maneira diferente.
	- Ajustado a nomenclatura dos parametros no endpoint.
	- Ajustado os filtros de supplier e invoice_key para que sejam buscados do integration do stockIo. 
	- Removido o responsible_id e issue_date dos filtros.
	- Removida a obrigatoriedade dos filtros quando reason 3 (INVOICE)
	- Adicionado o Item ao PickedItem para que seja usado mais pra frente.
	- Ajustado o filtro de Status para ser possível filtrar mais do que um status.
	- Adicionado o supplier do integration do stockIO.
	- Agora é buscado primeiro o suppliers pelo integration e depois filtrado pelo supplier.
	- Ajustado busca do fornecedor para que utilize o namespace do para encontrar o integration.
	- Ajustado parametro de created_at, para que tenho o formato de data como d/m/Y.
	- Ajustado retorno da consulta das entradas do almoxarifado para que não traga as informações do stock_io_products.
	- Ajustado também para não trazer stock_ios que estão na situação 4 e 5, sincronizando e falha na sincronização.
	- Rota afetada: 
		- `/stock/input`

- ☑️ REX-523 - **Criar ws novos para as importações do sistema**
	- Criado WS 
