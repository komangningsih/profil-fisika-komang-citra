import { useEffect, useRef, useState } from 'react'
import {
  Activity,
  Gauge,
  Info,
  MoveRight,
  Pause,
  Play,
  RotateCcw,
  Ruler,
  Scale,
  Timer,
  TrendingUp,
  Wind,
  Zap,
} from 'lucide-react'
import Formula from './Formula'
import { useTheme } from '../lib/theme'
import { cn, formatNumber } from '../lib/utils'

const G = 9.8
const MAX_HISTORY_SECONDS = 10

/* =========================================================
   Canvas helpers
   ========================================================= */
function withAlpha(color, alpha) {
  if (!color) return `rgba(34, 211, 238, ${alpha})`
  const value = color.trim()
  if (value.startsWith('#')) {
    let hex = value.slice(1)
    if (hex.length === 3) hex = hex.split('').map((char) => char + char).join('')
    const number = Number.parseInt(hex, 16)
    if (Number.isNaN(number)) return value
    return `rgba(${(number >> 16) & 255}, ${(number >> 8) & 255}, ${number & 255}, ${alpha})`
  }
  if (value.startsWith('rgb')) {
    const parts = value.replace(/rgba?\(|\)/g, '').split(',').slice(0, 3).join(',')
    return `rgba(${parts}, ${alpha})`
  }
  return value
}

function roundRectPath(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2)
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + width, y, x + width, y + height, r)
  ctx.arcTo(x + width, y + height, x, y + height, r)
  ctx.arcTo(x, y + height, x, y, r)
  ctx.arcTo(x, y, x + width, y, r)
  ctx.closePath()
}

function fmt(value, digits = 1) {
  if (!Number.isFinite(value)) return '0'
  return value.toFixed(digits).replace('.', ',')
}

function readPalette() {
  const styles = getComputedStyle(document.documentElement)
  const read = (name, fallback) => styles.getPropertyValue(name).trim() || fallback
  return {
    accent: read('--accent', '#22d3ee'),
    accent2: read('--accent-2', '#a78bfa'),
    accent3: read('--accent-3', '#38bdf8'),
    force: read('--force', '#fb923c'),
    text: read('--text', '#e9eefb'),
    textSoft: read('--text-soft', '#a8b5d2'),
    textMuted: read('--text-muted', '#7d8bab'),
    border: read('--border', 'rgba(151,168,201,0.16)'),
    bgDeep: read('--bg-deep', '#030612'),
    mode: document.documentElement.dataset.mode || 'dark',
  }
}

function drawArrow(ctx, { x1, y1, x2, color, label, labelColor, lineWidth = 2.5, labelOffset = 11 }) {
  const direction = Math.sign(x2 - x1) || 1
  const head = 9
  const shaftEnd = x2 - direction * (head - 1)

  ctx.save()
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = lineWidth
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(shaftEnd, y1)
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(x2, y1)
  ctx.lineTo(x2 - direction * head, y1 - 5)
  ctx.lineTo(x2 - direction * head, y1 + 5)
  ctx.closePath()
  ctx.fill()

  if (label) {
    ctx.fillStyle = labelColor || color
    ctx.font = '600 10px "JetBrains Mono", ui-monospace, monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    ctx.fillText(label, (x1 + x2) / 2, y1 - labelOffset)
  }
  ctx.restore()
}

