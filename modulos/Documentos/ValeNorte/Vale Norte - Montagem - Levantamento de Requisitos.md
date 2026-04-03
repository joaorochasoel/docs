---
created: 2026-03-16 11:31
tipo: "[[levantamento]]"
indexes: "[[soeltech]]"
empresa / cliente: "[[Vale Norte]]"
projeto: "[[vale norte - expedicao]]"
---
# Documento de Especificação de Requisitos

**Vale Norte - App de Montagem v1.0**

---

## Versão, Alterações e Autor

| Versão | Data       | Alterações                                  | Autor      |
| ------ | ---------- | ------------------------------------------- | ---------- |
| 1.0    | 2026-03-12 | Estrutura inicial do levantamento funcional | Davi Lemes |

---

## Sumário

1. [Introdução e Visão Geral do Sistema](#introdução-e-visão-geral-do-sistema)
2. [Dicionário de Dados](#dicionário-de-dados)
3. [Usuários do Sistema](#usuários-do-sistema)
4. [Requisitos do Sistema](#requisitos-do-sistema)

   * [Requisitos Gerais do Sistema](#requisitos-gerais-do-sistema)
   * [Requisitos Específicos](#requisitos-específicos)
5. [Detalhamento dos Requisitos do Sistema](#detalhamento-dos-requisitos-do-sistema)
6. [Modelos do Sistema](#modelos-do-sistema)
7. [Aplicação do convex](#aplicacao-do-convex)

---

## Introdução e Visão Geral do Sistema

O App de Montagem tem como objetivo apoiar o processo operacional de montagem de cargas, permitindo que o operador visualize as cargas pendentes, acesse os clientes vinculados a cada carga, consulte os itens que precisam ser montados e registre a montagem de pacotes com seus respectivos itens, quantidades, peso e dimensões.

O sistema possuirá duas áreas principais acessadas por **bottom tabs**: **Cargas a Montar** e **Cargas a Imprimir**.

Na aba **Cargas a Montar**, o operador executa o processo de montagem dos pacotes. Na aba **Cargas a Imprimir**, o operador visualiza as cargas já liberadas para impressão de etiqueta após a conclusão e validação do processo pelo ERP.

A comunicação com o ERP ocorrerá por meio de webservices. O app consumirá os serviços de listagem, montagem de pacote, finalização da montagem e impressão de etiqueta. Além disso, haverá integração com **Convex** para atualização em tempo real das cargas liberadas para impressão, a partir de eventos recebidos do ERP por meio de API intermediária.

Um ponto central do sistema é que os itens serão apresentados de forma **consolidada visualmente** para o operador, mesmo quando pertençam a pedidos distintos. Entretanto, no momento da comunicação com o ERP, o sistema deverá respeitar a distribuição real dos quantitativos por pedido, utilizando os respectivos IDs de pedido internamente.

---

## Dicionário de Dados

Esta seção busca definir termos usados no decorrer do documento facilitando o entendimento do mesmo, podendo ser dados específicos da empresa do cliente ou siglas utilizadas.

| Dado                | Significado                                                                       |
| ------------------- | --------------------------------------------------------------------------------- |
| Carga               | Agrupamento logístico a ser montado e posteriormente expedido                     |
| Cliente             | Destinatário vinculado a uma carga                                                |
| Item                | Produto pertencente a um ou mais pedidos do cliente                               |
| Quantidade Prevista | Quantidade total esperada para montagem do item                                   |
| Quantidade Atendida | Quantidade já montada/apontada para o item                                        |
| Pacote              | Agrupamento físico de itens montados com peso e dimensões informadas              |
| Pedido              | Documento/origem comercial do item dentro da carga                                |
| ERP                 | Sistema responsável pelas validações e processamento oficial da operação          |
| Convex              | Camada utilizada para refletir em tempo real a liberação de cargas para impressão |
| Cargas a Montar     | Aba do aplicativo destinada ao processo de montagem                               |
| Cargas a Imprimir   | Aba do aplicativo destinada às cargas liberadas para impressão                    |

---

## Usuários do Sistema

Essa seção descreve todos os usuários do sistema, através do seu papel e da sua responsabilidade. Devem ser explícitas possíveis diferenças de papéis de permissões de usuário.

| Usuário               | Funções                                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Operador de Montagem  | Realiza login, consulta cargas, seleciona clientes, informa quantidades por item, registra pacotes e finaliza montagens |
| ERP                   | Valida regras operacionais, registra montagem, finaliza processos internos e libera cargas para impressão               |
| API de Integração     | Recebe eventos do ERP e atualiza a camada de sincronização em tempo real                                                |
| Operador de Impressão | Consulta cargas liberadas e solicita a impressão das etiquetas                                                          |

---

## Requisitos do Sistema

### Requisitos Gerais do Sistema

| ID    | Descrição                                                                                                     | Versão | Data       | Responsável pelo Levantamento |
| ----- | ------------------------------------------------------------------------------------------------------------- | ------ | ---------- | ----------------------------- |
| RG-01 | O sistema deve permitir autenticação do operador por login e senha                                            | 1.0    | 2026-03-12 | Davi Lemes                    |
| RG-02 | O aplicativo deve possuir navegação principal por bottom tabs com as abas Cargas a Montar e Cargas a Imprimir | 1.0    | 2026-03-12 | Davi Lemes                    |
| RG-03 | O sistema deve consumir webservices do ERP para obtenção e envio das informações operacionais                 | 1.0    | 2026-03-12 | Davi Lemes                    |
| RG-04 | O sistema deve apresentar mensagens de erro retornadas pelo ERP ao operador                                   | 1.0    | 2026-03-12 | Davi Lemes                    |
| RG-05 | O sistema deve manter as cargas a imprimir atualizadas em tempo real por meio de Convex                       | 1.0    | 2026-03-12 | Davi Lemes                    |

### Requisitos Específicos

| ID     | Descrição                                                                                                                                       | Versão | Data       | Responsável pelo Levantamento |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ---------- | ----------------------------- |
| RAP-01 | O sistema deve listar as cargas pendentes de montagem retornadas pelo webservice de cargas a montar                                             | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-02 | O sistema deve permitir ao operador acessar os clientes vinculados à carga selecionada                                                          | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-03 | O sistema deve exibir os itens do cliente com identificação visual composta por código, nome, quantidade prevista, quantidade atendida e status | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-04 | O sistema deve consolidar visualmente itens iguais do mesmo cliente, ainda que pertençam a pedidos distintos                                    | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-05 | O sistema deve manter internamente o vínculo dos quantitativos consolidados com os respectivos IDs de pedido para envio correto ao ERP          | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-06 | O sistema deve permitir informar quantidades parciais por item para composição de um pacote                                                     | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-07 | O sistema deve permitir criar um pacote com múltiplos itens na mesma operação                                                                   | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-08 | O sistema deve exigir o preenchimento de altura, largura, profundidade e peso para finalização do pacote                                        | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-09 | O sistema deve aceitar valores decimais para dimensões e peso                                                                                   | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-10 | O sistema deve considerar altura, largura e profundidade em centímetros e peso em quilogramas                                                   | 0.0    | 2026-03-12 | Davi Lemes                    |
| RAP-11 | O sistema deve enviar ao ERP a composição do pacote com itens, quantidades, dimensões, peso e distribuição por pedido                           | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-12 | O sistema deve atualizar a lista de itens do cliente após sucesso na montagem do pacote                                                         | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-13 | O sistema deve destacar visualmente o status do item de acordo com a quantidade atendida                                                        | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-14 | O sistema deve permitir finalizar a montagem de uma carga após a conclusão operacional dos seus itens/clientes                                  | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-15 | O ERP deverá acionar uma API intermediária para sinalizar que a carga foi liberada para impressão                                               | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-16 | O sistema deve exibir na aba Cargas a Imprimir apenas as cargas liberadas após processamento do ERP                                             | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-17 | O sistema deve permitir solicitar a impressão da etiqueta da carga liberada                                                                     | 1.0    | 2026-03-12 | Davi Lemes                    |
| RAP-18 | O sistema deve remover ou atualizar a carga na listagem de impressão após sucesso da impressão                                                  | 1.0    | 2026-03-12 | Davi Lemes                    |

---

## Detalhamento dos Requisitos do Sistema

### Detalhamento dos Requisitos Gerais do Sistema

#### DG1 - Fluxo de Autenticação - [RG-01]

**Descrição Sucinta:**
Permite ao operador acessar o aplicativo por meio de credenciais válidas.

**Atores:**
Operador de Montagem

**Pré-Condições:**

* Operador possuir credenciais válidas
* Serviço de autenticação disponível

**Pós-Condições:**

* Operador autenticado no aplicativo
* Sessão iniciada com sucesso

**Fluxo Básico:**

1. O operador acessa a tela de login
2. O operador informa usuário e senha
3. O sistema envia os dados para autenticação
4. O sistema valida a resposta
5. O operador é redirecionado para a estrutura principal com bottom tabs

**Exceção ao Passo:**

1. Caso as credenciais sejam inválidas, o sistema exibe a mensagem de erro correspondente
2. Caso ocorra falha de comunicação, o sistema informa o erro ao operador

**Restrições:**

* Login e senha são obrigatórios
* O operador somente acessa o sistema após autenticação válida

**Critérios de Aceitação:**

* O sistema autentica o operador com credenciais válidas
* O sistema impede acesso com credenciais inválidas
* O sistema exibe mensagem adequada em caso de erro

---

#### DG2 - Fluxo de Consulta de Cargas a Montar - [RG-02, RG-03, RAP-01]

**Descrição Sucinta:**
Permite ao operador visualizar as cargas pendentes de montagem.

**Atores:**
Operador de Montagem, ERP

**Pré-Condições:**

* Operador autenticado
* Webservice de cargas a montar disponível

**Pós-Condições:**

* Lista de cargas exibida ao operador

**Fluxo Básico:**

1. O operador acessa a aba Cargas a Montar
2. O sistema consome o webservice de cargas a montar
3. O sistema recebe a lista de cargas
4. O sistema apresenta as cargas em formato de lista/cards
5. O operador seleciona a carga desejada

**Exceção ao Passo:**

1. Caso não existam cargas, o sistema exibe estado de lista vazia
2. Caso haja falha no consumo do serviço, o sistema exibe erro ao operador

**Restrições:**

* A aba deve estar disponível na navegação principal
* A listagem depende exclusivamente dos dados retornados pelo serviço

**Critérios de Aceitação:**

* O sistema exibe as cargas retornadas pelo ERP
* O operador consegue selecionar uma carga
* O sistema trata corretamente ausência de dados e erro de comunicação

---

#### DG3 - Fluxo de Consulta de Clientes da Carga - [RAP-02]

**Descrição Sucinta:**
Permite ao operador visualizar os clientes associados à carga selecionada.

**Atores:**
Operador de Montagem

**Pré-Condições:**

* Existir carga selecionada

**Pós-Condições:**

* Lista de clientes exibida ao operador

**Fluxo Básico:**

1. O operador seleciona uma carga
2. O sistema exibe os clientes vinculados à carga
3. O operador visualiza os clientes e seus respectivos status
4. O operador seleciona o cliente desejado

**Exceção ao Passo:**

1. Caso a carga não possua clientes válidos, o sistema exibe informação adequada
2. Caso os dados estejam inconsistentes, o sistema impede o prosseguimento e exibe erro

**Restrições:**

* O cliente deve pertencer à carga selecionada
* O status do cliente deve refletir o andamento da montagem

**Critérios de Aceitação:**

* O sistema lista os clientes da carga
* O sistema permite seleção de um cliente
* O status de cada cliente é exibido visualmente

---

#### DG4 - Fluxo de Consulta de Itens do Cliente - [RAP-03, RAP-04, RAP-05, RAP-13]

**Descrição Sucinta:**
Permite ao operador visualizar os itens do cliente, já consolidados visualmente, mantendo internamente a separação por pedido.

**Atores:**
Operador de Montagem, ERP

**Pré-Condições:**

* Existir cliente selecionado
* Dados da carga e do cliente disponíveis

**Pós-Condições:**

* Lista de itens do cliente exibida ao operador

**Fluxo Básico:**

1. O operador acessa o cliente desejado
2. O sistema exibe a lista de itens do cliente
3. Cada item é apresentado com código, nome, quantidade prevista, quantidade atendida e status
4. Itens iguais pertencentes a pedidos distintos são apresentados de forma consolidada
5. O sistema preserva internamente a estrutura de vínculo entre item e pedidos de origem

**Exceção ao Passo:**

1. Caso não existam itens pendentes ou disponíveis, o sistema exibe mensagem correspondente
2. Caso haja inconsistência entre item consolidado e pedidos de origem, o sistema impede a continuidade e registra erro

**Restrições:**

* A consolidação é apenas visual
* O vínculo por pedido não pode ser perdido internamente
* O status do item deve refletir a quantidade atendida

**Critérios de Aceitação:**

* O operador visualiza os dados principais do item
* O item consolidado não expõe a separação por pedido na interface
* O sistema mantém a rastreabilidade por pedido para integração

---

#### DG5 - Fluxo de Montagem de Pacote - [RAP-06, RAP-07, RAP-08, RAP-09, RAP-10, RAP-11, RAP-12]

**Descrição Sucinta:**
Permite ao operador informar as quantidades que comporão um pacote, preencher peso e dimensões e registrar a montagem junto ao ERP.

**Atores:**
Operador de Montagem, ERP

**Pré-Condições:**

* Existir cliente selecionado
* Existirem itens com saldo disponível para montagem
* Operador estar na tela de itens do cliente

**Pós-Condições:**

* Pacote registrado com sucesso no ERP
* Lista de itens atualizada após sucesso

**Fluxo Básico:**

1. O operador informa as quantidades dos itens que comporão o pacote
2. O sistema valida localmente se há pelo menos um item com quantidade informada
3. O operador avança para a tela de montagem do pacote
4. O sistema apresenta o resumo dos itens selecionados
5. O operador informa altura, largura, profundidade e peso
6. O operador finaliza o pacote
7. O sistema monta o payload de integração respeitando os vínculos por pedido
8. O sistema envia os dados ao ERP
9. O ERP valida a operação
10. O sistema recebe a resposta de sucesso
11. O sistema atualiza a lista de itens do cliente

**Exceção ao Passo:**

1. Caso nenhuma quantidade seja informada, o sistema impede o avanço
2. Caso dimensões ou peso não sejam informados, o sistema impede a finalização
3. Caso o ERP retorne erro de validação operacional, o sistema exibe a mensagem retornada
4. Caso ocorra erro de comunicação, o sistema informa o operador

**Restrições:**

* Dimensões e peso são obrigatórios
* Dimensões aceitam decimal e são informadas em centímetros
* Peso aceita decimal e é informado em quilogramas
* Regras específicas de limites físicos são validadas pelo ERP e tratadas pelo app apenas via retorno de erro

**Critérios de Aceitação:**

* O operador consegue montar pacote com um ou mais itens
* O sistema exige peso e dimensões
* O ERP recebe a distribuição correta por pedido
* Após sucesso, a lista é atualizada com os quantitativos atendidos

---

#### DG6 - Fluxo de Finalização da Montagem da Carga - [RAP-14]

**Descrição Sucinta:**
Permite ao operador sinalizar o encerramento da montagem de uma carga.

**Atores:**
Operador de Montagem, ERP

**Pré-Condições:**

* Existir carga em processo de montagem
* Operador estar na tela de clientes da carga

**Pós-Condições:**

* Montagem da carga finalizada no ERP
* Processo interno do ERP apto a continuar

**Fluxo Básico:**

1. O operador acessa a tela de clientes da carga
2. O operador aciona a opção Finalizar Montagem
3. O sistema envia a solicitação de finalização ao ERP
4. O ERP registra a finalização
5. O sistema apresenta retorno adequado ao operador

**Exceção ao Passo:**

1. Caso o ERP identifique pendências, o sistema exibe o erro retornado
2. Caso ocorra falha de comunicação, o sistema informa o operador

**Restrições:**

* A finalização está sujeita às validações do ERP
* O app não executa as validações internas do ERP, apenas apresenta os retornos

**Critérios de Aceitação:**

* O operador consegue solicitar a finalização
* O sistema exibe erros retornados pelo ERP
* A carga segue para o próximo estágio após sucesso no ERP

---

#### DG7 - Fluxo de Liberação para Impressão em Tempo Real - [RG-05, RAP-15, RAP-16]

**Descrição Sucinta:**
Permite que as cargas finalizadas e processadas pelo ERP sejam disponibilizadas na aba Cargas a Imprimir em tempo real.

**Atores:**
ERP, API de Integração, Convex, Operador de Impressão

**Pré-Condições:**

* A carga ter sido finalizada
* O ERP ter concluído seus processos internos
* Integração com API intermediária e Convex disponível

**Pós-Condições:**

* Carga disponível na aba Cargas a Imprimir

**Fluxo Básico:**

1. O ERP conclui seus processos internos após a finalização da montagem
2. O ERP aciona a API intermediária informando a liberação da carga para impressão
3. A API intermediária registra o evento
4. A informação é propagada em tempo real por meio do Convex
5. O aplicativo atualiza a aba Cargas a Imprimir
6. O operador visualiza a carga liberada

**Exceção ao Passo:**

1. Caso o ERP não consiga notificar a API, a carga não será refletida em tempo real até regularização do processo
2. Caso haja falha na sincronização em tempo real, a aplicação deverá tratar a indisponibilidade de forma apropriada

**Restrições:**

* A liberação para impressão depende exclusivamente do ERP
* O aplicativo não define a liberação, apenas a reflete

**Critérios de Aceitação:**

* A carga liberada passa a aparecer na aba Cargas a Imprimir
* A atualização ocorre em tempo real via Convex
* O operador não precisa reiniciar o app para ver a nova carga

---

#### DG8 - Fluxo de Impressão de Etiqueta - [RAP-17, RAP-18]

**Descrição Sucinta:**
Permite ao operador solicitar a impressão da etiqueta de uma carga liberada.

**Atores:**
Operador de Impressão, ERP

**Pré-Condições:**

* Existir carga liberada para impressão
* Operador estar na aba Cargas a Imprimir

**Pós-Condições:**

* Solicitação de impressão enviada ao ERP
* Carga removida ou atualizada na listagem em caso de sucesso

**Fluxo Básico:**

1. O operador acessa a aba Cargas a Imprimir
2. O operador seleciona a carga desejada
3. O sistema exibe os detalhes da carga
4. O operador aciona a opção Imprimir Etiqueta
5. O sistema envia a solicitação ao ERP
6. O ERP processa a impressão
7. O sistema recebe o retorno de sucesso
8. O sistema atualiza a listagem de cargas a imprimir

**Exceção ao Passo:**

1. Caso o ERP retorne erro de impressão, o sistema exibe a mensagem ao operador
2. Caso ocorra falha de comunicação, o sistema informa o operador

**Restrições:**

* Apenas cargas liberadas podem ser impressas
* A execução efetiva da impressão depende do ERP

**Critérios de Aceitação:**

* O operador consegue solicitar a impressão
* O sistema exibe erro quando o ERP rejeita a operação
* Em caso de sucesso, a listagem é atualizada

---

## Tempos de Desenvolvimento

| ID          | Tempo de Desenvolvimento |
| ----------- | ------------------------ |
| DG-01       | 1h                       |
| DG-02       | 2h                       |
| DG-03       | 3h                       |
| DG-04       | 3h                       |
| DG-05       | 5h                       |
| DG-06       | 1h                       |
| DG-07       | 6h                       |
| DG-08       | 2h                       |
| Teste       | 6h                       |
| Deploy      | 7h                       |
| Implantação | 7h                       |
| Total       | 43h                      |


---

## Modelos do Sistema

![[Screenshot 2026-03-12 at 14.59.58.png]]
---

## Aplicação do convex

- A chamada dos Webservices do erp e tratamento dos retornos se dará utilizando a funcionalidade de 'actions' disponibilizadas pelo convex;
- Para a atualização em tempo real das **Cargas a Imprimir** será feita uma action que solicitará as informações do 'Websersive' e armazenará em um banco de dados no convex. E será utilizado o recurso de 'query' para sempre exibir os dados atualizados em tela desse banco;
- Para garantir que os dados do banco sempre sejam os mais recentes, sempre que um 'Webservice' que altere os registro de **Carga a Imprimir** for chamado, a 'action' desse 'Webservice' também irá chamar a 'action' que atualiza os dados do banco. Dessa maneira a 'query' sempre irá retornar em tela as informações atualizadas com relação ao 'ERP'.