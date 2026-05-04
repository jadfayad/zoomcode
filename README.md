# Strata

**Strata** is a small demo app for a “ZoomCode-style” idea: each UI component has a **stack of abstraction layers** (render, architecture, plain-language description, source, illustrative compiled output, illustrative binary). You pick a component, then move **depth** through those layers with tabs, a range slider, the scroll wheel on the stage, or arrow keys.

## Run locally

```powershell
cd strata
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## How it works

- **Registry:** [`src/registry/index.ts`](src/registry/index.ts) lists components. Each entry defines a React preview and an ordered `layers` array.
- **Types:** [`src/types.ts`](src/types.ts) defines `LayerKind`, `LayerDefinition`, and `ComponentEntry`.
- **Demo component:** [`src/components/GreetingCard.tsx`](src/components/GreetingCard.tsx) is the first example. Its layers live in [`src/registry/greeting-card.ts`](src/registry/greeting-card.ts).
- **Source layer:** The “Source” layer uses Vite’s `?raw` import so the text stays in sync with the actual `.tsx` file.
- **Compiled / binary layers:** For now these are **hand-written samples** with notes, so you can explore the UX without wiring a real compiler or bundler introspection.

## Adding a second component

1. Create a preview component under `src/components/`.
2. Add a file under `src/registry/` (e.g. `my-widget.ts`) that:
   - Imports the component for the `render` layer.
   - Optionally imports `../components/MyWidget.tsx?raw` for the `source` layer.
   - Exports a `ComponentEntry` with a unique `id`, `title`, `description`, `Preview`, and `layers` (same `LayerKind` order as you prefer).
3. Append that entry to `componentRegistry` in [`src/registry/index.ts`](src/registry/index.ts).

Keep layers ordered from **high-level** (render) toward **low-level** (binary) so the depth metaphor stays consistent.

## Future hooks

- **Real compiled layer:** pipe source through `esbuild` / `swc` (CLI at build time, or WASM in the browser for snippets).
- **Real binary:** show bytes for a tiny Wasm artifact or a known slice of the built bundle.
- **LLM prose layer:** generate the English layer from source (optional; keep a manual fallback).

## Stack

Vite, React 19, TypeScript.
