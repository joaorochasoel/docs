
# Visão Geral

Esse manual tem como objetivo instruir o usuário sobre como funciona o processo completo dentro do sistema que se reflete na vida real — desde o cadastro inicial dos registros necessários até a descarga de uma carga de leite e o processamento dos pagamentos.

Para facilitar o entendimento, o manual está dividido em três partes:

- **Etapa 1 — Cadastros necessários**
    
- **Etapa 2 — Execução do processo**
    
- **Etapa 3 — Processamento das Folhas de Pagamento**

![[Diagrama-Processo.png]]

---

# Etapa 1 — Cadastros Necessários

Antes de iniciar o processo de coleta de leite, é necessário realizar alguns cadastros no sistema.

![[cadastrosFluxo.png]]

## 1. Cadastro de Pessoa

Primeiro precisamos cadastrar uma _**Pessoa**_ no sistema. Ela pode ser tanto **Pessoa Física** quanto **Pessoa Jurídica**. Além disso, terão que ser preenchidas várias informações para finalizar o cadastro.

O cadastro de pessoa serve como base para diversos outros registros dentro do sistema.

![[menuUnicoPessoasPessoa.png]]

![[telaPessoa.png]]

---

## 2. Cadastro de Usuário

Agora um passo importante é cadastrar os usuários que irão acessar o sistema. Esse cadastro é necessário para associar uma pessoa a um e-mail de login e uma senha.

Ele será utilizado tanto para administradores acessarem o sistema quanto para motoristas utilizarem o aplicativo.

Para cada usuário, é possível configurar o acesso às demais rotinas do sistema, fazendo com que alguns tenham mais permissões do que outros.

Caso o usuário esteja inativo, ele não conseguirá acessar o sistema.

![[menuEstruturaUsuario 1.png]]

---

## 3. Cadastro de Transportadora

Depois disso, deve ser cadastrada uma _**Transportadora**_, que utilizará uma **Pessoa previamente cadastrada** como base.

A transportadora é responsável pelo **transporte da carga coletada** e possui um papel fundamental no sistema.  
Posteriormente, **veículos serão vinculados a ela**.

Além disso, ao final do processo será possível **calcular os proventos com base na transportadora** ou no **motorista**.

![[menuUnicoTransporteTransportadora.png]]

![[telaTransportadora.png]]

---

## 4. Cadastro de Veículo

O _**Veículo**_ será o meio de locomoção do motorista.

Todas as cargas coletadas serão associadas a um veículo cadastrado no sistema.

Cada veículo pode possuir **compartimentos**, que também podem ser cadastrados. Esses compartimentos serão utilizados posteriormente para armazenar o leite coletado.

O veículo também será **vinculado a uma transportadora**.

Existem algumas outras funções que podem ser cadastradas nessa tela, porém elas **não impactam diretamente no fluxo principal do processo**.

![[menuUnicoTransporteVeiculo.png]]

![[telaVeiculo.png]]

---

## 5. Cadastro de Motorista

Após cadastrar **Pessoa, Transportadora e Veículo**, é possível realizar o cadastro do _**Motorista**_.

O motorista será responsável por:

- Percorrer a rota
    
- Passar pelos produtores
    
- Realizar a coleta do leite
    

Para isso, ele utilizará **um aplicativo**, que servirá como guia durante o processo. Pelo aplicativo ele poderá:

- visualizar as rotas
    
- verificar os produtores
    
- informar a quantidade de leite coletada
    
- indicar em qual compartimento o leite será armazenado
    

O motorista também será responsável por **finalizar a rota e entregar a carga para dar continuidade ao processo**.

Durante o cadastro do motorista é obrigatório informar:

- uma **Pessoa**
    
- uma **Transportadora**
    

O **Veículo é opcional** nesse momento. Caso nenhum **veículo** seja vinculado, todos que estiverem disponíveis da **transportadora** serão liberados para ele escolher, caso contrário, apenas os vinculados que aparecerão no aplicativo.

![[menuUnicoTransporteMotorista.png]]

![[telaMotorista.png]]

---

## 6. Cadastro de Rota

A _**Rota**_ representa o caminho que o motorista irá percorrer para realizar as coletas.

Durante o cadastro da rota é necessário informar alguns dados importantes, como:

- **Preço cobrado por KM**
    
- **Quantidade total de KM da rota**
    

Cada rota também possuirá **uma transportadora responsável**.