function drawScene(ctx, width, height, palette, params, sim) {
  const p = palette
  ctx.clearRect(0, 0, width, height)

  const groundY = height - Math.max(44, height * 0.16)

  // Ambient glow
  const glow = ctx.createRadialGradient(width * 0.2, 0, 0, width * 0.2, 0, width * 0.75)
  glow.addColorStop(0, withAlpha(p.accent, p.mode === 'light' ? 0.1 : 0.16))
  glow.addColorStop(0.55, withAlpha(p.accent2, 0.04))
  glow.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, width, height)

  // Grid
  ctx.save()
  ctx.strokeStyle = p.mode === 'light' ? 'rgba(15,23,42,0.055)' : 'rgba(148,163,184,0.06)'
  ctx.lineWidth = 1
  const grid = 36
  for (let x = grid; x < width; x += grid) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, groundY)
    ctx.stroke()
  }
  for (let y = grid; y < groundY; y += grid) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
  }
  ctx.restore()

  // Ground
  const groundGradient = ctx.createLinearGradient(0, groundY, 0, height)
  if (p.mode === 'light') {
    groundGradient.addColorStop(0, 'rgba(15,23,42,0.02)')
    groundGradient.addColorStop(1, 'rgba(15,23,42,0.075)')
  } else {
    groundGradient.addColorStop(0, 'rgba(0,0,0,0.1)')
    groundGradient.addColorStop(1, 'rgba(0,0,0,0.42)')
  }
  ctx.fillStyle = groundGradient
  ctx.fillRect(0, groundY, width, height - groundY)

  const pxPerMeter = Math.max(34, Math.min(66, width / 12.5))
  const startX = width * 0.27
  const massScale = Math.min(params.mass, 20)
  const blockWidth = 56 + massScale * 2.6
  const blockHeight = 44 + massScale * 1.15
  const maxScreenX = width * 0.63
  const camera = Math.max(0, startX + sim.x * pxPerMeter - maxScreenX)
  const centerX = startX + sim.x * pxPerMeter - camera
  const blockX = centerX - blockWidth / 2
  const blockTop = groundY - blockHeight

  // Ruler ticks
  ctx.save()
  ctx.font = '500 9px "JetBrains Mono", ui-monospace, monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  const firstMeter = Math.floor(camera / pxPerMeter)
  const lastMeter = firstMeter + Math.ceil(width / pxPerMeter) + 2
  const labelEvery = pxPerMeter < 44 ? 2 : 1
  for (let meter = firstMeter; meter <= lastMeter; meter += 1) {
    if (meter < 0) continue
    const tickX = startX + meter * pxPerMeter - camera
    if (tickX < -20 || tickX > width + 20) continue
    const major = meter % 5 === 0
    ctx.strokeStyle = major ? withAlpha(p.accent, 0.4) : withAlpha(p.textMuted, 0.32)
    ctx.lineWidth = major ? 1.5 : 1
    ctx.beginPath()
    ctx.moveTo(tickX, groundY)
    ctx.lineTo(tickX, groundY + (major ? 12 : 6))
    ctx.stroke()
    if (meter % labelEvery === 0) {
      ctx.fillStyle = withAlpha(p.textMuted, 0.9)
      ctx.fillText(`${meter} m`, tickX, groundY + 16)
    }
  }

  const groundLine = ctx.createLinearGradient(0, 0, width, 0)
  groundLine.addColorStop(0, withAlpha(p.accent, 0))
  groundLine.addColorStop(0.3, withAlpha(p.accent, 0.45))
  groundLine.addColorStop(0.7, withAlpha(p.accent2, 0.4))
  groundLine.addColorStop(1, withAlpha(p.accent, 0))
  ctx.strokeStyle = groundLine
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(0, groundY)
  ctx.lineTo(width, groundY)
  ctx.stroke()
  ctx.restore()

  // Block shadow
  ctx.save()
  ctx.beginPath()
  ctx.ellipse(centerX, groundY + 4, blockWidth * 0.58, 7, 0, 0, Math.PI * 2)
  ctx.fillStyle = withAlpha(p.text, 0.1)
  ctx.fill()

  // Speed streak
  if (sim.v > 0.15) {
    ctx.strokeStyle = withAlpha(p.accent3, Math.min(0.35, 0.1 + sim.v * 0.015))
    ctx.lineWidth = 1.5
    ctx.lineCap = 'round'
    for (let index = 0; index < 3; index += 1) {
      const y = blockTop + 12 + index * 15
      const length = Math.min(46, 10 + sim.v * 3.5)
      ctx.beginPath()
      ctx.moveTo(blockX - 8 - length, y)
      ctx.lineTo(blockX - 10, y)
      ctx.stroke()
    }
  }

  // Block
  const blockGradient = ctx.createLinearGradient(blockX, blockTop, blockX + blockWidth, groundY)
  blockGradient.addColorStop(0, withAlpha(p.accent, p.mode === 'light' ? 0.32 : 0.26))
  blockGradient.addColorStop(1, withAlpha(p.accent2, p.mode === 'light' ? 0.2 : 0.13))
  ctx.shadowColor = withAlpha(p.accent, 0.4)
  ctx.shadowBlur = 22
  ctx.shadowOffsetY = 4
  roundRectPath(ctx, blockX, blockTop, blockWidth, blockHeight, 11)
  ctx.fillStyle = blockGradient
  ctx.fill()
  ctx.shadowColor = 'transparent'
  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0
  ctx.strokeStyle = withAlpha(p.accent, 0.62)
  ctx.lineWidth = 1.4
  ctx.stroke()

  // Block top highlight
  ctx.beginPath()
  ctx.moveTo(blockX + 12, blockTop + 6)
  ctx.lineTo(blockX + blockWidth - 12, blockTop + 6)
  ctx.strokeStyle = withAlpha('#ffffff', 0.2)
  ctx.lineWidth = 1
  ctx.stroke()

  // Mass label
  ctx.fillStyle = p.text
  ctx.font = '600 12px "JetBrains Mono", ui-monospace, monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(`${fmt(params.mass, params.mass % 1 === 0 ? 0 : 1)} kg`, centerX, blockTop + blockHeight / 2 - 2)
  ctx.fillStyle = withAlpha(p.textSoft, 0.85)
  ctx.font = '500 8px "Inter", sans-serif'
  ctx.fillText('BALOK', centerX, blockTop + blockHeight / 2 + 15)

  // Force & friction vectors
  const scale = Math.min(width * 0.2, 136) / 200
  const arrowY = blockTop - 18

  if (params.force > 0.4) {
    const desired = 15 + params.force * scale
    const x1 = centerX + blockWidth * 0.08
    const x2 = Math.min(width - 12, x1 + desired)
    drawArrow(ctx, {
      x1,
      y1: arrowY,
      x2,
      color: p.accent,
      label: `F = ${fmt(params.force, params.force % 1 === 0 ? 0 : 1)} N`,
      labelOffset: 10,
    })
  } else {
    ctx.fillStyle = withAlpha(p.textMuted, 0.9)
    ctx.font = '600 10px "JetBrains Mono", ui-monospace, monospace'
    ctx.textAlign = 'center'
    ctx.fillText('F = 0 N', centerX, arrowY - 10)
  }

  if (sim.frictionForce > 0.4) {
    const desired = 15 + sim.frictionForce * scale
    const x1 = blockX - 4
    const x2 = Math.max(12, x1 - desired)
    drawArrow(ctx, {
      x1,
      y1: groundY - 13,
      x2,
      color: p.force,
      label: `f = ${fmt(sim.frictionForce, 1)} N`,
      labelOffset: 10,
    })
  }

  // Weight hint
  if (sim.staticFriction && sim.v < 0.02) {
    ctx.fillStyle = withAlpha(p.success || '#34d399', 0.9)
    ctx.font = '500 9px "Inter", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('ΣF = 0', centerX, blockTop + blockHeight + 22)
  }
  ctx.restore()
}

