import { useEffect, useRef } from 'react'
import { useTheme } from '../lib/theme'

function Starfield() {
  const canvasRef = useRef(null)
  const { mode } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let dpr = 1
    let stars = []
    let meteor = null
    let nextMeteorAt = 3200
    let lastTime = performance.now()
    let frame = 0

    const buildStars = () => {
      const count = Math.max(55, Math.min(190, Math.round((width * height) / 11500)))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.35,
        depth: Math.random(),
        speed: Math.random() * 3 + 0.5,
        phase: Math.random() * Math.PI * 2,
        twinkle: Math.random() * 1.6 + 0.4,
        tint: Math.random(),
      }))
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildStars()
    }

    const drawStar = (star, time) => {
      const flicker = 0.55 + Math.sin(time * 0.001 * star.twinkle + star.phase) * 0.35
      const alpha = Math.max(0.12, flicker) * (0.35 + star.depth * 0.65)
      const color =
        mode === 'light'
          ? star.tint > 0.7
            ? `rgba(79, 70, 229, ${alpha * 0.55})`
            : `rgba(15, 23, 42, ${alpha * 0.4})`
          : star.tint > 0.82
            ? `rgba(167, 139, 250, ${alpha})`
            : star.tint > 0.58
              ? `rgba(125, 211, 252, ${alpha})`
              : `rgba(226, 232, 240, ${alpha})`

      ctx.beginPath()
      ctx.fillStyle = color
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2)
      ctx.fill()

      if (star.r > 1.15 && star.depth > 0.55) {
        ctx.beginPath()
        ctx.strokeStyle = color
        ctx.globalAlpha = 0.22
        ctx.lineWidth = 0.5
        ctx.moveTo(star.x - star.r * 3.2, star.y)
        ctx.lineTo(star.x + star.r * 3.2, star.y)
        ctx.moveTo(star.x, star.y - star.r * 3.2)
        ctx.lineTo(star.x, star.y + star.r * 3.2)
        ctx.stroke()
        ctx.globalAlpha = 1
      }
    }

    const spawnMeteor = () => {
      const startX = Math.random() * width * 0.75 + width * 0.2
      const startY = Math.random() * height * 0.35
      meteor = {
        x: startX,
        y: startY,
        vx: -(160 + Math.random() * 160),
        vy: 80 + Math.random() * 90,
        life: 0,
        maxLife: 1.25 + Math.random() * 0.5,
      }
    }

    const drawMeteor = (dt) => {
      if (!meteor) return
      meteor.life += dt
      meteor.x += meteor.vx * dt
      meteor.y += meteor.vy * dt
      const progress = meteor.life / meteor.maxLife
      if (progress >= 1 || meteor.x < -100 || meteor.y > height + 100) {
        meteor = null
        return
      }
      const alpha = Math.sin(Math.PI * Math.min(1, progress)) * 0.8
      const trail = 95
      const gradient = ctx.createLinearGradient(
        meteor.x,
        meteor.y,
        meteor.x - meteor.vx * 0.3,
        meteor.y - meteor.vy * 0.3,
      )
      if (mode === 'light') {
        gradient.addColorStop(0, `rgba(79, 70, 229, ${alpha * 0.6})`)
        gradient.addColorStop(1, 'rgba(79, 70, 229, 0)')
      } else {
        gradient.addColorStop(0, `rgba(165, 243, 252, ${alpha})`)
        gradient.addColorStop(0.4, `rgba(125, 211, 252, ${alpha * 0.6})`)
        gradient.addColorStop(1, 'rgba(125, 211, 252, 0)')
      }
      ctx.strokeStyle = gradient
      ctx.lineWidth = 1.35
      ctx.beginPath()
      ctx.moveTo(meteor.x, meteor.y)
      ctx.lineTo(meteor.x - (meteor.vx / 260) * trail, meteor.y - (meteor.vy / 260) * trail)
      ctx.stroke()
    }

    const render = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      ctx.clearRect(0, 0, width, height)

      stars.forEach((star) => {
        if (!reduced) {
          star.y += star.speed * (0.35 + star.depth) * dt
          if (star.y > height + 4) {
            star.y = -4
            star.x = Math.random() * width
          }
        }
        drawStar(star, now)
      })

      if (!reduced) {
        if (now > nextMeteorAt && !meteor) {
          spawnMeteor()
          nextMeteorAt = now + 5200 + Math.random() * 6500
        }
        drawMeteor(dt)
        frame = requestAnimationFrame(render)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    lastTime = performance.now()
    frame = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(frame)
    }
  }, [mode])

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />
}

export default function Background() {
  const { background } = useTheme()

  return (
    <div className="bg-stage" aria-hidden="true">
      {background === 'cosmic' && (
        <>
          <Starfield />
          <div className="nebula nebula-a" />
          <div className="nebula nebula-b" />
          <div className="nebula nebula-c" />
        </>
      )}

      {background === 'lab' && (
        <>
          <div className="lab-grid" />
          <div className="lab-scan" />
          <div className="absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_68%)] blur-3xl" />
          <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent-2)_10%,transparent),transparent_70%)] blur-3xl" />
          <span className="absolute right-[6%] top-[16%] hidden font-mono text-[9px] tracking-[0.32em] text-[var(--text-muted)] opacity-40 md:block">
            LAB / 01 — MEKANIKA
          </span>
          <span className="absolute bottom-[14%] left-[4%] hidden font-mono text-[9px] tracking-[0.32em] text-[var(--text-muted)] opacity-30 md:block">
            g = 9.8 m/s²
          </span>
          <span className="absolute left-[8%] top-[38%] hidden select-none font-[var(--font-display)] text-[9rem] font-bold leading-none text-[var(--text)] opacity-[0.025] lg:block">
            ΣF = ma
          </span>
        </>
      )}

      {background === 'aurora' && (
        <>
          <div className="aurora-blob aurora-blob-a" />
          <div className="aurora-blob aurora-blob-b" />
          <div className="aurora-blob aurora-blob-c" />
          <div className="absolute inset-x-0 top-0 h-[55vh] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--accent)_8%,transparent),transparent)]" />
        </>
      )}

      {background !== 'lab' && (
        <>
          <div className="bg-orbit bg-orbit-a" />
          <div className="bg-orbit bg-orbit-b" />
          <div className="bg-orbit bg-orbit-c" />
        </>
      )}

      <div className="bg-grain" />
    </div>
  )
}
