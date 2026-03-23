"use client"

import { useEffect, useRef } from "react"

// ─────────────────────────────────────────────────────────────────────────────
//  Types
// ─────────────────────────────────────────────────────────────────────────────
interface Planet {
  name: string
  orbitR: number    // orbit radius (world units, same scale as planet radius)
  radius: number    // visual radius (world units)
  color: string
  speed: number     // radians per second (at 60 fps)
  phase: number     // initial angle offset
  hasStripes?: boolean
  isEarth?: boolean
  moons?: Moon[]
}

interface Moon {
  dist: number
  r: number
  color: string
  speed: number
  phase: number
}

// ─────────────────────────────────────────────────────────────────────────────
//  Planet data  — orbits & bodies sized so everything fits in 560 × 560
//  The outermost planet (Jupiter) sits at orbitR=220, canvas half=280, so
//  planets always stay well inside the frame.
// ─────────────────────────────────────────────────────────────────────────────
const PLANETS: Planet[] = [
  {
    name: "Mercury",
    orbitR: 70, radius: 14, color: "#BCBCBC",
    speed: 0.50, phase: 0.3,
  },
  {
    name: "Venus",
    orbitR: 108, radius: 20, color: "#E8D48A",
    speed: 0.35, phase: 1.4,
  },
  {
    name: "Earth",
    orbitR: 148, radius: 22, color: "#3A94DC",
    speed: 0.25, phase: 2.5,
    isEarth: true,
    moons: [{ dist: 34, r: 7, color: "#C8C8C8", speed: 1.4, phase: 0 }],
  },
  {
    name: "Mars",
    orbitR: 188, radius: 17, color: "#D44A24",
    speed: 0.18, phase: 4.2,
    moons: [{ dist: 26, r: 4, color: "#A08878", speed: 2.4, phase: 1.5 }],
  },
  {
    name: "Jupiter",
    orbitR: 236, radius: 38, color: "#C8883A",
    speed: 0.10, phase: 0.9,
    hasStripes: true,
    moons: [
      { dist: 54, r: 7,   color: "#E8C448", speed: 0.95, phase: 0.4 },
      { dist: 70, r: 6.5, color: "#D4C8B0", speed: 0.65, phase: 2.2 },
      { dist: 88, r: 7.5, color: "#9898A8", speed: 0.42, phase: 4.1 },
    ],
  },
]

