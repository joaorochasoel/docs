
# Checklist de Implantação — Módulo de Gestão do Leite

Este documento tem como objetivo validar o funcionamento completo do sistema de gestão do leite durante o processo de implantação junto ao cliente.

Alguns pontos importantes não estarão contemplados nessa primeira fase de implantação:
- Integração com a balança de pesagem da carga
- Integração com o sistema de análise da coleta
- Campo para anexo do teste de tuberculose

Os campos de Requisitos do Produtor e os campos de Análise do leite foram criados com base nas planilhas que foram enviadas por e-mail. Caso haja a necessidade de criar novos campos, na implantação será abordada a rotina para criação dos campos que poderá ser feita por parte da equipe da própria Languiru.

Cada item deve ser validado pelo consultor junto ao cliente no momento da implantação.

Qualquer ponto levantado pelo consultor junto ao cliente que não esteja contemplado nesse documento, deve ser anotado pelo consultor para que posteriormente seja feita a análise pela equipe de desenvolvimento.

---

# 1. Pré-requisitos do Sistema

Antes de iniciar os testes no módulo, verificar se todas as configurações necessárias foram realizadas no sistema web.

## Cadastro de Pessoas

- [ ] Pessoas cadastradas no sistema web

Validação:
- Acessar o menu **Único > Pessoas > Pessoa** no sistema web
- Confirmar que as Pessoas que serão associadas com os produtores estão cadastradas
- Verificar dados de endereço e contatos

Possíveis problemas:
- Se a pessoa não estiver cadastrada, não será possível cadastrar produtor, transportadora, motorista...

---
## Usuários

- [ ] Grupos cadastrados com as permissões corretas no sistema web
- [ ] Usuários cadastrados no sistema web
- [ ] Usuário associados aos grupos no sistema web
- [ ] Usuários possuem permissões para acessar o módulo de Gestão do Leite

Validação:
- Acessar  o menu **Estrutura > Usuários**
- Verificar se os usuários aparecem na lista
- Acessar o menu **Estrutura > Grupo**
- Verificar se os grupos aparecem na lista
- Verificar se os grupos possuem as permissões corretas
- Confirmar que os usuários possuem acesso ao módulo.

Possíveis problemas:
- Se os usuários cadastrados não estiverem associados com os grupos com as permissões corretas, eles podem ter acesso a rotinas restritas do sistema.

---
## Cadastro de Transportadora

- [ ] Transportadora vinculada a uma pessoa cadastrada.

Validação:
- Acessar o menu **Único > Transporte > Transportadora**.
- Verificar se o **Tipo de Cálculo** (por transportadora ou motorista) foi definido corretamente.
- **Tipo de Cálculo** é necessário no processo de fechamento da folha

---

## Cadastro de Veículo e Compartimentos

- [ ] Veículo cadastrado e vinculado à transportadora.
- [ ] Compartimentos de carga definidos no cadastro do veículo.

Validação:
- Acessar **Único > Transporte > Veículo**.
- Confirmar se os dados do veículo estão preenchidos corretamente.
  - Dados obrigatórios: Transportadora, Placa, Descrição do compartimento e Unidade de medida do compartimento

Possíveis problemas:
- Caso os compartimentos estejam com capacidade incorreta cadastrada, poderá gerar inconsistências no momento da coleta.

---

## Cadastro de Motorista


- [ ] Motorista cadastrado com vínculo obrigatório a uma Pessoa e Transportadora.

Validação:
- Acessar **Único > Transporte > Motorista**.
- Confirmar se os dados estão preenchidos corretamente.
  - Dados obrigatórios: Pessoa, Situação, Transportadora e Início.
- (Opcional) Verificar se um veículo específico foi vinculado para restringir as opções no aplicativo.

Observação:
- Caso ao menos um veículo tenha sido vinculado ao motorista, apenas esses ficarão disponíveis para uso no aplicativo.
- Caso nenhum veículo tenha sido vinculado ao motorista, todos da transportadora ficarão disponíveis para uso no aplicativo.

---

## Cadastro de Rota

- [ ] Rota configurada com preço por Km e quilometragem.
- [ ] Rota com situação ativa.
- [ ] Rota com transportadora vinculada.

Validação:
- Acessar **Leite > Produtores > Rotas**.
- Confirmar o "Preço por KM" e o "Total de KM" informados.
- Confirmar se situação está ativa.
- Confirmar se tem uma transportadora vinculada.

