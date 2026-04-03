# Inspire Design System — Angular POC

## What this project is

The Angular proof of concept for the Inspire Design System's automated, design-system-compliant, agent-driven interface building workflow. This project mirrors the org's production stack (Angular + Webpack 5) and includes Storybook for component documentation.

**This is the primary POC.** The React project at `C:\Users\mtrice\Desktop\Sites\Inspire Design System` is retained as a visual fidelity reference only.

Figma source file key: `yck1tcUXgdQ5aYX6iUAwrO` (GE – Astronaut Design System)

---

## Stack

- Angular 21, standalone components
- Storybook 10 (Angular)
- SCSS + CSS custom properties for ADK tokens
- Angular Router for page navigation

---

## Key design system docs

All authoritative docs live in the React reference project. Read these before building any component:

| Doc | Path | When to read |
|-----|------|-------------|
| Build spec & guardrails | `C:\Users\mtrice\Desktop\Sites\Inspire Design System\agent-markdown\App Composer\APP-COMPOSER-BUILD-SPEC.md` | **Always** |
| Page generator workflow | `C:\Users\mtrice\Desktop\Sites\Inspire Design System\agent-markdown\App Composer\PAGE-GENERATOR-WORKFLOW.md` | When generating new pages |
| Component registry & Code Connect strategy | `C:\Users\mtrice\Desktop\Sites\Inspire Design System\agent-markdown\COMPONENT-REGISTRY-AND-CODE-CONNECT.md` | For component planning |

---

## Non-negotiable rules

1. **Figma is source of truth.** Every spacing, color, and type decision traces to a Figma variable.
2. **Token-first.** Use `var(--adk-*)` CSS custom properties — never hard-code hex values that have a token.
3. **No visible borders between surfaces.** ADK No-Line Rule: elevation (shadow) + background contrast only.
4. **Placeholders.** `#FF00C4` Figma areas → `background: var(--adk-a10)` + `border: 1px dashed var(--adk-a30)` + `border-radius: 2px`.
5. **Component traceability.** Every component includes a comment citing its Figma node ID.
6. **Fluid layout.** Pages fill `100vh`. Each panel manages its own `overflow`.

---

## Project structure

```
src/
  app/
    components/
      boardlet/              ← ADK / Boardlet shell (node 4066:1286276)
      nav-bar/               ← ADK / Navigation bar (node 21272:87979)
      sidebar-nav/           ← Global sidebar navigation
      floating-nav-boardlet/ ← ADK / Floating Navigation Boardlet (node 21272:89050)
    pages/
      app-composer/          ← App Composer page template (node 21272:87900)
  styles.scss                ← All ADK tokens (CSS custom properties)
  stories/                   ← Storybook stories (Storybook default examples — for reference)
.storybook/
  main.ts                    ← Storybook config
  preview.ts                 ← Imports styles.scss so tokens are available in all stories
```

## Angular conventions

- **Standalone components** — no NgModules. Each component declares its own `imports`.
- **SCSS** — component styles use `styleUrl`. Tokens from `styles.scss` are available globally.
- **`@Input()`** replaces React props. Use `input()` signal syntax for new components.
- **Storybook stories** — each component gets a `*.stories.ts` file alongside it or in `src/stories/`.

## Running locally

```bash
npm start          # Angular dev server → http://localhost:4200
npm run storybook  # Storybook → http://localhost:6006
```
