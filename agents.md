# Diretrizes para agentes (Soeltech Docs / Web)

Documento enxuto para orientar IA e pessoas no **app web** e no pacote `ui`. Complementar a `packages/ui/docs/design-system.md` e `packages/ui/docs/components-usage.md`.

## Princípios de trabalho

- **Escopo**: entregar só o pedido; sem refatorar por gosto, sem features não solicitadas.
- **Pair programming**: humano define *o quê* e *por quê*; o agente executa *o como* e aceita correção de rota quando algo fica grande demais ou frágil.
- **Qualidade**: mudanças pequenas e revisáveis; alinhar com padrões existentes do repositório (nomes, imports, organização).
- **Documentação viva**: quando uma decisão ou estrutura nova for relevante para o próximo passo, registre no lugar certo (este arquivo, docs do `ui`, ou comentário mínimo no código só se evitar erro).

## Design e UI (`packages/ui` + app web)

- **Não** inventar nova identidade visual. Respeitar tokens e hierarquia descritos no design system (cores, tipografia, espaçamento, raios, sombras).
- **Não** hardcodar cores ou espaçamentos soltos quando existir token; preferir classes utilitárias coerentes com o tema já usado ou componentes `ui`.
- **Atomic Design**: novos blocos no nível correto (quarks → atoms → molecules → organisms → templates). Preferir composição ao criar abstrações.
- **Imports**: `import { … } from 'ui'` nas telas; manter contratos dos componentes (props, variantes) como documentado em `components-usage.md`.
- **Cross-platform**: o pacote `ui` atende web e mobile; ao mexer em componentes compartilhados, **não** quebrar o uso em React Native sem necessidade. Para trabalho **só web** neste repositório, pode-se usar layout/HTML/Tailwind no app web sem forçar preview mobile.

## Stack e monorepo

- **Fonte de verdade do conteúdo de documentação**: arquivos Markdown em `/modulos` (raiz do repo), um nível de profundidade; cada `.md` mapeia para uma rota web (`/slug`).
- **Markdown**: compatível com hábitos Obsidian (frontmatter YAML, wikilinks `[[nota]]`, GFM onde aplicável). Não substituir por CMS/API no MVP.
- **Next.js (app web)**: preferir Server Components para leitura de arquivos e parse; client só onde há estado (ex.: scroll spy, âncoras).

## O que evitar

- Overengineering, camadas “para o futuro” sem pedido explícito.
- Páginas ou textos de produto hardcoded que deveriam vir dos `.md` em `/modulos`.
- Dependências pesadas quando o mesmo dá para resolver com pipeline `unified`/`remark` enxuto.

## Referências rápidas

| O quê | Onde |
| --- | --- |
| Tokens e componentes base | `packages/ui/docs/design-system.md` |
| Imports e níveis Atomic | `packages/ui/docs/components-usage.md` |
| Conteúdo dos módulos | `/modulos/*.md` |

---

*Este arquivo substitui conteúdo genérico não relacionado ao projeto; mantenha-o curto e acionável.*