![[menuLeiteProdutoresRotas.png]]

![[telaRota.png]]

---

## 7. Cadastro de Propriedade

A _**Propriedade**_ representa um dos pontos pelos quais o motorista irá passar durante a rota.

Cada rota pode conter **diversas propriedades**, que serão visitadas para realizar a coleta do leite.

![[menuLeiteProdutoresPropriedade.png]]

![[telaPropriedade.png]]

---

## 8. Cadastro de Produtor

Por fim, deve ser cadastrado o _**Produtor**_.

O produtor é uma **peça chave no processo**, pois é ele quem produz o leite.

Cada produtor estará associado a:

- uma **Propriedade**
    
- um **ponto dentro de uma rota**
    

Durante a rota, o motorista passará pelo produtor para realizar a coleta do leite produzido.

Caso o leite seja **condenado durante a análise**, o produtor poderá receber **prejuízo no processamento final da folha**.

![[menuLeiteProdutoresProdutor.png]]

![[telaProdutor.png]]

---

# Etapa 2 — Execução do Processo

Após todos os cadastros realizados, o processo completo pode ser iniciado.

![[execucaoDoProcessoFluxo.png]]

De forma resumida, o fluxo do processo é:

1. Motorista inicia a rota
    
2. Coleta o leite dos produtores
    
3. Finaliza a rota / Fecha a carga
    
4. Realiza a pesagem inicial
    
5. Faz a triagem da carga
    
6. Realiza a análise do leite
    
7. Descarrega a carga
    
8. Realiza a pesagem final
    
9. Finaliza a carga
    

A seguir está a explicação detalhada de cada etapa.

---

## 1. Início da Rota e Coleta

O processo começa quando o **motorista inicia uma rota**.

![[inicioRotaEColetaFluxo.png]]

Ao iniciar a rota pelo aplicativo, o sistema **cria automaticamente uma carga**. A carga criada pode ser visualizada no sistema web.

Em seguida, o motorista começa a percorrer a rota e visitar os produtores.

Para iniciar uma coleta, será necessário bipar o QrCode do produtor, e apenas produtores daquela rota serão aceitos ao serem bipados.

Durante cada coleta ele poderá informar:

- quantidade de leite coletada
    
- temperatura do leite
    
- compartimento onde o leite será armazenado
    

Também será coletada **uma amostra do leite**, que será armazenada em um frasco. Esse frasco também será identificado por um QrCode 
Essa amostra serve para **identificar a origem do leite caso ele seja condenado na análise**.

Caso seja necessário, é possível informar uma ***Não Coleta***, que nesse caso, o motorista irá descrever o motivo de não ter realizado a coleta naquele produtor e poderá enviar uma imagem/foto caso necessário.

---

## 2. Finalização da Rota e Pesagem Inicial

Após concluir todas as coletas, o motorista **finaliza a rota**, e envia a carga para o processo de pesagem inicial da carga.

![[finalizacaoRotaEPesagemInicialFluxo.png]]

A pesagem ocorre **fora do sistema**, utilizando uma balança.

O usuário deverá informar no sistema:

- **Peso bruto da carga**
    

O sistema apenas **registra o valor informado**.  
Após salvar, a carga avança para a próxima etapa.

![[menuLeiteColetasPesagem.png]]

---

## 3. Triagem da Carga

Na etapa de triagem serão registrados os recipientes utilizados para armazenar amostras do leite.

![[triagemFluxo.png]]

Para cada carga será informado:

- **um cesto**
    
- **um caneco para cada compartimento**
    

O leite presente em cada compartimento será armazenado em seu respectivo caneco.

O sistema apenas **registra os números dos canecos**, permitindo validação futura e armazenamento das informações.

![[menuLeiteColetasTriagem.png]]

---

## 4. Análise do Leite

Após a triagem, é realizada a **análise do leite**.

![[analiseFluxo.png]]

Essa análise ocorre **fora do sistema**, sendo feita por profissionais responsáveis.

O sistema apenas disponibiliza os **campos para registrar os resultados da análise**.

Durante a análise o leite pode ser:

- **Liberado**
    
- **Condenado**
    

Caso o leite seja condenado, é obrigatório informar o **responsável pela condenação**, que pode ser:

- o **motorista**
    
- o **produtor**
    

Esse valor será posteriormente **descontado no cálculo final da folha**.

Quando a análise de um compartimento é finalizada:

- **verde** → leite liberado
    
- **vermelho** → leite condenado
    