function drawGraph(ctx, width, height, palette, history, currentTime) {
  const p = palette
  ctx.clearRect(0, 0, width, height)
  if (!width || !height) return

  const padding = { left: 34, right: 10, top: 14, bottom: 22 }
  const plotW = Math.max(10, width - padding.left - padding.right)
  const plotH = Math.max(10, height - padding.top - padding.bottom)
  const windowStart = Math.max(0, currentTime - MAX_HISTORY_SECONDS)
  const windowEnd = windowStart + MAX_HISTORY_SECONDS

  const points = history.filter((point) => point.t >= windowStart - 0.06)
  const peak = points.reduce((max, point) => Math.max(max, point.v), 0)
  const maxV = Math.max(2, peak * 1.18)

  ctx.save()
  ctx.font = '500 8px "JetBrains Mono", ui-monospace, monospace'
  ctx.textBaseline = 'middle'

  // Horizontal grid + labels
  for (let index = 0; index <= 4; index += 1) {
    const y = padding.top + (plotH * index) / 4
    ctx.strokeStyle = p.mode === 'light' ? 'rgba(15,23,42,0.07)' : 'rgba(148,163,184,0.1)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(padding.left, y)
    ctx.lineTo(width - padding.right, y)
    ctx.stroke()

    const value = maxV * (1 - index / 4)
    ctx.fillStyle = p.textMuted
    ctx.textAlign = 'right'
    ctx.fillText(fmt(value, value >= 10 ? 0 : 1), padding.left - 6, y)
  }

  // Vertical grid + time labels
  for (let index = 0; index <= 5; index += 1) {
    const x = padding.left + (plotW * index) / 5
    const time = windowStart + (MAX_HISTORY_SECONDS * index) / 5
    ctx.strokeStyle = p.mode === 'light' ? 'rgba(15,23,42,0.045)' : 'rgba(148,163,184,0.055)'
    ctx.beginPath()
    ctx.moveTo(x, padding.top)
    ctx.lineTo(x, padding.top + plotH)
    ctx.stroke()

    ctx.fillStyle = p.textMuted
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    ctx.fillText(`${Math.round(time)}`, x, padding.top + plotH + 7)
  }

  ctx.fillStyle = p.textMuted
  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'left'
  ctx.font = '500 8px "Inter", sans-serif'
  ctx.fillText('v (m/s)', padding.left, padding.top - 4)
  ctx.textAlign = 'right'
  ctx.fillText('t (s)', width - padding.right, height - 3)

  if (points.length === 0) {
    ctx.fillStyle = withAlpha(p.textMuted, 0.85)
    ctx.font = '500 10px "Inter", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Tekan Play untuk merekam grafik v–t', padding.left + plotW / 2, padding.top + plotH / 2)
    ctx.restore()
    return
  }

  const toX = (t) => padding.left + ((t - windowStart) / MAX_HISTORY_SECONDS) * plotW
  const toY = (v) => padding.top + plotH - (Math.max(0, v) / maxV) * plotH

  // Area fill
  const fillGradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + plotH)
  fillGradient.addColorStop(0, withAlpha(p.accent, 0.26))
  fillGradient.addColorStop(1, withAlpha(p.accent, 0.01))
  ctx.beginPath()
  points.forEach((point, index) => {
    const x = toX(point.t)
    const y = toY(point.v)
    if (index === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  })
  const last = points[points.length - 1]
  ctx.lineTo(toX(last.t), padding.top + plotH)
  ctx.lineTo(toX(points[0].t), padding.top + plotH)
  ctx.closePath()
  ctx.fillStyle = fillGradient
  ctx.fill()

  // Curve
  ctx.beginPath()
  points.forEach((point, index) => {
    const x = toX(point.t)
    const y = toY(point.v)
    if (index === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  })
  ctx.strokeStyle = p.accent
  ctx.lineWidth = 2
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.shadowColor = withAlpha(p.accent, 0.55)
  ctx.shadowBlur = 8
  ctx.stroke()
  ctx.shadowBlur = 0

  // Current point
  const x = toX(last.t)
  const y = toY(last.v)
  ctx.beginPath()
  ctx.arc(x, y, 3.5, 0, Math.PI * 2)
  ctx.fillStyle = p.accent
  ctx.fill()
  ctx.beginPath()
  ctx.arc(x, y, 7, 0, Math.PI * 2)
  ctx.strokeStyle = withAlpha(p.accent, 0.28)
  ctx.lineWidth = 1.5
  ctx.stroke()

  ctx.restore()
}

/* =========================================================
   UI subcomponents
   ========================================================= */
function SliderField({ id, label, value, unit, min, max, step, onChange, icon: Icon, hint }) {
  const fill = ((value - min) / (max - min)) * 100
  return (
    <div className="slider-row">
      <div className="slider-head">
        <label htmlFor={id} className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--text)]">
          <Icon className="h-3.5 w-3.5 text-[var(--accent)]" />
          {label}
        </label>
        <span className="slider-value">
          {formatNumber(value, step < 1 ? 2 : 0)} {unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        className="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ '--fill': `${fill}%` }}
      />
      <div className="mt-1 flex items-center justify-between text-[9px] text-[var(--text-muted)]">
        <span>
          {formatNumber(min, 0)} {unit}
        </span>
        <span>{hint}</span>
        <span>
          {formatNumber(max, 0)} {unit}
        </span>
      </div>
    </div>
  )
}

