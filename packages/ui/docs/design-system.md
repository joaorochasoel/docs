# Design System - Nome do App (Web)

## Objetivo
Consolidar os padrões visuais, tokens e componentes do web para garantir consistência, manutenção simples e evolução segura. Este documento é **inferido do código atual** e dos **prints fornecidos**.

## Fundamentos
- Estilo minimalista e corporativo
- Superfícies claras e baixo ruído visual
- Tipografia neutra e foco em legibilidade
- Erros explícitos e ações primárias bem destacadas

## Tokens

### Cores
| Token | Valor | Uso |
| --- | --- | --- |
| `--color-background` | `#ffffff` | Fundo global |
| `--color-surface` | `#ffffff` | Cards e painéis |
| `--color-surface-muted` | `#fafafa` | Fundo suave |
| `--color-border` | `#e4e4e7` | Bordas |
| `--color-text-primary` | `#18181b` | Texto principal |
| `--color-text-secondary` | `#71717a` | Texto secundário |
| `--color-text-tertiary` | `#a1a1aa` | Texto auxiliar |
| `--color-danger` | `#ef4444` | Erros |
| `--color-primary` | `#18181b` | Ação principal |
| `--color-primary-hover` | `#27272a` | Hover ação |

### Tipografia
| Token | Valor | Uso |
| --- | --- | --- |
| `--font-sans` | `"Inter", system-ui, -apple-system, "Segoe UI", sans-serif` | Fonte base |
| `--text-xs` | `11px` | Micro texto |
| `--text-sm` | `12px` | Labels |
| `--text-md` | `14px` | Body |
| `--text-lg` | `16px` | Body |
| `--text-xl` | `20px` | Titulo |
| `--text-2xl` | `24px` | Titulo principal |

### Espaçamento
| Token | Valor |
| --- | --- |
| `--space-xs` | `4px` |
| `--space-sm` | `8px` |
| `--space-md` | `16px` |
| `--space-lg` | `24px` |
| `--space-xl` | `32px` |

### Raio
| Token | Valor | Uso |
| --- | --- | --- |
| `--radius-sm` | `8px` | Inputs e botões |
| `--radius-md` | `12px` | Inputs e botões |
| `--radius-lg` | `16px` | Cards |
| `--radius-xl` | `24px` | Cards principais |

### Sombra
| Token | Valor | Uso |
| --- | --- | --- |
| `--shadow-soft` | `0 10px 30px rgba(24,24,27,0.10)` | Card |
| `--shadow-button` | `0 10px 20px rgba(24,24,27,0.20)` | Botao |

## Componentes Base

### Button
- Variante principal preenchida escura com texto branco
- Hover com leve clareamento
- Estado `disabled` com opacidade reduzida
- Sombra suave e raio medio

### Input / TextField
- Fundo branco, borda clara, raio medio
- Placeholder neutro, label pequena acima
- Estado `focus` com anel 2px do primario em 80% de opacidade

### Label
- `12px`, peso medio, cor secundario

### Card / Panel
- Superficie branca com borda clara
- Raio grande e sombra difusa
- Padding interno padrao de 32px

### Text
- Heading `20-24px` semibold
- Body `14-16px` regular
- Micro `11-12px` para notas

### Modal / Alert (erro)
- Cabeçalho com destaque vermelho
- Mensagem tecnica clara
- Botao primario escuro "Entendi"
- Fechamento por `X`

## Componentes Compostos

### Formulario de Autenticacao
- Titulo + descricao curta
- Campos de ID e senha
- Mensagem de erro inline
- Botao primario
- Nota de rodape explicativa

### Error Modal
- Estrutura: icone/estado, titulo, mensagem, botao
- Uso para falhas de rede e erros de backend

## Padrao de Layout
- Tela centrada com fundo claro
- Container maximo ~420-460px
- Padding lateral em telas pequenas
- Foco total no card principal

## Diretrizes de Uso
- Evitar cores decorativas
- Vermelho apenas para erro
- Hierarquia curta de texto por tela
- Bordas e raios consistentes
- Ordem de formulario: label -> input -> ajuda/erro
- Modais devem ser diretos e com acao principal clara
