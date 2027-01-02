import { useEffect, useRef, useState } from 'react'
import type { T } from '../translations'
import type { Viewer } from './watchScene'

const clamp = (a: number) => Math.max(-180, Math.min(180, a))
export function Watch({ t, finish }: { t: T; finish: number }) {
  const [angle, setAngle] = useState(-18)
  const [ready, setReady] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const viewer = useRef<Viewer | null>(null)
  const drag = useRef<{ start: number; angle: number } | null>(null)
  useEffect(() => {
    const element = canvas.current!
    let stopped = false
    async function load() {
      try {
        if (!element.getContext('webgl2', { alpha: true, antialias: true })) return
        const { mountWatch } = await import('./watchScene')
        if (stopped) return
        viewer.current = mountWatch(element)
        setReady(true)
      } catch {
        setReady(false)
      }
    }
    load()
    return () => {
      stopped = true
      viewer.current?.dispose()
      viewer.current = null
    }
  }, [])
  useEffect(() => {
    viewer.current?.draw(angle, finish)
  }, [ready, finish, angle])
  return (
    <div>
      <div
        className={'watch-visual watch-finish-' + finish}
        onPointerDown={(e) => {
          if (e.target !== canvas.current || !ready) return
          e.currentTarget.setPointerCapture(e.pointerId)
          drag.current = { start: e.clientX, angle }
        }}
        onLostPointerCapture={() => {
          drag.current = null
        }}
        onPointerMove={(e) => {
          if (drag.current)
            setAngle(
              clamp(
                Math.round(
                  drag.current.angle +
                    ((e.clientX - drag.current.start) * 320) / e.currentTarget.clientWidth,
                ),
              ),
            )
        }}
      >
        {!ready && <img src="/media/collection-2.webp" alt={t.luxTitle} width={512} height={512} />}
        <canvas
          ref={canvas}
          hidden={!ready}
          aria-label={t.luxTitle + ' · ' + t.finishes[finish]}
          role="img"
        />
        {ready && (
          <input
            type="range"
            min="-180"
            max="180"
            step="1"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            aria-label={t.angle}
          />
        )}
      </div>
      {ready && <p className="text-center text-slate-300 !text-sm">{t.rotate}</p>}
    </div>
  )
}
