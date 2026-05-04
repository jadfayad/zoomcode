import { greetingCardEntry } from './greeting-card'
import type { ComponentEntry } from '../types'

export const componentRegistry: ComponentEntry[] = [greetingCardEntry]

export function getComponentById(id: string): ComponentEntry | undefined {
  return componentRegistry.find((c) => c.id === id)
}