Comportamento esperado:
- A rota deve aparecer no aplicativo para o motorista iniciar o processo de coleta. Ela só aparece para motoristas que estão vinculados à mesma transportadora da rota.

Possíveis problemas:
- Caso a rota esteja com o preço por Km incorreto cadastrado, poderá gerar inconsistências no cálculo da folha do frete.

---

## Cadastro de Propriedade

- [ ] Propriedade cadastrada no sistema.

Validação:
- Acessar **Leite > Produtores > Propriedade**.
- Confirmar se os dados estão preenchidos corretamente.
  - Dados obrigatórios: Nome da Propriedade, Proprietário (Pessoa) e Endereço da Propriedade.

---

## Cadastro de Produtores

- [ ] Produtores cadastrados no sistema web
- [ ] Produtores possuem situação **ATIVA**
- [ ] Produtores possuem **coleta leite** marcada
- [ ] Produtores possuem uma rota vinculada
- [ ] Botão de rateio funciona
- [ ] Produtores rateados possuem coleta leite desmarcada

Validação:
- Acessar **Leite > Produtores > Produtor** no sistema web
- Confirmar que os produtores estão cadastrados e ativos
- Confirmar marcação do campo coleta leite
- Confirmar vinculo de produtor com rota
- Confirmar se os dados estão preenchidos corretamente.
  - Dados obrigatórios: Propriedade, Pessoa, Nome do Produtor, Endereço de Coleta, Situação, Coleta Leite e Rota.
- Confirmar se botão da rotina de rateio funciona
- Na hora de informar os produtores rateados, validar se só é possível adicionar produtores que tenham o campo coleta leite desmarcado.

Possíveis problemas:
- Se o campo coleta leite não for marcado, não será possível coletar naquele produtor
- Se a situação do produtor estiver inativa, não será possível coletar dele.

---

## Proventos e Descontos

- [ ] Proventos cadastrados no sistema web
- [ ] Descontos cadastrados no sistema web

Validação:
- Acessar a aba **Proventos**
- Confirmar que todos os itens de crédito estão cadastrados
- Confirmar que todos os itens de débito estão cadastrados
- Verificar tipo de cada provento (crédito ou débito)

---

## Tipos de Fechamento

- [ ] Tipos de fechamento cadastrados no sistema web
- [ ] Proventos vinculados aos tipos de fechamento
- [ ] Regras de negócio associadas a cada provento

Validação:
- Acessar a aba **Tipos de Fechamento**
- Confirmar que os tipos necessários estão cadastrados
- Confirmar que cada tipo de fechamento possui proventos vinculados
- Verificar se cada provento possui uma regra de negócio ativa
- Cada provento deve ter **uma regra de negócio associada**

---

## Regras de Negócio

- [ ] Regras de negócio cadastradas no sistema web
- [ ] Regras de negócio testadas e validadas

Validação:
- Acessar a aba **Regras de Negócio**
- Confirmar que as regras estão cadastradas
- Verificar que cada regra possui código Twig válido

Possíveis problemas:
- Se uma regra possuir erros de sintaxe, o fechamento falhará
- Regras inativos **não são executadas**
- A conexão com o sistema ERP não estar disponível

---

# 2. Login no Sistema

## Login

- [ ] Usuário consegue acessar o módulo de Gestão do Leite

Validação:
- Inserir usuário e senha cadastrados
- Navegar até o módulo de Gestão do Leite
- Confirmar acesso

Comportamento esperado:
- Apenas usuários com permissão acessam o módulo

---

## Permissões

- [ ] Usuário possui permissões para visualizar os dados conforme as permissões definidas pelo grupo associado

Validação:
- Confirmar que o usuário consegue visualizar os itens do menu do módulo "Leite"

Resultado esperado:
- Usuário vê apenas os dados permitidos

---

# 3. Processo Principal

### 1. Início da Rota e Criação da Carga (Mobile)

- [ ] Motorista inicia a rota pelo app → carga é criada no sistema.  

**Validação:** 
- Iniciar rota no app; 
- Confirmar que existe uma nova carga vinculada à rota no sistema web.  

**Resultado esperado:** 
- Carga criada automaticamente ao iniciar rota. 

### 1.1 Início da Rota e Criação da Carga (Web)

- [ ] Possibilidade de cadastrar uma carga pelo web

Validação:
- Acessar **Leite > Coletas > Carga**.
- Clicar no botão da rotina de cadastrar, informar Motorista, Veículo e Rota.
  - Caso seja necessário criar uma carga sem coleta, basta excluir a linha da coleta e salvar.
  
### 2. Registro de Coletas  

