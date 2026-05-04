import { motion } from 'framer-motion'
import type { CSSProperties } from 'react'
import type { LayerDefinition } from '../types'
import './LayerStrip.css'

interface LayerStripProps {
  layers: LayerDefinition[]
  activeIndex: number
  onSelect: (index: number) => void
}

export function LayerStrip({ layers, activeIndex, onSelect }: LayerStripProps) {
  const count = layers.length

  const segmentedStyle = {
    '--seg-count': count,
    '--seg-active': activeIndex,
  } as CSSProperties

  return (
    <div
      className="strip"
      role="tablist"
      aria-label="Abstraction layers"
      style={segmentedStyle}
    >
      <div className="strip__thumb" aria-hidden />
      {layers.map((layer, i) => (
        <motion.button
          key={layer.id}
          type="button"
          role="tab"
          id={`layer-tab-${layer.id}`}
          aria-selected={i === activeIndex}
          aria-controls={`layer-panel-${layer.id}`}
          tabIndex={i === activeIndex ? 0 : -1}
          className={`strip__tab${i === activeIndex ? ' strip__tab--active' : ''}`}
          onClick={() => onSelect(i)}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          <span className="strip__dot" data-layer-kind={layer.kind} />
          <span className="strip__label">{layer.label}</span>
        </motion.button>
      ))}
    </div>
  )
}
