
# Checklist de Implantação — Aplicativo de Coleta de Leite

Este documento tem como objetivo validar o funcionamento completo do aplicativo durante o processo de implantação junto ao cliente.

Cada item deve ser validado pelo consultor junto ao cliente no momento da implantação.

---

# 1. Pré-requisitos do Sistema

Antes de iniciar os testes no aplicativo, verificar se todas as configurações necessárias foram realizadas no sistema web.

## Usuários

- [ ] Motorista cadastrado no sistema web
- [ ] Usuário possui login e senha para acesso ao aplicativo

Validação:
- Confirmar no sistema web que o motorista possui um usuário cadastrado.

---

##  Veículo

- [ ] Veículo cadastrado no sistema web

Validação:
- Acessar a aba **Veículos** no sistema web
- Confirmar que o veículo utilizado está cadastrado
   - O veículo deve ter uma transportadora vinculada

Possíveis problemas:
- Se nenhum veículo aparecer no aplicativo, pode significar:
  - Não existem veículos cadastrados para a transportadora
  - Todos os veículos disponíveis já estão sendo utilizados

---

## Rotas

- [ ] Rota cadastrada no sistema web

Validação:
- Acessar a aba **Rotas**
- Confirmar que a rota existe e está vinculada à transportadora

Comportamento esperado:
- Rotas já iniciadas por outro motorista **não aparecem no aplicativo**

---

## Produtores

- [ ] Produtores cadastrados no sistema web
- [ ] QR Code do produtor gerado ao clicar no botão **Gerar QrCode**

Validação:
- Ao cadastrar um produtor, e clicar em **Gerar QrCode** o sistema gera um QR Code

---

## Frascos

- [ ] Frascos cadastrados no sistema web

Validação:
- Acessar a aba **Frascos**
- Informar a quantidade de frascos a serem gerados
- Confirmar geração de:
  - Numeração do frasco
  - QR Code correspondente

---

# 2. Login no Aplicativo

## Login

- [ ] Usuário consegue realizar login no aplicativo online
- [ ] Usuário consegue realizar login no aplicativo sem internet

Validação:
- Inserir usuário e senha cadastrados
- Confirmar acesso ao aplicativo

Comportamento esperado:
- Caso esteja sem internet, **não será possível realizar o PRIMEIRO login**
- Caso o usuário já tenha logado uma vez no app e esteja em coleta é possível logar sem internet

---

## Opção "Lembrar de mim"

- [ ] Opção lembrar de mim funcionando

Validação:
1. Marcar opção **Lembrar de mim**
2. Fazer login
3. Fechar o aplicativo
4. Abrir novamente

Resultado esperado:
- Usuário e senha permanecem preenchidos

---
## Tema claro/escuro

- [ ] Botão de alternar tema funcionando

Validação:
- Clicar no botão de troca de tema
- Confirmar mudança de cores da interface

---

# 3. Seleção de Veículo

- [ ] Veículo aparece na lista para seleção
- [ ] Possibilidade de trocar de veículo depois de escolher
- [ ] Veículos não aparecem caso estejam sendo utilizados
- [ ] Se o motorista tem veículos vinculados aparecem somente esses

Validação:
- Verificar se os caminhões da transportadora aparecem na lista
- Verificar veículo vinculado ao motorista:
  - Caso tenha pelo menos um veículo vinculado, apenas esse ficará disponível
  - Caso não tenha nenhum, todos da transportadora ficaram disponíveis
- Verificar botão de troca de veículo

Comportamento esperado:
- Veículos aparecem corretamente em tela
- Botão de troca de veículo permite alteração do mesmo

Possíveis problemas:
- Transportadora não possui veículos cadastrados
- Veículos disponíveis já estão sendo utilizados

---

# 4. Seleção de Rota

- [ ] Rota aparece na lista para seleção
- [ ] Rota não aparece para outros motoristas caso esteja em coleta

Validação:
- Verificar se as rotas disponíveis da transportadora aparecem


Comportamento esperado:
- Rotas em uso **não aparecem**
- Apenas rotas livres são exibidas

