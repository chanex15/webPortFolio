'use client'

import { useEffect, useRef } from 'react'

// The two distant star fields rotate around the camera. Closer dust passes it.
const vertexShader = `
  attribute vec3 position;
  uniform mat4 modelViewMatrix;
  uniform vec2 focal;
  uniform float time;
  uniform float pixelRatio;
  attribute vec3 variation;
  uniform bool traveling;
  varying float light;
  varying float flare;

  // Perspective projection with a 60-degree vertical field of view.
  vec4 project(vec4 view) {
    return vec4(view.xy * focal, -1.0202 * view.z - .202, -view.z);
  }

  void main() {
    flare = 0.;
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    // Move through a continuous volume. Fade particles at both ends of the
    // volume so each one can wrap behind the far plane without popping in.
    if (traveling) {
      float depth = 0.45 + mod(position.z - time * 0.34, 8.0);
      view.z = -depth;
      float fade = smoothstep(0.45, 1.65, depth) * (1.0 - smoothstep(6.7, 8.45, depth));
      float brightness = pow(variation.z, 3.0);
      light = fade * (0.24 + 0.66 * brightness);
      gl_PointSize = pixelRatio * clamp((8. + 11. * brightness) / depth, 1.5, 10.);
      gl_Position = project(view);
      return;
    }

    gl_Position = project(view);
    float pulse = .5 + .5 * sin(time * (.65 + variation.y) + variation.x);
    float glint = pow(pulse, 8.) * (.5 + .5 * sin(time * 2.4 + variation.x));
    float magnitude = pow(variation.z, 5.);
    light = (.46 + .36 * pulse + .44 * glint) * (.54 + .5 * variation.z);
    float diameter = clamp((6. + 9. * magnitude) / max(-view.z, .1), 1.6, 6.);

    // Only the most luminous points resolve into diffraction spikes.
    if (variation.z > .973) {
      flare = .4 + .32 * pulse + .85 * glint;
      diameter *= 4.8 + 2.2 * glint;
      light += .14;
    }
    gl_PointSize = pixelRatio * diameter;
  }
`
const fragmentShader = `
  precision highp float;
  varying float light;
  varying float flare;

  void main() {
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float radius = length(uv);
    float core = 1.0 - smoothstep(0.05, 0.48, radius);
    float halo = 0.32 * (1.0 - smoothstep(0.0, 1.0, radius));
    if (flare > 0.) {
      core = 1. - smoothstep(.018, .13, radius);
      float axis = min(abs(uv.x), abs(uv.y));
      float rays = exp(-44. * axis) * pow(max(1. - radius, 0.), 2.);
      halo = (.69 * exp(-5. * radius) + .84 * rays) * flare;
    }
    gl_FragColor = vec4(vec3(1.0), (core + halo) * light);
  }
`

type GL = WebGL2RenderingContext

function createProgram(gl: GL) {
  const program = gl.createProgram()
  if (!program) return null
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexShader], [gl.FRAGMENT_SHADER, fragmentShader]] as const) {
    const shader = gl.createShader(type)
    if (!shader) {
      gl.deleteProgram(program)
      return null
    }
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program
  gl.deleteProgram(program)
  return null
}

// Store all three fields in a single static buffer. Each vertex carries
// position, twinkle phase, frequency and brightness.
function starData(inner: number, outer: number, dust: number, compact: boolean) {
  const stars = new Float32Array((inner + outer + dust) * 6)
  for (let i = 0; i < stars.length; i += 6) {
    if (i < inner * 6) {
      const radius = 1.2 + Math.random() * 2.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      stars[i] = radius * Math.sin(phi) * Math.cos(theta)
      stars[i + 1] = radius * Math.sin(phi) * Math.sin(theta)
      stars[i + 2] = radius * Math.cos(phi)
    } else {
      const near = i >= (inner + outer) * 6
      stars[i] = (Math.random() - .5) * (near ? (compact ? 5 : 12) : 8)
      stars[i + 1] = (Math.random() - .5) * 8
      stars[i + 2] = Math.random() * 8 - (near ? 0 : 4)
    }
    stars[i + 3] = Math.random() * Math.PI * 2
    stars[i + 4] = Math.random()
    stars[i + 5] = Math.random()
  }
  return stars
}

