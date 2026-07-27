# React Template

Шаблон для быстрого старта SPA на React.

## Стек

- React 19 + TypeScript + Vite + Bun
- TanStack Router (file-based) + TanStack Query + Axios
- shadcn/ui + Tailwind CSS (только для shadcn)
- SCSS modules + CSS variables (глобальные стили)
- Vitest + Testing Library
- oxlint + Prettier + Stylelint

## Алиас

`|` → `src/`

```ts
import { publicAPI } from '|api';
import { Button } from '|shadcnui/components/ui/button';
```

## Скрипты

```bash
bun install
bun dev
bun run build
bun test
bun run lint
bun run stylelint
bun run format
```

## Структура

```
src/
  api/              # Axios инстансы и контроллеры
  components/
    layouts/
    pages/
    wrappers/
  globals/
    css/            # CSS-переменные и Tailwind
    scss/           # Глобальный SCSS + миксины
  helpers/
  hooks/
  routes/           # TanStack Router (file-based)
  shadcnui/         # Компоненты shadcn
  store/
  translations/
  types/
```

## shadcn

```bash
bunx shadcn@latest add <component>
```
