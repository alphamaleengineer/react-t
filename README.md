# React Template

Шаблон для быстрого старта SPA на React.

## Стек

- React 19 + TypeScript + Vite + Bun
- TanStack Router (file-based) + TanStack Query + Axios
- Zustand
- shadcn/ui + Tailwind CSS (только для shadcn)
- SCSS modules + CSS variables (глобальные стили)
- Bun test + RTL + Playwright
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
bun run test:e2e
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
  store/            # Zustand
  translations/
  types/
```

## Тесты

- Unit/component: `bun test` (Bun + RTL), setup в `src/test/`
- E2E: `bun run test:e2e` (Playwright), спеки в `e2e/`

Первый раз для Playwright: `bunx playwright install`

## shadcnui

```bash
bunx shadcn@latest add <component>
```