- [ ] Cada coleta registra: volume (litros), temperatura e frasco em compartimento.
- [ ] Realizar não coleta obriga o usuário a informar o motivo

**Validação:** 
- Verificar registros de coletas na carga; 
- Comparar volumes com notas do motorista.
- Verificar se é possível realizar uma não coleta.
  - Ao realizar não coleta, verificar se o sistema obriga o usuário a informar o motivo.

**Resultado esperado:** 
- Todas as coletas aparecem com dados de volume, temperatura, compartimento e produtor associado.
  
### 3. Finalização da Rota (Apenas Mobile)

- [ ] Motorista finaliza a rota;   

**Validação:** 
- Finalizar rota no app; 

**Resultado esperado:** 
- Situação da carga muda para carga fechada. 

### 4. Enviar para Pesagem (Apenas Mobile)

- [ ] Solicitar Pesagem da carga. 

Validação: 
- Enviar para pesagem no app; 
- Verificar se no sistema web mudou a situação da carga.

**Resultado esperado:** 
- Situação da carga como Pesagem Inicial; 

###  5. Pesagem Inicial

- [ ] Possibilidade de acessar rotina de pesagem. 
- [ ] Informar peso bruto da carga no sistema.
- [ ] Apenas campo peso bruto liberado para preencher.

Validação:
- Acessar **Leite > Coletas > Pesagem**.
- Verificar se a carga com status "Pesagem Inicial" aparece disponível na tela.
- Verificar se o campo não aceita valor negativo.

Resulta esperado:
- Se informar campo com valor negativo, um erro acontece.
- Com o peso bruto registrado, a carga avança para triagem. 


### 6. Triagem da Carga (cestos / canecos)  

- [ ] Triagem registrada: número de cesto e números dos canecos por compartimento. 
- [ ] Botão de enviar para análise funcionando.

**Validação:** 
- Acessar **Leite > Coletas > Triagem**; 
- Verificar se a carga com status "Aguardando Triagem" aparece disponível na tela.
- Conferir que cada compartimento tem caneco associado.
- Verificar funcionalidade do botão enviar para análise.

**Resultado esperado:** 
- Números dos canecos/cesto registrados para rastreabilidade. 
- Ao salvar/enviar para análise status da carga muda para **Em Análise**.
  
### 7. Análise do Leite  

- [ ] Resultados da análise por compartimento (liberado/condenado) registrados.  
- [ ] Se condenado, responsável pela condenação informado (motorista ou produtor).
- [ ] Compartimento muda de cor quando liberado/condenado.
- [ ] Ao terminar todas as análises carga inteira saí da rotina de análise e status muda para **aguardando descarga**.

**Validação:** 
- Acessar **Leite > Coletas > Carga Análise**; 
- Confirmar se é possível realizar a análise por compartimento.
- Verificar se campos obrigatórios foram preenchidos.
- Verificar se motorista ou produtor responsável são daquela rota.
- Ao analisar um compartimento, verificar se a cor dele muda:
  - Verde para liberado.
  - Vermelho para condenado.
- Verificar se carga sai da rotina quando finalizar a análise de todos os compartimentos
  - Verificar se status muda para **aguardando descarga**.

**Resultado esperado:** 
- Status de análise salvo; 
- Condenações têm responsável definido. 
  
### 8. Descarga do Leite (por compartimento)  

- [ ] Descarga registrada por compartimento. 
- [ ] Ao terminar a descarga, status muda para pesagem final e carga sai da rotina.

**Validação:** 
- Acessar **Leite > Coletas > Carga Descarga**
- Conferir registro de descarga e vinculação aos canecos/compartimentos.  
- Verificar se status muda para pesagem final após finalizar a descarga de todos os compartimentos
- Verificar se a carga sai da rotina ao finalizar a descarga.

**Resultado esperado:** 
- Descarga concluída e registrada para cada compartimento. 

### 9. Pesagem Final (registro de tara) e Finalização da Carga  

- [ ] Peso tara informado; 
- [ ] Carga finalizada.  
- [ ] Não permite valores negativos.

**Validação:** 
- Acessar **Leite > Coletas > Pesagem**
- Verificar se a carga com status "Pesagem Final" aparece disponível na tela.
- Registrar tara no sistema; 
- Verificar se campo não permite valores negativos.
- Verificar que a carga passa para estado finalizado. 

**Resultado esperado:** 
- Peso tara salvo; 
- Carga marcada como finalizada. 
  
### 10. Fluxo de Dados entre etapas (integridade)  