---

# 5. Iniciar Rota

- [ ] Botão **Iniciar Rota** funcionando
- [ ] Não é possível iniciar rota sem internet

Validação:
- Verificar se é possível iniciar a rota
- Verificar se não é possível iniciar rota sem internet

Resultado esperado:
- Aparece mensagem de sucesso informando que a rota foi iniciada
- Erro ao tentar iniciar rota sem internet

---

## Permissão de localização

- [ ] Aplicativo solicita permissão de localização

Validação:
- Ao iniciar a rota, o sistema solicita ativação da localização

Comportamento esperado:
- Permissão solicitada pelo sistema operacional do dispositivo

---

# 6. Tela da Rota

Após iniciar a rota, deve aparecer a lista de produtores.

- [ ] Lista de produtores carregada corretamente
- [ ] Possibilidade de visualizar as rotas pelo Google Maps clicando em cima do endereço

---

## Status do produtor

Cada produtor possui um status exibido ao lado do nome.

- [ ] Status inicial: **Pendente**

Validação:
- Ao iniciar a rota, todos os produtores devem aparecer como **pendentes**

---

### Mudança de status

- [ ] Status muda para **Coleta em andamento**
- [ ] Status muda para **Coletado**
- [ ] Status muda para **Não coletado**
- [ ] Status **Envio Pend.** caso não tenha internet

Validação:

- Ao iniciar coleta → status muda para **coleta em andamento**
- Ao finalizar coleta → status muda para **coletado**
- Ao registrar não coleta → status muda para **não coletado**
- Ao realizar qualquer ação que mude o status enquanto estiver offline aparece o status **Envio Pend.**

---

# 7. Registrar Não Coleta

- [ ] Botão **X** do produtor funcionando

Validação:
- Clicar no botão **X** presente em cada produtor na lista de produtores

Resultado esperado:
- Sistema abre modal solicitando:
  - Motivo da não coleta
  - Envio de imagem

---

## Confirmação da não coleta

- [ ] Status do produtor muda para **Não coletado**

Erro esperado caso falhe:
- Status não muda
- Ainda permite registrar coleta

---

# 8. Registro de Coleta

## Leitura do QR Code do produtor

- [ ] Leitor de QR Code abre corretamente

Validação:
- Clicar em **Registrar Coleta**

Resultado esperado:
- Leitor de QR Code é aberto

---

## Validação de QR Code

- [ ] Sistema valida QR Code correto do produtor

Teste:

- Bipar QR Code correto
- Bipar qualquer QR Code errado

Resultado esperado:

- QR Code correto → coleta continua
- QR Code incorreto → erro exibido

---

# 9. Leitura de Frasco

- [ ] Sistema lê QR Code do frasco

Validação:
- Bipar QR Code do frasco

---

## Frasco reutilizado

- [ ] Sistema bloqueia frasco já utilizado

Validação:
- Tentar bipar frasco já usado

Resultado esperado:
- Sistema exibe erro
- Não permite continuar

---

# 10. Registro de Litros

- [ ] Campos de litros aparecem conforme compartimentos do caminhão

Validação:
- Verificar se os campos aparecem de acordo com os compartimentos cadastrados no sistema web

---

## Validação de valores

- [ ] Não permite valores negativos
- [ ] Não permite valores acima do limite configurado

---

# 11. Captura de Localização

- [ ] Sistema captura latitude e longitude

Validação:

1. Clicar em **Capturar coleta**
2. Confirmar captura da localização no momento do clique

Resultado esperado:
- Sistema exibe:
  - Latitude
  - Longitude

---

# 12. Salvar Coleta

- [ ] Botão **Salvar** funciona corretamente
- [ ] Erro caso falte alguma informação na coleta
- [ ] Permite salvar coleta **offline**
- [ ] Barra amarela aparece caso envio seja **offline**
- [ ] Possiblidade de visualizar detalhes dos envios **offline**
- [ ] Possibilidade de cancelar envio **offline**
- [ ] Possibilidade de tentar reenviar item **offline**

