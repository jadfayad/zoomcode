import type { ComponentType } from 'react'

export type LayerKind =
  | 'render'
  | 'architecture'
  | 'prose'
  | 'source'
  | 'compiled'
  | 'binary'

export interface LayerDefinition {
  id: string
  label: string
  kind: LayerKind
  /** Text, code, SVG markup, or hex; omitted for `render` (live preview). */
  content?: string
  language?: string
  /** Shown under the layer (e.g. illustrative sample disclaimer). */
  note?: string
}

export interface ComponentEntry {
  id: string
  title: string
  description: string
  layers: LayerDefinition[]
  Preview: ComponentType<{ name?: string }>
}