function startSky(canvas: HTMLCanvasElement, fallback: () => void) {
  const context = canvas.getContext('webgl2', { antialias: false, depth: false, powerPreference: 'low-power' })
  if (!context) return fallback()
  const gl = context
  const program = createProgram(gl)
  if (!program) return fallback()
  const buffer = gl.createBuffer()
  if (!buffer) {
    gl.deleteProgram(program)
    return fallback()
  }
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  for (const [offset, name] of ['position', 'variation'].entries()) {
    const location = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 24, offset * 12)
  }
  gl.enable(gl.BLEND)
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE)
  const time = gl.getUniformLocation(program, 'time')
  const matrix = gl.getUniformLocation(program, 'modelViewMatrix')
  const traveling = gl.getUniformLocation(program, 'traveling')
  const focal = gl.getUniformLocation(program, 'focal')
  const pixelRatio = gl.getUniformLocation(program, 'pixelRatio')
  let compact: boolean | undefined
  let inner = 0, outer = 0, dust = 0

  function resize() {
    const w = Math.max(canvas.clientWidth, 1)
    const h = Math.max(canvas.clientHeight, 1)
    // Bound fill cost on very large and high-density screens.
    const scale = Math.min(1, Math.sqrt(2_073_600 / (w * h)))
    const width = Math.round(w * scale)
    const height = Math.round(h * scale)
    if (compact !== undefined && canvas.width === width && canvas.height === height) return
    canvas.width = width
    canvas.height = height
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(focal, Math.sqrt(3) * h / w, Math.sqrt(3))
    gl.uniform1f(pixelRatio, scale)
    if (compact === (w < 768)) return
    compact = w < 768
    inner = compact ? 900 : 2200
    outer = compact ? 450 : 1200
    dust = compact ? 340 : 800
    gl.bufferData(gl.ARRAY_BUFFER, starData(inner, outer, dust, compact), gl.STATIC_DRAW)
  }

  let x = 0, y = 0, targetX = 0, targetY = 0
  function move(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return
    targetX = .15 * (event.clientX / innerWidth - .5)
    targetY = .09 * (.5 - event.clientY / innerHeight)
  }

  // Reuse one column-major view matrix across the three draws.
  const view = new Float32Array(16)
  view[14] = -2.4
  view[15] = 1
  function draw(first: number, count: number, yaw: number, pitch = 0, roll = 0, rise = 0) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw)
    const cx = Math.cos(pitch), sx = Math.sin(pitch)
    const cz = Math.cos(roll), sz = Math.sin(roll)
    view[0] = cz * cy - sz * sx * sy
    view[1] = sz * cy + cz * sx * sy
    view[2] = -cx * sy
    view[4] = -sz * cx
    view[5] = cz * cx
    view[6] = sx
    view[8] = cz * sy + sz * sx * cy
    view[9] = sz * sy - cz * sx * cy
    view[10] = cx * cy
    view[12] = -x - rise * sz
    view[13] = -y + rise * cz
    gl.uniformMatrix4fv(matrix, false, view)
    gl.drawArrays(gl.POINTS, first, count)
  }

  const interval = 1000 / (matchMedia('(pointer: coarse)').matches ? 30 : 60)
  let frame = 0, previous = 0, next = 0, t = 0
  function render(now: number) {
    frame = requestAnimationFrame(render)
    if (now + .5 < next) return
    next = Math.max(next + interval, now + interval * .5)
    const dt = Math.min((now - previous) / 1000, .1)
    previous = now
    t += dt
    const blend = 1 - Math.exp(-3 * dt)
    x += (.16 * Math.sin(t * .24) + targetX - x) * blend
    y += (.09 * Math.sin(t * .35) + targetY - y) * blend
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(time, t)
    gl.uniform1i(traveling, 0)
    draw(0, inner, t * .02, t * .008, Math.PI / 5, .05 * Math.sin(t * .15))
    draw(inner, outer, -t * .012)
    gl.uniform1i(traveling, 1)
    draw(inner + outer, dust, 0)
  }

  resize()
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  canvas.addEventListener('webglcontextlost', fallback)
  window.addEventListener('pointermove', move, { passive: true })
  frame = requestAnimationFrame(render)
  return () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    canvas.removeEventListener('webglcontextlost', fallback)
    window.removeEventListener('pointermove', move)
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
  }
}

export default function Galaxy({ fallback }: { fallback: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    // Show the sky immediately and leave hydration and early input ahead of GPU setup.
    let stop: (() => void) | void
    const start = () => { stop = startSky(canvas, fallback) }
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(start, { timeout: 1200 })
      return () => {
        window.cancelIdleCallback(id)
        stop?.()
      }
    }
    const timer = window.setTimeout(start, 250)
    return () => {
      window.clearTimeout(timer)
      stop?.()
    }
  }, [fallback])
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />
}