function Metric({ icon: Icon, label, value, unit, tone }) {
  return (
    <div className="metric">
      <div className="metric-label">
        <Icon className="h-3 w-3" style={tone ? { color: tone } : undefined} />
        {label}
      </div>
      <div className="metric-value">
        {value}
        <span>{unit}</span>
      </div>
    </div>
  )
}

/* =========================================================
   Main component
   ========================================================= */
export default function ForceSimulator() {
  const [mass, setMass] = useState(5)
  const [force, setForce] = useState(30)
  const [friction, setFriction] = useState(0.2)
  const [running, setRunning] = useState(false)
  const { mode, background } = useTheme()

  const initialMaxFriction = 0.2 * 5 * G
  const initialMoving = 30 > initialMaxFriction
  const [hud, setHud] = useState({
    x: 0,
    v: 0,
    t: 0,
    a: initialMoving ? (30 - initialMaxFriction) / 5 : 0,
    friction: Math.min(30, initialMaxFriction),
    net: initialMoving ? 30 - initialMaxFriction : 0,
    staticFriction: !initialMoving,
  })

  const screenCanvasRef = useRef(null)
  const chartCanvasRef = useRef(null)
  const screenCtxRef = useRef(null)
  const chartCtxRef = useRef(null)
  const sizeRef = useRef({ sw: 0, sh: 0, cw: 0, ch: 0 })
  const paramsRef = useRef({ mass: 5, force: 30, friction: 0.2 })
  const simRef = useRef({
    x: 0,
    v: 0,
    t: 0,
    a: 0,
    frictionForce: 0,
    netForce: 0,
    staticFriction: true,
  })
  const historyRef = useRef([])
  const runningRef = useRef(false)
  const paletteRef = useRef(null)
  const accumulatorRef = useRef(0)
  const lastTimeRef = useRef(0)
  const lastHistoryRef = useRef(-1)
  const hudAccumulatorRef = useRef(0)
  const animationRef = useRef(0)

  const pushHud = () => {
    const sim = simRef.current
    setHud({
      x: sim.x,
      v: sim.v,
      t: sim.t,
      a: sim.a,
      friction: sim.frictionForce,
      net: sim.netForce,
      staticFriction: sim.staticFriction,
    })
  }

  const resetSimulation = (nextMass = mass, nextForce = force, nextFriction = friction) => {
    runningRef.current = false
    setRunning(false)
    const maxF = nextFriction * nextMass * G
    const held = nextForce <= maxF
    const nextFrictionForce = Math.min(nextForce, maxF)
    simRef.current = {
      x: 0,
      v: 0,
      t: 0,
      a: held ? 0 : (nextForce - maxF) / nextMass,
      frictionForce: nextFrictionForce,
      netForce: held ? 0 : nextForce - maxF,
      staticFriction: held,
    }
    historyRef.current = []
    lastHistoryRef.current = -1
    accumulatorRef.current = 0
    hudAccumulatorRef.current = 0
    pushHud()
  }

  const toggleRunning = () => {
    const next = !runningRef.current
    runningRef.current = next
    setRunning(next)
    lastTimeRef.current = performance.now()
    accumulatorRef.current = 0
  }

  // Sinkronisasi parameter slider
  useEffect(() => {
    paramsRef.current = { mass, force, friction }
    const sim = simRef.current
    const maxF = friction * mass * G

    if (Math.abs(sim.v) < 0.02) {
      if (force <= maxF) {
        sim.frictionForce = force
        sim.netForce = 0
        sim.a = 0
        sim.staticFriction = true
      } else {
        sim.frictionForce = maxF
        sim.netForce = force - maxF
        sim.a = (force - maxF) / mass
        sim.staticFriction = false
      }
    } else {
      sim.frictionForce = maxF
      sim.netForce = force - maxF
      sim.a = (force - maxF) / mass
      sim.staticFriction = false
    }
    pushHud()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mass, force, friction])

  useEffect(() => {
    paletteRef.current = readPalette()
  }, [mode, background])

  // Loop simulasi + render
  useEffect(() => {
    const screenCanvas = screenCanvasRef.current
    const chartCanvas = chartCanvasRef.current
    if (!screenCanvas || !chartCanvas) return undefined

    const fitCanvas = (canvas) => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.max(1, rect.width)
      const height = Math.max(1, rect.height)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      const context = canvas.getContext('2d')
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      return { context, width, height }
    }

    const fitAll = () => {
      const screen = fitCanvas(screenCanvas)
      const chart = fitCanvas(chartCanvas)
      screenCtxRef.current = screen.context
      chartCtxRef.current = chart.context
      sizeRef.current = {
        sw: screen.width,
        sh: screen.height,
        cw: chart.width,
        ch: chart.height,
      }
      if (!paletteRef.current) paletteRef.current = readPalette()
    }

    fitAll()
    const resizeObserver = new ResizeObserver(fitAll)
    resizeObserver.observe(screenCanvas)
    resizeObserver.observe(chartCanvas)

    const step = (dt) => {
      const sim = simRef.current
      const params = paramsRef.current
      const maxF = params.friction * params.mass * G

      if (Math.abs(sim.v) < 1e-3) {
        sim.v = 0
        if (params.force > maxF + 1e-9) {
          sim.staticFriction = false
          sim.frictionForce = maxF
          sim.netForce = params.force - maxF
          sim.a = (params.force - maxF) / params.mass
          sim.v += sim.a * dt
          sim.x += sim.v * dt
        } else {
          sim.staticFriction = true
          sim.frictionForce = params.force
          sim.netForce = 0
          sim.a = 0
        }
      } else {
        sim.staticFriction = false
        sim.frictionForce = maxF
        sim.netForce = params.force - maxF
        sim.a = (params.force - maxF) / params.mass
        const nextV = sim.v + sim.a * dt
        if (nextV <= 0) {
          sim.v = 0
          sim.a = 0
          sim.netForce = 0
          sim.frictionForce = params.force
          sim.staticFriction = true
        } else {
          sim.v = nextV
          sim.x += sim.v * dt
        }
      }
      sim.t += dt
    }

    const loop = (now) => {
      if (!lastTimeRef.current) lastTimeRef.current = now
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000)
      lastTimeRef.current = now

      if (runningRef.current) {
        accumulatorRef.current += dt
        let guard = 0
        while (accumulatorRef.current >= 1 / 120 && guard < 20) {
          step(1 / 120)
          accumulatorRef.current -= 1 / 120
          guard += 1
        }

        const sim = simRef.current
        if (sim.t - lastHistoryRef.current >= 0.06) {
          historyRef.current.push({ t: sim.t, v: sim.v })
          lastHistoryRef.current = sim.t
          while (
            historyRef.current.length > 2 &&
            historyRef.current[0].t < sim.t - MAX_HISTORY_SECONDS - 1
          ) {
            historyRef.current.shift()
          }
        }

        hudAccumulatorRef.current += dt
        if (hudAccumulatorRef.current >= 0.09) {
          pushHud()
          hudAccumulatorRef.current = 0
        }
      }

      const palette = paletteRef.current || readPalette()
      const size = sizeRef.current
      if (screenCtxRef.current) {
        drawScene(
          screenCtxRef.current,
          size.sw,
          size.sh,
          palette,
          paramsRef.current,
          simRef.current,
        )
      }
      if (chartCtxRef.current) {
        drawGraph(
          chartCtxRef.current,
          size.cw,
          size.ch,
          palette,
          historyRef.current,
          simRef.current.t,
        )
      }

      animationRef.current = requestAnimationFrame(loop)
    }

    animationRef.current = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(animationRef.current)
      resizeObserver.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Shortcut spasi
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.code !== 'Space') return
      const tag = event.target?.tagName
      if (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(tag)) return
      event.preventDefault()
      toggleRunning()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const applyPreset = (preset) => {
    setMass(preset.mass)
    setForce(preset.force)
    setFriction(preset.friction)
    paramsRef.current = { mass: preset.mass, force: preset.force, friction: preset.friction }
    resetSimulation(preset.mass, preset.force, preset.friction)
  }

  const maxFriction = friction * mass * G
  const held = Math.abs(hud.v) < 0.02 && force <= maxFriction + 0.001
  const statusLabel = running ? (held ? 'Gaya seimbang' : 'Balok bergerak') : 'Siap dijalankan'
  const statusColor = running ? (held ? 'var(--success)' : 'var(--accent)') : 'var(--text-muted)'

  const hint =
    friction === 0
      ? 'Lantai licin: tidak ada gaya gesek yang melawan gerak.'
      : force === 0
        ? 'Tidak ada gaya dorong. Jika balok bergerak, gesekan akan memperlambatnya.'
        : force <= maxFriction && Math.abs(hud.v) < 0.02
          ? `Gaya dorong belum melebihi gesek statis maksimum (${formatNumber(maxFriction, 1)} N). Tambah gaya atau kurangi gesekan.`
          : `Gaya dorong melebihi gesek statis maksimum (${formatNumber(maxFriction, 1)} N), sehingga balok dipercepat.`

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div>
        <div className="sim-screen">
          <canvas
            ref={screenCanvasRef}
            role="img"
            aria-label="Simulasi balok di atas lantai dengan vektor gaya dorong dan gaya gesek"
          />
          <div className="sim-overlay">
            <div className="sim-badge">
              <span
                className={cn('h-1.5 w-1.5 rounded-full', running && 'animate-pulse-dot')}
                style={{ background: statusColor }}
              />
              {statusLabel}
            </div>
            <div className="sim-badge">
              <Timer className="h-3 w-3 text-[var(--accent)]" />
              t = {formatNumber(hud.t, 1)} s
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-4 text-[10px] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-4 rounded-full bg-[var(--accent)]" />
              F gaya dorong
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-4 rounded-full bg-[var(--force)]" />
              f gaya gesek
            </span>
          </div>
          <span className="font-[var(--font-mono)] text-[10px] text-[var(--text-muted)]">
            x = {formatNumber(hud.x, 2)} m · μ = {formatNumber(friction, 2)}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <Metric
            icon={Gauge}
            label="Kecepatan"
            value={formatNumber(hud.v, 2)}
            unit="m/s"
            tone="var(--accent)"
          />
          <Metric
            icon={Activity}
            label="Percepatan"
            value={formatNumber(hud.a, 2)}
            unit="m/s²"
            tone="var(--accent-2)"
          />
          <Metric
            icon={Wind}
            label="Gaya gesek"
            value={formatNumber(hud.friction, 1)}
            unit="N"
            tone="var(--force)"
          />
          <Metric
            icon={Zap}
            label="Resultan gaya"
            value={formatNumber(hud.net, 1)}
            unit="N"
            tone="var(--warning)"
          />
        </div>

        <div className="card mt-4 p-4">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[var(--text)]">
              <TrendingUp className="h-3.5 w-3.5 text-[var(--accent)]" />
              Grafik kecepatan terhadap waktu
            </div>
            <span className="chip font-[var(--font-mono)]">10 s terakhir</span>
          </div>
          <div className="relative h-[150px] w-full">
            <canvas ref={chartCanvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
          </div>
        </div>
      </div>

      <aside className="card flex h-fit flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-[var(--font-display)] text-[15px] font-semibold text-[var(--text)]">
              Panel kontrol
            </h3>
            <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
              Ubah variabel, lihat reaksinya seketika.
            </p>
          </div>
          <span className="chip chip-accent">
            <Ruler className="h-3 w-3" />
            Lab 01
          </span>
        </div>

        <div className="mt-3 divider" />

        <div className="grid gap-1">
          <SliderField
            id="sim-mass"
            label="Massa (m)"
            value={mass}
            unit="kg"
            min={1}
            max={20}
            step={0.5}
            onChange={setMass}
            icon={Scale}
            hint="semakin berat"
          />
          <SliderField
            id="sim-force"
            label="Gaya dorong (F)"
            value={force}
            unit="N"
            min={0}
            max={200}
            step={1}
            onChange={setForce}
            icon={MoveRight}
            hint="ke kanan"
          />
          <SliderField
            id="sim-friction"
            label="Koefisien gesek (μ)"
            value={friction}
            unit=""
            min={0}
            max={1}
            step={0.05}
            onChange={setFriction}
            icon={Wind}
            hint="kekasaran lantai"
          />
        </div>

        <div className="mt-1">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Preset cepat
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              className="preset-btn"
              onClick={() => applyPreset({ mass: 5, force: 40, friction: 0 })}
            >
              Lantai licin
            </button>
            <button
              type="button"
              className="preset-btn"
              onClick={() => applyPreset({ mass: 8, force: 60, friction: 0.6 })}
            >
              Gesekan tinggi
            </button>
            <button
              type="button"
              className="preset-btn"
              onClick={() => applyPreset({ mass: 15, force: 40, friction: 0.15 })}
            >
              Beban berat
            </button>
            <button
              type="button"
              className="preset-btn"
              onClick={() => applyPreset({ mass: 5, force: 0, friction: 0.1 })}
            >
              Tanpa dorongan
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-[1fr_auto] gap-2">
          <button type="button" className="btn btn-primary" onClick={toggleRunning}>
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? 'Jeda simulasi' : 'Mulai simulasi'}
          </button>
          <button
            type="button"
            className="btn btn-secondary px-4"
            onClick={() => resetSimulation()}
            aria-label="Reset simulasi"
            title="Reset simulasi"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 text-center text-[9px] text-[var(--text-muted)]">
          Tekan <span className="rounded border border-[var(--border)] px-1 font-mono">spasi</span> untuk
          play / pause
        </p>

        <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Persamaan saat ini
          </p>
          <Formula
            tex={String.raw`a = \frac{F - f}{m} = \frac{` + `${formatNumber(force, 1)} - ${formatNumber(hud.friction, 1)}` + String.raw`}{` + `${formatNumber(mass, 1)}` + String.raw`}`}
            display
            className="mt-1 text-center"
          />
          <div className="mt-2 grid grid-cols-3 gap-1.5 text-center">
            <div className="rounded-lg border border-[var(--border)] px-1.5 py-1.5">
              <p className="text-[8px] uppercase tracking-wide text-[var(--text-muted)]">F</p>
              <p className="font-[var(--font-mono)] text-[11px] font-semibold text-[var(--accent)]">
                {formatNumber(force, 1)} N
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border)] px-1.5 py-1.5">
              <p className="text-[8px] uppercase tracking-wide text-[var(--text-muted)]">f</p>
              <p className="font-[var(--font-mono)] text-[11px] font-semibold text-[var(--force)]">
                {formatNumber(hud.friction, 1)} N
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border)] px-1.5 py-1.5">
              <p className="text-[8px] uppercase tracking-wide text-[var(--text-muted)]">m</p>
              <p className="font-[var(--font-mono)] text-[11px] font-semibold text-[var(--text)]">
                {formatNumber(mass, 1)} kg
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-start gap-2 rounded-xl border border-[color-mix(in_srgb,var(--accent)_18%,var(--border))] bg-[color-mix(in_srgb,var(--accent)_6%,transparent)] px-3 py-2.5">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
          <p className="text-[10px] leading-relaxed text-[var(--text-soft)]">{hint}</p>
        </div>
      </aside>
    </div>
  )
}
