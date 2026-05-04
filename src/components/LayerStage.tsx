import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion'
import { useCallback, useEffect, useRef } from 'react'
import type { ComponentType, CSSProperties, WheelEvent } from 'react'
import type { ComponentEntry, LayerDefinition } from '../types'
import './LayerStage.css'

const DEMO_NAME = 'Ada'

/** Pixels of accumulated scroll before one layer step (trackpads send many tiny events). */
const WHEEL_STEP_THRESHOLD_PX = 160
/** Minimum time between layer changes from the wheel. */
const WHEEL_STEP_COOLDOWN_MS = 320

const LENS_EASE = [0.45, 0, 0.15, 1] as const
const IRIS_EASE = [0.33, 1, 0.28, 1] as const

function normalizeWheelDeltaY(e: WheelEvent<HTMLElement>): number {
  let d = e.deltaY
  if (e.deltaMode === 1) d *= 16
  else if (e.deltaMode === 2) d *= 120
  return d
}

function GhostPeek({
  L,
  Preview,
}: {
  L: LayerDefinition
  Preview: ComponentType<{ name?: string }>
}) {
  switch (L.kind) {
    case 'render':
      return (
        <div className="stage__ghost-render">
          <Preview name={DEMO_NAME} />
        </div>
      )
    case 'architecture':
      return L.content ? (
        <div
          className="stage__ghost-arch"
          dangerouslySetInnerHTML={{ __html: L.content }}
        />
      ) : null
    case 'prose':
      return (
        <div className="stage__ghost-prose">
          {L.content?.slice(0, 220)}
          {L.content && L.content.length > 220 ? '…' : ''}
        </div>
      )
    case 'source':
    case 'compiled':
    case 'binary':
      return L.content ? (
        <pre className="stage__ghost-code">
          <code>{L.content.slice(0, 380)}</code>
        </pre>
      ) : null
    default:
      return null
  }
}

function GhostColumn({
  L,
  side,
  Preview,
}: {
  L: LayerDefinition | undefined
  side: 'prev' | 'next'
  Preview: ComponentType<{ name?: string }>
}) {
  const empty = !L
  return (
    <div
      className={`stage__ghost-col stage__ghost-col--${side}${empty ? ' stage__ghost-col--empty' : ''}`}
      data-layer-kind={L?.kind}
      aria-hidden="true"
    >
      {L ? (
        <motion.div
          key={L.id}
          className="stage__ghost-col__wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.58, ease: LENS_EASE }}
        >
          <div className="stage__ghost-col__inner">
            <GhostPeek L={L} Preview={Preview} />
          </div>
        </motion.div>
      ) : (
        <div className="stage__ghost-placeholder" />
      )}
    </div>
  )
}

interface LayerStageProps {
  entry: ComponentEntry
  layer: LayerDefinition
  layerIndex: number
  layerCount: number
  onWheelNavigate: (direction: 1 | -1) => void
}

