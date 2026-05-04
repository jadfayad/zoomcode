import { GreetingCard } from '../components/GreetingCard'
import greetingSource from '../components/GreetingCard.tsx?raw'
import type { ComponentEntry } from '../types'

const ARCHITECTURE_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 120" role="img" aria-label="Data flow">
  <defs>
    <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="currentColor" />
    </marker>
  </defs>
  <rect x="8" y="28" width="120" height="64" rx="8" fill="none" stroke="currentColor" stroke-width="2" opacity="0.85"/>
  <text x="68" y="64" text-anchor="middle" font-size="13" font-family="system-ui,sans-serif" fill="currentColor">Parent</text>
  <text x="68" y="82" text-anchor="middle" font-size="11" font-family="ui-monospace,monospace" fill="currentColor" opacity="0.75">name prop</text>
  <line x1="128" y1="60" x2="168" y2="60" stroke="currentColor" stroke-width="2" marker-end="url(#arrow)"/>
  <rect x="168" y="20" width="160" height="80" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="248" y="56" text-anchor="middle" font-size="14" font-weight="600" font-family="system-ui,sans-serif" fill="currentColor">GreetingCard</text>
  <text x="248" y="78" text-anchor="middle" font-size="11" font-family="ui-monospace,monospace" fill="currentColor" opacity="0.75">React component</text>
  <line x1="328" y1="60" x2="368" y2="60" stroke="currentColor" stroke-width="2" marker-end="url(#arrow)"/>
  <rect x="368" y="28" width="144" height="64" rx="8" fill="none" stroke="currentColor" stroke-width="2" opacity="0.85"/>
  <text x="440" y="64" text-anchor="middle" font-size="13" font-family="system-ui,sans-serif" fill="currentColor">DOM</text>
  <text x="440" y="82" text-anchor="middle" font-size="11" font-family="ui-monospace,monospace" fill="currentColor" opacity="0.75">&lt;p&gt;, &lt;strong&gt;</text>
</svg>
`.trim()

const COMPILED_SAMPLE = `"use strict";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import "./GreetingCard.css";
export function GreetingCard({ name = "world" }) {
  return _jsxs("div", {
    className: "greeting-card",
    children: _jsx("p", {
      className: "greeting-card__line",
      children: ["Hello, ", _jsx("strong", { children: name })]
    })
  });
}`

const BINARY_SAMPLE = `0000000: 7f 45 4c 46 02 01 01 00 00 00 00 00 00 00 00 00  |.ELF............|
0000010: 03 00 3e 00 01 00 00 00 40 10 00 00 00 00 00 00  |..>.....@.......|
0000020: 40 00 00 00 00 00 00 00 98 2c 00 00 00 00 00 00  |@........,......|`

export const greetingCardEntry: ComponentEntry = {
  id: 'greeting-card',
  title: 'GreetingCard',
  description: 'A minimal component that greets a name from props.',
  Preview: GreetingCard,
  layers: [
    {
      id: 'render',
      label: 'Render',
      kind: 'render',
    },
    {
      id: 'prose',
      label: 'English',
      kind: 'prose',
      content:
        'Displays a personalized greeting in a card. The visible name comes from the optional `name` prop supplied by the parent; when omitted, it defaults to "world".',
    },
    {
      id: 'architecture',
      label: 'Architecture',
      kind: 'architecture',
      content: ARCHITECTURE_SVG,
    },
    {
      id: 'source',
      label: 'Source',
      kind: 'source',
      content: greetingSource.trim(),
      language: 'tsx',
    },
    {
      id: 'compiled',
      label: 'Compiled (example)',
      kind: 'compiled',
      content: COMPILED_SAMPLE,
      language: 'javascript',
      note: 'Illustrative transpiled output for teaching the stack; not generated from your current build.',
    },
    {
      id: 'binary',
      label: 'Binary (sample)',
      kind: 'binary',
      content: BINARY_SAMPLE,
      note: 'Illustrative hex dump; not bytes from this app’s real bundle.',
    },
  ],
}
