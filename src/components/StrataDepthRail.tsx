import type { LayerDefinition } from '../types'
import './StrataDepthRail.css'

interface StrataDepthRailProps {
  layers: LayerDefinition[]
  activeIndex: number
  onSelect: (index: number) => void
}

export function StrataDepthRail({
  layers,
  activeIndex,
  onSelect,
}: StrataDepthRailProps) {
  return (
    <div className="depth-rail" aria-hidden="true">
      {layers.map((layer, i) => (
        <button
          key={layer.id}
          type="button"
          className={`depth-rail__seg${i === activeIndex ? ' depth-rail__seg--active' : ''}`}
          data-layer-kind={layer.kind}
          title={layer.label}
          tabIndex={-1}
          onClick={() => onSelect(i)}
        />
      ))}
    </div>
  )
}