export function LayerStage({
  entry,
  layer,
  layerIndex,
  layerCount,
  onWheelNavigate,
}: LayerStageProps) {
  const Preview = entry.Preview
  const reduceMotion = useReducedMotion()
  const wheelAccumRef = useRef(0)
  const wheelLastStepRef = useRef(0)

  const handleWheel = useCallback(
    (e: WheelEvent<HTMLElement>) => {
      e.preventDefault()
      wheelAccumRef.current += normalizeWheelDeltaY(e)
      const now = performance.now()
      if (Math.abs(wheelAccumRef.current) < WHEEL_STEP_THRESHOLD_PX) return
      if (now - wheelLastStepRef.current < WHEEL_STEP_COOLDOWN_MS) return

      onWheelNavigate(wheelAccumRef.current > 0 ? 1 : -1)
      wheelAccumRef.current = 0
      wheelLastStepRef.current = now
    },
    [onWheelNavigate],
  )

  useEffect(() => {
    wheelAccumRef.current = 0
  }, [layerIndex])

  const layers = entry.layers
  const prevLayer = layerIndex > 0 ? layers[layerIndex - 1] : undefined
  const nextLayer =
    layerIndex < layers.length - 1 ? layers[layerIndex + 1] : undefined

  const lensTransition = reduceMotion
    ? { duration: 0 }
    : {
        duration: 0.6,
        opacity: { duration: 0.5, ease: LENS_EASE },
        clipPath: { duration: 0.72, ease: IRIS_EASE },
        scale: { duration: 0.62, ease: LENS_EASE },
        filter: { duration: 0.55, ease: LENS_EASE },
      }

  return (
    <section
      id={`layer-panel-${layer.id}`}
      className="stage"
      role="tabpanel"
      aria-label={layer.label}
      data-layer-kind={layer.kind}
      onWheel={handleWheel}
    >
      <div className="stage__bar">
        <span className="stage__label">{layer.label}</span>
        <span className="stage__counter">
          {layerIndex + 1}/{layerCount}
        </span>
      </div>

      <div className="stage__viewport" data-layer-kind={layer.kind}>
        <div className="stage__scene">
          <div className="stage__frame">
            {!reduceMotion && (
              <div className="stage__stack-anchor" aria-hidden="true">
                <div
                  className="stage__stack"
                  style={{
                    transform: `rotateX(${3.2 + layerIndex * 0.35}deg)`,
                  }}
                >
                  {layers.map((L, i) => {
                    const d = i - layerIndex
                    const ad = Math.abs(d)
                    const tz = d * -46
                    const ty = d * 9
                    const sc = Math.max(0.84, 1 - ad * 0.032)
                    const opacity =
                      ad === 0 ? 0.48 : ad === 1 ? 0.16 : Math.max(0.05, 0.15 - ad * 0.035)
                    return (
                      <div
                        key={L.id}
                        className={`stage__plate${i === layerIndex ? ' stage__plate--active' : ''}`}
                        data-layer-kind={L.kind}
                        style={{
                          transform: `translate(-50%, -50%) translateZ(${tz}px) translateY(${ty}px) scale(${sc})`,
                          opacity,
                        }}
                      />
                    )
                  })}
                </div>
              </div>
            )}

            <div className="stage__lens">
              <div
                className="stage__lens-rig"
                style={{ '--lens-depth': layerIndex } as CSSProperties}
              >
                {!reduceMotion && (
                  <>
                    <GhostColumn L={prevLayer} side="prev" Preview={Preview} />
                    <div className="stage__lens-main">
                      <div className="stage__lens-aperture" aria-hidden="true" />
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={layer.id}
                          className="stage__inner"
                          initial={
                            reduceMotion
                              ? { opacity: 0 }
                              : {
                                  opacity: 0,
                                  clipPath: 'circle(0% at 50% 50%)',
                                  scale: 0.93,
                                  filter: 'blur(10px)',
                                }
                          }
                          animate={
                            reduceMotion
                              ? { opacity: 1 }
                              : {
                                  opacity: 1,
                                  clipPath: 'circle(150% at 50% 50%)',
                                  scale: 1,
                                  filter: 'blur(0px)',
                                }
                          }
                          exit={
                            reduceMotion
                              ? { opacity: 0 }
                              : {
                                  opacity: 0,
                                  clipPath: 'circle(0% at 50% 50%)',
                                  scale: 0.96,
                                  filter: 'blur(8px)',
                                }
                          }
                          transition={lensTransition}
                        >
                          {layer.kind === 'render' && (
                            <div className="stage__render">
                              <Preview name={DEMO_NAME} />
                            </div>
                          )}

                          {layer.kind === 'architecture' && layer.content && (
                            <div
                              className="stage__architecture"
                              dangerouslySetInnerHTML={{ __html: layer.content }}
                            />
                          )}

                          {layer.kind === 'prose' && layer.content && (
                            <div className="stage__prose">
                              {layer.content.split(/\n\n+/).map((para, i) => (
                                <p key={i}>{para}</p>
                              ))}
                            </div>
                          )}

                          {(layer.kind === 'source' ||
                            layer.kind === 'compiled' ||
                            layer.kind === 'binary') &&
                            layer.content && (
                              <pre className="stage__code">
                                <code
                                  className={
                                    layer.kind === 'binary'
                                      ? 'stage__hex'
                                      : `language-${layer.language ?? 'text'}`
                                  }
                                >
                                  {layer.content}
                                </code>
                              </pre>
                            )}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <GhostColumn L={nextLayer} side="next" Preview={Preview} />
                  </>
                )}

                {reduceMotion && (
                  <div className="stage__lens-rig stage__lens-rig--solo">
                    <div className="stage__lens-main stage__lens-main--solo">
                      <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={layer.id}
                        className="stage__inner"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        {layer.kind === 'render' && (
                          <div className="stage__render">
                            <Preview name={DEMO_NAME} />
                          </div>
                        )}
                        {layer.kind === 'architecture' && layer.content && (
                          <div
                            className="stage__architecture"
                            dangerouslySetInnerHTML={{ __html: layer.content }}
                          />
                        )}
                        {layer.kind === 'prose' && layer.content && (
                          <div className="stage__prose">
                            {layer.content.split(/\n\n+/).map((para, i) => (
                              <p key={i}>{para}</p>
                            ))}
                          </div>
                        )}
                        {(layer.kind === 'source' ||
                          layer.kind === 'compiled' ||
                          layer.kind === 'binary') &&
                          layer.content && (
                            <pre className="stage__code">
                              <code
                                className={
                                  layer.kind === 'binary'
                                    ? 'stage__hex'
                                    : `language-${layer.language ?? 'text'}`
                                }
                              >
                                {layer.content}
                              </code>
                            </pre>
                          )}
                      </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {layer.note && <p className="stage__note">{layer.note}</p>}
    </section>
  )
}
