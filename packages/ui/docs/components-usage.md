# UI Components Usage Guide

This package is the shared design system for web and mobile.

## Atomic Design Structure

- `quarks`: design tokens and scales
- `atoms`: basic visual building blocks
- `molecules`: atom compositions with one clear responsibility
- `organisms`: larger composed UI blocks
- `templates`: layout shells with no product-specific content

## Importing Components

```ts
import { Button, FormField, AuthPanel } from 'ui';
```

## Level-based Imports (optional)

```ts
import { designTokens } from 'ui';
import { Button, Input, Label, Text, Badge, Icon, IconButton, Checkbox } from 'ui';
import { Card, FormField, SegmentedControl, ListItem, QuantityStepper, SearchField, SelectionCard } from 'ui';
import { AuthPanel, ErrorModal, TopAppBar, BottomActionBar } from 'ui';
```

## New Generic Components

### Atoms

- `Icon`: Wrapper generico para qualquer provider de icones via prop `icon` ou `children`.
- `IconButton`: Acao icon-only com variantes `ghost`, `outline`, `solid`.
- `Checkbox`: Suporte controlado e nao-controlado com `checked`, `defaultChecked` e `indeterminate`.

### Molecules

- `SegmentedControl`: Alternancia entre opcoes com estado selecionado.
- `ListItem`: Linha reutilizavel com `leading`, `title/subtitle/meta` e `trailing`.
- `QuantityStepper`: Controle numerico com botoes de incrementar/decrementar.
- `SearchField`: Campo de busca com slots `leading` e `trailing`.
- `SelectionCard`: Card selecionavel com `Checkbox` e `Badge` opcional.

### Organisms

- `TopAppBar`: Cabecalho mobile generico com `leading`, `title/subtitle`, `trailing`.
- `BottomActionBar`: Container de acoes para rodape com borda superior e elevacao opcional.

## Drawer (Organism)

`Drawer` foi classificado em `organisms` por orquestrar composicao de varias partes (gatilho, overlay, painel, fechamento, foco e eventos de acessibilidade) com estado compartilhado entre primitives.

```ts
import { Drawer, Button, FormField, Text } from 'ui';
```

### API publica

- `Drawer.Root`: estado controlado e nao-controlado (`open`, `defaultOpen`, `onOpenChange`)
- `Drawer.Trigger`
- `Drawer.Portal`
- `Drawer.Overlay`
- `Drawer.Content`
- `Drawer.Header`
- `Drawer.Title`
- `Drawer.Description`
- `Drawer.Body`
- `Drawer.Footer`
- `Drawer.Close`

### Exemplo controlado

```tsx
const [open, setOpen] = useState(false);

<Drawer.Root open={open} onOpenChange={setOpen}>
  <Button label="Abrir Drawer" onPress={() => setOpen(true)} />
  <Drawer.Portal>
    <Drawer.Overlay />
    <Drawer.Content>
      <Drawer.Header>
        <Drawer.Title>Acoes da conta</Drawer.Title>
        <Drawer.Description>Mesmo contrato para web e mobile.</Drawer.Description>
      </Drawer.Header>
      <Drawer.Body>
        <FormField label="ID" placeholder="Digite seu ID" />
      </Drawer.Body>
      <Drawer.Footer>
        <Drawer.Close>
          <Text variant="caption">Fechar</Text>
        </Drawer.Close>
      </Drawer.Footer>
    </Drawer.Content>
  </Drawer.Portal>
</Drawer.Root>
```

### Exemplo nao-controlado

```tsx
<Drawer.Root defaultOpen={false}>
  <Drawer.Trigger>
    <Text variant="caption">Abrir Drawer</Text>
  </Drawer.Trigger>
  <Drawer.Portal>
    <Drawer.Overlay />
    <Drawer.Content>
      <Drawer.Header>
        <Drawer.Title>Modo nao controlado</Drawer.Title>
      </Drawer.Header>
      <Drawer.Footer>
        <Drawer.Close>
          <Text variant="caption">Fechar</Text>
        </Drawer.Close>
      </Drawer.Footer>
    </Drawer.Content>
  </Drawer.Portal>
</Drawer.Root>
```

### Comportamento cross-platform

- Web: portal em `document.body`, foco no conteudo, fechamento por `Escape`, `role=\"dialog\"` + `aria-modal`.
- Mobile: `Modal` nativo com fechamento por overlay, `onRequestClose` e gesto de swipe-down (quando `placement` resolve para bottom).
- Responsividade: `placement=\"auto\"` abre em bottom sheet em telas pequenas e painel lateral em telas largas no web.

## Cross-platform Rules

- Use only components from `ui` in screens when possible.
- Avoid hardcoding color/spacing values in apps.
- Create new components in the correct atomic level.
- Prefer composing existing atoms/molecules before adding new abstractions.

## New Component Checklist

- Define/confirm token needs first in `quarks`.
- Add typed props with clear variant names.
- Keep visual behavior consistent on web and mobile.
- Add component preview to web and mobile component screens.
- Document usage and edge cases.