![[menuLeiteColetasCargaAnalise.png]]

---

## 5. Descarga do Leite

Após a conclusão da análise, é realizada a **descarga do leite**.

![[descargaFluxo.png]]

Assim como na análise, a descarga também é feita **por compartimento**.

![[menuLeiteColetasCargaDescarga.png]]

---

## 6. Pesagem Final

Depois da descarga será realizada uma **nova pesagem da carga**.

![[pesagemFinalFluxo.png]]

Nesta etapa o usuário deve informar no sistema:

- **Peso tara**
    

Após registrar o valor, o processo da carga **é finalizado**.

![[menuLeiteColetasPesagem.png]]

---

# Etapa 3 — Processamento das Folhas de Pagamento

Após a finalização das cargas, ainda é necessário realizar o processamento das folhas para efetuar os pagamentos.

![[fechamentoFluxo.png]]

---

## Cadastro de Proventos

Primeiramente devem ser cadastrados os **tipos de proventos**, que serão utilizados no cálculo das folhas.

Os proventos podem ser:

- **Débito**
    
- **Crédito**
    

![[menuLeiteFechamentoParametrosProventos.png]]

---

## Cadastro de Tipos de Fechamento

Também é necessário cadastrar os **tipos de fechamento**.

No mínimo devem existir dois tipos:

- **Fechamento da folha do leite**
    
- **Fechamento da folha do frete**
    

Durante o cadastro do tipo de fechamento será necessário informar:

- os **proventos utilizados**
    
- o **tipo da folha** (leite ou frete)
    
- a **regra de negócio utilizada para cálculo**
    
- outras informações complementares
    

![[menuLeiteFechamentoParametrosTiposDeFechamento.png]]

---

## Processamento da Folha do Leite

![[folhaLeitoFluxo.png]]

Para calcular o fechamento da folha do leite será necessário informar:

- **Tipo de fechamento**
    
- **Competência**
    
- **Se o cálculo é efetivo ou simulado**
    
- **Quais produtores irão receber**
    

Os produtores podem ser selecionados:

- por **rota**
    
- **individualmente**
    

Importante:  

- Só é possível existir **um processo efetivo por competência**.
	
- É possível **recalcular** o processo, caso algum erro tenha ocorrido.

![[menuLeiteFechamentoFolhaProcessarLeite.png]]

---

## Processamento da Folha de Frete

O cálculo da folha de frete segue o mesmo princípio da folha de leite.

![[folhaFreteFluxo.png]]

A diferença é que, nesse caso, devem ser selecionados:

- **Motoristas**
    
- **Transportadoras**
    

![[menuLeiteFechamentoFolhaProcessarFrete.png]]

---
## Lançamentos

![[lancamentoRecalcularFluxo.png]]

Para validar o resultado do fechamento, é necessário acessar as rotinas de:

- **Lançamentos** para a folha do leite
    
- **Frete Lançamentos** para a folha do frete
    

![[menuLeiteFechamentoFolhaLançamentosLeiteeFrete.png]]

Nessas rotinas serão exibidos **todos os processos realizados**, incluindo:

- processos **simulados**
    
- processos **efetivos**
    

Através dessas telas, é possível **analisar detalhadamente as informações geradas em cada processamento**, garantindo que os valores calculados estejam corretos antes da finalização.

Caso seja realizado um **recalculo** de uma competência:

- os **lançamentos anteriores serão excluídos**
    
- novos lançamentos serão **gerados automaticamente**
    

Esses novos lançamentos passarão a representar o **resultado atualizado do processo**, substituindo completamente os anteriores.

---

## Informações Importantes

Existem algumas configurações adicionais relevantes para o cálculo.

### Rateio entre produtores

Na tela de produtores é possível configurar **rateio**.

Nesse modelo existe:

- um **produtor principal**
    
- **produtores dependentes**
    

Os produtores dependentes recebem **uma porcentagem do lucro do produtor principal**.

---

### Cálculo de proventos da transportadora

Nas transportadoras existe um campo que define se os proventos serão calculados com base em:

- **Transportadora**
    
- **Motoristas**
    

---

## Finalização do Processo

![[fecharProcessoEfetivoFluxo.png]]

![[enviarDadosERPFluxo.png]]

Após realizar os cálculos:

- se tudo estiver correto, basta **fechar o processo**
    

Isso concluirá o processamento das folhas e permitirá **realizar os pagamentos**.