- [ ] Iniciar carga → Inserir dados de coletas → Pesagem → triagem → análise → descarga → Pesagem Final → Finalização → mantêm rastreabilidade (produtor, compartimento, caneco).  

**Validação:** 
- Escolher uma carga e seguir o histórico/registro na tela de carga.
- Verificar mudança de status e informações.

**Resultado esperado:** 
- Nenhum dado perde o vínculo com sua origem (produtor/compartimento). 
  
# 4. Processamento das Folhas de Pagamento — pré-configuração assumida  

### Processar Fechamento das Folhas

- [ ] Tela de processamento disponível; tipo de fechamento, competência e produtores/motoristas selecionáveis. 
- [ ] Permitir realizar o fechamento **APENAS** uma vez por competência (efetivo).
- [ ] Permitir realizar vários fechamentos simulados.
- [ ] Permitir selecionar quantas pessoas quiser.

**Validação:** 
- Acessar **Leite > Fechamento > Folha > Processar Leite**; 
- Acessar **Leite > Fechamento > Folha > Processar Frete**; 
- Verificar se é possível processar o fechamento em ambas as rotinas.
- Verificar se da erro ao tentar processar fechamento efetivo na mesma competência.
- Verificar se é possível processar fechamentos simulados a vontade.
- Verificar se é possível selecionar qualquer produtor/motorista, ou se é possível selecionar todos/vários de uma vez.

**Resultado esperado:** 
- Processamento acessível e pronto para simulação/execução. 
  
### Geração e Visualização de Lançamentos  

- [ ] Lançamentos gerados por produtor com detalhes (competência, débitos/créditos, proventos). 
- [ ] Caso exista produtor rateado, analisar se o resultado está correto
- [ ] Lançamentos gerados por motorista ou transportadora.

**Validação:** 
- Acessar **Leite > Fechamento > Folha > Lançamentos**.
- Acessar **Leite > Fechamento > Folha > Frete Lançamentos**.
- Visualizar lançamentos para validar campos e valores. 
- Verificar se lançamentos condizem com rateio dos produtores.

### Execução de Regras de Negócio e Cálculo de Proventos  

- [ ] Regras de negócio executam corretamente e proventos aparecem nos lançamentos.  
- [ ] Ordem de execução dos proventos respeitada conforme tipo de fechamento.  

**Validação:** 
- Verificar proventos gerados; 
- Comparar com regras e ordem definida no tipo de fechamento.  

**Resultado esperado:** 
- Valores corretos por regra; 
- Proventos aplicados na ordem correta. 
  
### Tratamento de Erros e Logs  

- [ ] Sistema registra erros de execução (ex.: regra com sintaxe inválida, dados faltantes).  

**Validação:** 
- Forçar um erro em ambiente de teste e rodar fechamento; 
- Verificar logs/erros exibidos.  

**Resultado esperado:** 
- Erro identificado e log acessível para diagnóstico. 
  
### Recalcular Fechamento  

- [ ] É possível recalcular um fechamento previamente gerado (reprocessar).
- [ ] Ao recalcular lançamentos antigos são apagados do sistema e novos são adicionados.

**Validação:** 
- Selecionar fechamento anterior e executar “recalcular”; 
- Conferir atualização dos lançamentos.  

**Resultado esperado:** 
- Recalculo gera novos valores/ajustes; 
  
### Funcionamento com Múltiplos Produtores e Multi-proventos  

- [ ] Fechamento funciona corretamente quando múltiplos produtores/motoristas são selecionados.  
- [ ] Todos os proventos vinculados são calculados para cada produtor/motorista.  

**Validação:** 
- Executar fechamento com rota ou múltiplos produtores/motoristas; 
- Confirmar lançamentos e proventos para cada um.  

**Resultado esperado:** 
- Lançamentos criados por produtor/motorista; 
- Proventos calculados para cada.
  
### Validação Final / Critérios de Aceitação  

- [ ] Todos os itens acima validados com sucesso.  
- [ ] Amostras e condenações têm rastreabilidade até produtor/caneco.  
- [ ] Lançamentos validados com valores corretos (comparar amostras/volumes/pesagens e regras).  

**Validação final (checklist):** 
- Percorrer cada seção do checklist e assinalar OK; 
- Para itens com problema, registrar observações para desenvolvimento.  

**Resultado esperado:** 
- Módulo aprovado para uso operacional conforme critérios do cliente. 

# Checklist Concluída

Após validar todos os itens acima, o módulo de Gestão do Leite pode ser considerado aprovado para uso na operação.
