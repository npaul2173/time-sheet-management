# Mantine Vite template

## Features

This template comes with the following features:

- [PostCSS](https://postcss.org/) with [mantine-postcss-preset](https://mantine.dev/styles/postcss-preset)
- [TypeScript](https://www.typescriptlang.org/)
- [Storybook](https://storybook.js.org/)
- [Vitest](https://vitest.dev/) setup with [React Testing Library](https://testing-library.com/docs/react-testing-library/intro)
- ESLint setup with [eslint-config-mantine](https://github.com/mantinedev/eslint-config-mantine)

## npm scripts

## Build and dev scripts

- `dev` – start development server
- `build` – build production version of the app
- `preview` – locally preview production build

### Testing scripts

- `typecheck` – checks TypeScript types
- `lint` – runs ESLint
- `prettier:check` – checks files with Prettier
- `vitest` – runs vitest tests
- `vitest:watch` – starts vitest watch
- `test` – runs `vitest`, `prettier:check`, `lint` and `typecheck` scripts

### Other scripts

- `storybook` – starts storybook dev server
- `storybook:build` – build production storybook bundle to `storybook-static`
- `prettier:write` – formats all files with Prettier

```
vite-template
├─ .nvmrc
├─ .prettierrc.mjs
├─ .storybook
│  ├─ main.ts
│  └─ preview.tsx
├─ .stylelintignore
├─ .stylelintrc.json
├─ .yarn
│  ├─ install-state.gz
│  └─ releases
│     └─ yarn-4.9.2.cjs
├─ .yarnrc.yml
├─ README.md
├─ eslint.config.js
├─ index.html
├─ package.json
├─ postcss.config.cjs
├─ src
│  ├─ App.tsx
│  ├─ components
│  │  ├─ ColorSchemeToggle
│  │  │  └─ ColorSchemeToggle.tsx
│  │  └─ Welcome
│  │     ├─ Welcome.module.css
│  │     ├─ Welcome.story.tsx
│  │     ├─ Welcome.test.tsx
│  │     └─ Welcome.tsx
│  ├─ favicon.svg
│  ├─ main.tsx
│  ├─ navigation
│  ├─ pages
│  │  ├─ Home.page.tsx
│  │  └─ auth
│  │     └─ login
│  │        └─ index.tsx
│  ├─ theme
│  │  └─ theme.ts
│  └─ vite-env.d.ts
├─ test-utils
│  ├─ index.ts
│  └─ render.tsx
├─ tsconfig.json
├─ vite.config.mjs
├─ vitest.setup.mjs
└─ yarn.lock

```

### Target tree structure

src/
├── app/ # App-level config (providers, routes, store)
│ ├── App.tsx
│ ├── main.tsx
│ └── routes.tsx
│
├── features/ # Grouped by business domain
│ ├── auth/ # Login, signup, profile
│ │ ├── components/
│ │ ├── pages/
│ │ └── hooks.ts
│ │
│ ├── time-tracking/ # Core feature: start/stop timers
│ │ ├── components/
│ │ ├── pages/
│ │ └── store/
│ │
│ ├── projects/ # Projects & tasks management
│ │ ├── components/
│ │ ├── pages/
│ │ └── store/
│ │
│ └── reports/ # Analytics, graphs, exports
│ ├── components/
│ └── pages/
│
├── components/ # Truly shared/reusable UI (buttons, modals, forms)
│
├── hooks/ # Reusable custom hooks (useFetch, useAuth, etc.)
│
├── lib/ # API clients, utils, constants
│ ├── api/
│ ├── utils/
│ └── constants.ts
│
├── theme/ # Design system (colors, typography, spacing)
│
└── vite-env.d.ts