Validação:
- Clicar em salvar coleta
- Erro ao tentar salvar sem frasco ou informação obrigatória
- Coleta pendente ao salvar offline
  - Uma barra amarela aparece no topo do aplicativo informando que está sem conexão e que tem x itens pendentes para envio
  - Possibilidade de ver detalhes referentes a coleta offline
    - Dentro dos detalhes poder cancelar ou reenviar itens.

---

## Verificação no sistema web

Após salvar a coleta:

- [ ] Coleta aparece no sistema web
- [ ] Se teve coleta offline, verificar se aparece normalmente no sistema após reconexão

Validação:

Acessar:

Sistema Web → **Coletas**

Verificar:

- Coleta registrada
- Produtor
- Compartimento
- Quantidade de litros
- Frasco utilizado
- Localização registrada

Observação:

- Existe **uma coleta para cada compartimento**

---

# 13. Finalizar Rota

- [ ] Botão **Finalizar rota** funciona
- [ ] Possiblidade de finalizar sem internet
- [ ] Envio dos dados é feito em ordem

Validação:
- Finalizar rota após registrar coletas
- Sistema permite finalizar sem internet
- Envio de todos os dados é feito em ordem (caso tenha sido feito offline)
	- Verificar se aconteceu erro na hora de enviar

---

## Validação no sistema web

Após finalizar rota:

- [ ] Coletas aparecem corretamente
- [ ] Coletas aparecem corretamente (caso tenham sido feitas offline)
- [ ] Status da carga muda no sistema

---

# 14. Funcionamento Offline

## Login sem internet

- [ ] Sistema bloqueia login sem internet 

Resultado esperado:
- Login não permitido
- Login sem internet é permitido APENAS após o primeiro login e com uma rota em andamento.

---

## Operação offline após iniciar rota

- [ ] Sistema permite coleta offline
- [ ] Coleta do produtor fica com status **Envio Pendente**

Validação:
- Iniciar rota com internet
- Desligar internet
- Realizar coleta

Resultado esperado:
- Sistema exibir a mensagem:
	- "Coleta salva offline. Os dados serão enviados quando a conexão for restabelecida."

---

## Identificação de modo offline

- [ ] Sistema indica modo offline

Indicadores:

- Mensagem **Sem conexão**
- Contador de itens pendentes
- Label **Envio pendente** nos produtores

---

## Visualização de itens pendentes

- [ ] Botão **Ver detalhes** funciona

Validação:
- Clicar em **Ver detalhes**

Resultado esperado:
- Lista com itens pendentes para envio é exibida

---

## Cancelamento de ação pendente

- [ ] Sistema permite cancelar envio pendente

Validação:
- Clicar em **Cancelar Envio** em um item da lista de itens pendentes de sincronização

Resultado Esperado:
- Item some da lista de itens pendentes
- É possível realizar novamente a coleta

---

# 15. Retorno da Conexão

- [ ] Sistema envia automaticamente os dados pendentes

Validação:
- Reconectar internet

Resultado esperado:
- Dados enviados ao sistema web

---

# 16. Fechamento do Aplicativo

- [ ] Aplicativo mantém rota ativa após reabrir

Validação:

1. Iniciar rota
2. Fechar aplicativo
3. Abrir novamente

Resultado esperado:

- Rota continua ativa
- Dados mantidos

---

# 17. Finalização Offline

- [ ] Sistema permite finalizar rota offline

Resultado esperado:

- Finalização salva localmente

---

## Solicitação de pesagem

- [ ] Solicitação de pesagem só funciona com internet

Validação:

- Tentar solicitar pesagem offline

Resultado esperado:

- Sistema não permite

---

# 19. Sincronização Final

- [ ] Todos os dados enviados ao sistema web

Validação final:

No sistema web verificar:

- Coletas
- Não coletas
- Quilometragem
- Status da carga
- Produtores coletados
- Produtores não coletados

---

# Checklist Concluída

Após validar todos os itens acima, o aplicativo pode ser considerado aprovado para uso na operação.