// ─────────────────────────────────────────────────────────────────────────────
//  Colour helpers
// ─────────────────────────────────────────────────────────────────────────────
function hexToRgba(hex: string, a: number) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${a})`
}
function lighten(hex: string, t: number) {
  return `rgb(${[1, 3, 5].map(i =>
    Math.min(255, parseInt(hex.slice(i, i + 2), 16) + Math.round(255 * t))
  ).join(",")})`
}
function darken(hex: string, t: number) {
  return `rgb(${[1, 3, 5].map(i =>
    Math.max(0, parseInt(hex.slice(i, i + 2), 16) - Math.round(255 * t))
  ).join(",")})`
}

// ─────────────────────────────────────────────────────────────────────────────
//  Component
// ─────────────────────────────────────────────────────────────────────────────
export function OrbitalAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef    = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")!
    if (!ctx) return           // ← no non-null assertion; bail cleanly if missing

    // ── Canvas setup ─────────────────────────────────────────────────────────
    const SIZE = 560
    const DPR  = Math.min(window.devicePixelRatio || 1, 2)   // cap at 2× for perf
    canvas.width  = SIZE * DPR
    canvas.height = SIZE * DPR
    canvas.style.width  = `${SIZE}px`
    canvas.style.height = `${SIZE}px`
    ctx.scale(DPR, DPR)

    const CX = SIZE / 2   // 280
    const CY = SIZE / 2   // 280

    // ── Camera ───────────────────────────────────────────────────────────────
    // The camera is a fixed mild top-down tilt.
    // We bake the rotation into every point via sin/cos of the pitch angle.
    const PITCH = 0.40   // radians — how far we tilt top-down (0 = edge-on)
    const YAW   = 0.18   // small yaw so the system isn't perfectly symmetric

    const cosPitch = Math.cos(PITCH)
    const sinPitch = Math.sin(PITCH)
    const cosYaw   = Math.cos(YAW)
    const sinYaw   = Math.sin(YAW)

    // Project world coords (x,y,z) → canvas coords
    // World: x=right, y=up, z=away-from-viewer
    // Orbit plane is xz, so a planet at angle θ is at (cos θ * R, 0, sin θ * R)
    function project(wx: number, wy: number, wz: number): [number, number] {
      // Yaw rotation around Y axis
      const rx1 =  wx * cosYaw + wz * sinYaw
      const rz1 = -wx * sinYaw + wz * cosYaw

      // Pitch rotation around X axis (tilts the plane toward viewer)
      const ry2 = wy * cosPitch - rz1 * sinPitch
      const rz2 = wy * sinPitch + rz1 * cosPitch

      // Simple perspective — FOV chosen so orbit radius 236 maps to ~200 screen px
      const FOV = 500
      const PZ  = rz2 + 600       // push everything away so perspective is mild
      const sx  = CX + (rx1 * FOV) / PZ
      const sy  = CY - (ry2 * FOV) / PZ   // y flipped: up in world = up on screen

      return [sx, sy]
    }

    // Visual size scale at a given world-z (mild perspective scaling)
    function depthScale(wz: number): number {
      return 500 / (wz + 600)
    }

    // ── Stars ─────────────────────────────────────────────────────────────────
    type Star = { ax: number; ay: number; az: number; br: number }
    const STARS: Star[] = []
    for (let i = 0; i < 200; i++) {
      const θ = Math.random() * Math.PI * 2
      const φ = Math.acos(2 * Math.random() - 1)
      const r = 380 + Math.random() * 80
      STARS.push({
        ax: r * Math.sin(φ) * Math.cos(θ),
        ay: r * Math.sin(φ) * Math.sin(θ),
        az: r * Math.cos(φ),
        br: 0.3 + Math.random() * 0.7,
      })
    }

    // ── Draw: orbit ellipse ───────────────────────────────────────────────────
    function drawOrbitLine(orbitR: number) {
      ctx.beginPath()
      const SEG = 128
      for (let i = 0; i <= SEG; i++) {
        const θ  = (i / SEG) * Math.PI * 2
        const [sx, sy] = project(Math.cos(θ) * orbitR, 0, Math.sin(θ) * orbitR)
        i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy)
      }
      ctx.strokeStyle = "rgba(255,255,255,0.14)"
      ctx.lineWidth   = 0.7
      ctx.setLineDash([4, 8])
      ctx.stroke()
      ctx.setLineDash([])
    }

    // ── Draw: sphere ──────────────────────────────────────────────────────────
    function drawSphere(
      sx: number, sy: number, sr: number,
      color: string,
      opts?: { stripes?: boolean; earth?: boolean }
    ) {
      // Glow
      const glow = ctx.createRadialGradient(sx, sy, sr * 0.2, sx, sy, sr * 2.8)
      glow.addColorStop(0, hexToRgba(color, 0.20))
      glow.addColorStop(1, "rgba(0,0,0,0)")
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(sx, sy, sr * 2.8, 0, Math.PI * 2)
      ctx.fill()

      // Sphere body — lit from top-left
      const g = ctx.createRadialGradient(
        sx - sr * 0.36, sy - sr * 0.36, sr * 0.04,
        sx, sy, sr
      )
      g.addColorStop(0,    lighten(color, 0.50))
      g.addColorStop(0.40, color)
      g.addColorStop(1,    darken(color, 0.55))
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(sx, sy, sr, 0, Math.PI * 2)
      ctx.fill()

      // Jupiter bands
      if (opts?.stripes) {
        ctx.save()
        ctx.beginPath()
        ctx.arc(sx, sy, sr, 0, Math.PI * 2)
        ctx.clip()
        for (const [frac, op] of [
          [0.14, 0.22], [0.30, 0.17], [0.48, 0.22],
          [0.64, 0.17], [0.80, 0.20]
        ] as [number, number][]) {
          ctx.fillStyle = `rgba(170,108,38,${op})`
          ctx.fillRect(sx - sr, sy - sr + frac * sr * 2 - 3, sr * 2, 6)
        }
        ctx.restore()
      }

      // Earth continents + clouds
      if (opts?.earth) {
        ctx.save()
        ctx.beginPath()
        ctx.arc(sx, sy, sr, 0, Math.PI * 2)
        ctx.clip()
        ctx.fillStyle = "rgba(55,135,55,0.35)"
        ctx.beginPath()
        ctx.ellipse(sx - sr * 0.18, sy + sr * 0.06, sr * 0.38, sr * 0.30, 0.4, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = "rgba(255,255,255,0.22)"
        ctx.beginPath()
        ctx.ellipse(sx - sr * 0.06, sy - sr * 0.26, sr * 0.56, sr * 0.14, 0.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.ellipse(sx + sr * 0.26, sy + sr * 0.32, sr * 0.44, sr * 0.12, -0.3, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // Atmosphere rim
      const rim = ctx.createRadialGradient(sx, sy, sr * 0.78, sx, sy, sr * 1.18)
      rim.addColorStop(0,    "rgba(0,0,0,0)")
      rim.addColorStop(0.45, hexToRgba(color, 0.18))
      rim.addColorStop(1,    "rgba(0,0,0,0)")
      ctx.fillStyle = rim
      ctx.beginPath()
      ctx.arc(sx, sy, sr * 1.18, 0, Math.PI * 2)
      ctx.fill()
    }

    // ── Draw: sun ─────────────────────────────────────────────────────────────
    function drawSun(sx: number, sy: number) {
      const R = 48
      // Outer corona
      const c = ctx.createRadialGradient(sx, sy, R * 0.06, sx, sy, R * 5)
      c.addColorStop(0,    "rgba(255,220,90,0.70)")
      c.addColorStop(0.22, "rgba(255,160,28,0.30)")
      c.addColorStop(0.55, "rgba(255,100,10,0.10)")
      c.addColorStop(1,    "rgba(0,0,0,0)")
      ctx.fillStyle = c
      ctx.beginPath()
      ctx.arc(sx, sy, R * 5, 0, Math.PI * 2)
      ctx.fill()

      // Body
      const b = ctx.createRadialGradient(sx - R * 0.30, sy - R * 0.30, R * 0.04, sx, sy, R)
      b.addColorStop(0,    "#FFFBDC")
      b.addColorStop(0.38, "#FFD040")
      b.addColorStop(0.82, "#FF8C0C")
      b.addColorStop(1,    "#E04C00")
      ctx.fillStyle = b
      ctx.beginPath()
      ctx.arc(sx, sy, R, 0, Math.PI * 2)
      ctx.fill()
    }

    // ─────────────────────────────────────────────────────────────────────────
    //  Animation loop
    // ─────────────────────────────────────────────────────────────────────────
    let lastTime = 0
    let totalTime = 0

    function frame(now: number) {
      // Delta-time based animation → same speed on all screens regardless of fps
      const dt = Math.min((now - lastTime) / 1000, 0.05)   // seconds, capped at 50 ms
      lastTime  = now
      totalTime += dt

      ctx.clearRect(0, 0, SIZE, SIZE)

      // ── Background ─────────────────────────────────────────────────────────
      const bg = ctx.createRadialGradient(CX * 0.7, CY * 0.7, 0, CX, CY, SIZE * 0.82)
      bg.addColorStop(0,    "#0b1836")
      bg.addColorStop(0.48, "#060c1c")
      bg.addColorStop(1,    "#020408")
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, SIZE, SIZE)

      // ── Stars ───────────────────────────────────────────────────────────────
      for (const s of STARS) {
        const [sx, sy] = project(s.ax, s.ay, s.az)
        ctx.beginPath()
        ctx.arc(sx, sy, s.br * 0.9, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${(s.br * 0.74).toFixed(2)})`
        ctx.fill()
      }

      // ── Orbit rings ─────────────────────────────────────────────────────────
      for (const p of PLANETS) drawOrbitLine(p.orbitR)

      // ── Build render list (depth-sorted, far → near) ─────────────────────
      type RObj =
        | { t: "sun" }
        | { t: "planet"; p: Planet; wx: number; wz: number; sr: number; depth: number }
        | { t: "moon";   m: Moon;   wx: number; wy: number; wz: number; sr: number; depth: number }

      const list: RObj[] = [{ t: "sun" }]

      for (const planet of PLANETS) {
        const angle  = totalTime * planet.speed + planet.phase
        const wx     = Math.cos(angle) * planet.orbitR
        const wz     = Math.sin(angle) * planet.orbitR
        const ds     = depthScale(wz * sinPitch)   // perspective size factor
        const sr     = planet.radius * ds

        list.push({ t: "planet", p: planet, wx, wz, sr, depth: wz })

        for (const moon of planet.moons ?? []) {
          const ma  = totalTime * moon.speed + moon.phase
          const mwx = wx + Math.cos(ma) * moon.dist
          const mwz = wz + Math.sin(ma) * moon.dist
          const mds = depthScale(mwz * sinPitch)
          list.push({ t: "moon", m: moon, wx: mwx, wy: 0, wz: mwz, sr: moon.r * mds, depth: mwz })
        }
      }

      // Far objects first (larger wz = further away when tilted)
      list.sort((a, b) => {
        const da = a.t === "sun" ? 0 : (a as { depth: number }).depth
        const db = b.t === "sun" ? 0 : (b as { depth: number }).depth
        return db - da
      })

      // ── Render ──────────────────────────────────────────────────────────────
      for (const o of list) {
        if (o.t === "sun") {
          const [sx, sy] = project(0, 0, 0)
          drawSun(sx, sy)
        }

        if (o.t === "planet") {
          const [sx, sy] = project(o.wx, 0, o.wz)
          drawSphere(sx, sy, o.sr, o.p.color, {
            stripes: o.p.hasStripes,
            earth:   o.p.isEarth,
          })
        }

        if (o.t === "moon") {
          const [sx, sy] = project(o.wx, o.wy, o.wz)
          drawSphere(sx, sy, o.sr, o.m.color)
        }
      }

      rafRef.current = requestAnimationFrame(frame)
    }

    rafRef.current = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <div style={{ width: 560, height: 560, flexShrink: 0 }}>
      <canvas
        ref={canvasRef}
        style={{ width: 560, height: 560, display: "block", borderRadius: 20 }}
      />
    </div>
  )
}
