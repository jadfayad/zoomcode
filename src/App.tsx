import { useCallback, useEffect, useState } from 'react'
import { LayerStage } from './components/LayerStage'
import { LayerStrip } from './components/LayerStrip'
import { StrataDepthRail } from './components/StrataDepthRail'
import { componentRegistry } from './registry'
import './App.css'

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

function App() {
  const [componentIndex, setComponentIndex] = useState(0)
  const [layerIndex, setLayerIndex] = useState(0)

  const entry = componentRegistry[componentIndex] ?? componentRegistry[0]
  const layers = entry.layers
  const safeLayerIndex = clamp(layerIndex, 0, Math.max(0, layers.length - 1))
  const layer = layers[safeLayerIndex] ?? layers[0]

  const navigateLayer = useCallback(
    (delta: number) => {
      setLayerIndex((i) => clamp(i + delta, 0, layers.length - 1))
    },
    [layers.length],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault()
        navigateLayer(1)
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        navigateLayer(-1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigateLayer])

  const wheelNavigate = useCallback(
    (direction: 1 | -1) => navigateLayer(direction),
    [navigateLayer],
  )

  return (
    <div className="app">
      <nav className="topbar">
        <span className="topbar__brand">strata</span>

        {componentRegistry.length > 1 && (
          <div className="topbar__components">
            {componentRegistry.map((c, i) => (
              <button
                key={c.id}
                type="button"
                className={`topbar__comp${i === componentIndex ? ' topbar__comp--active' : ''}`}
                onClick={() => {
                  setComponentIndex(i)
                  setLayerIndex(0)
                }}
              >
                {c.title}
              </button>
            ))}
          </div>
        )}

        <span className="topbar__component-name">{entry.title}</span>

        <span className="topbar__hint">
          <kbd>←</kbd> <kbd>→</kbd> depth
        </span>
      </nav>

      <div className="canvas">
        <StrataDepthRail
          layers={layers}
          activeIndex={safeLayerIndex}
          onSelect={setLayerIndex}
        />
        <main className="canvas__main">
          <LayerStage
            entry={entry}
            layer={layer}
            layerIndex={safeLayerIndex}
            layerCount={layers.length}
            onWheelNavigate={wheelNavigate}
          />
        </main>
      </div>

      <LayerStrip
        layers={layers}
        activeIndex={safeLayerIndex}
        onSelect={setLayerIndex}
      />
    </div>
  )
}

export default App
