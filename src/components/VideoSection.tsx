import { useEffect, useRef, useState } from 'react'
import { showcaseVideo } from '../content/video'

const IMAGE = '/wave-grey.jpg'

const VERTEX = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`

// The picture is pushed around by a few slow, overlapping sine waves, so it ripples like cloth.
const FRAGMENT = `
precision mediump float;
uniform sampler2D u_tex;
uniform float u_time;
uniform vec2 u_res;
uniform float u_aspect;
varying vec2 v_uv;

vec2 cover(vec2 uv) {
  float canvasAspect = u_res.x / u_res.y;
  vec2 s = vec2(1.0);
  if (canvasAspect > u_aspect) s.y = u_aspect / canvasAspect;
  else s.x = canvasAspect / u_aspect;
  return (uv - 0.5) * s + 0.5;
}

void main() {
  float t = u_time * 0.6;
  vec2 uv = (v_uv - 0.5) * 0.94 + 0.5; // sample a touch inside the picture so waves never reach its edge

  vec2 wave = vec2(
    sin(uv.y * 4.0 + t * 1.3 + sin(uv.x * 2.0 + t)),
    cos(uv.x * 3.2 - t + sin(uv.y * 2.6 + t * 0.7))
  ) * 0.022;

  vec3 colour = texture2D(u_tex, cover(uv + wave)).rgb;

  // A soft moving sheen along the folds, like light sliding over silk
  float fold = sin(uv.x * 5.0 + uv.y * 3.0 + t * 1.6);
  colour *= 0.965 + 0.05 * (fold * 0.5 + 0.5);

  gl_FragColor = vec4(colour, 1.0);
}`

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
}

/**
 * A 70vh window onto a picture that stays fixed to the viewport while the page scrolls past it.
 * The picture ripples slowly (WebGL); without WebGL, or with reduced motion, it is a still image.
 */
export default function VideoSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [still, setStill] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false })
    const vertex = gl && compile(gl, gl.VERTEX_SHADER, VERTEX)
    const fragment = gl && compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
    const program = gl && gl.createProgram()
    if (!gl || !vertex || !fragment || !program) {
      setStill(true)
      return
    }
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setStill(true)
      return
    }
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const pos = gl.getAttribLocation(program, 'a_pos')
    gl.enableVertexAttribArray(pos)
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(program, 'u_time')
    const uRes = gl.getUniformLocation(program, 'u_res')
    const uAspect = gl.getUniformLocation(program, 'u_aspect')

    let raf = 0
    let visible = false
    let ready = false
    let disposed = false
    const start = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(window.innerWidth * dpr)
      canvas.height = Math.round(window.innerHeight * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
    }

    const draw = (now: number) => {
      raf = 0
      if (!ready || disposed) return
      gl.uniform1f(uTime, reduceMotion ? 0 : (now - start) / 1000)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      if (visible && !reduceMotion) raf = requestAnimationFrame(draw)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }

    const image = new Image()
    image.decoding = 'async'
    image.onload = () => {
      if (disposed) return
      const texture = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.uniform1f(uAspect, image.naturalWidth / image.naturalHeight)
      gl.uniform1i(gl.getUniformLocation(program, 'u_tex'), 0)
      ready = true
      resize()
      kick()
    }
    image.onerror = () => setStill(true)
    image.src = IMAGE

    // Only animate while the section is on screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) kick()
      },
      { threshold: 0 },
    )
    observer.observe(section)

    const onResize = () => {
      resize()
      kick()
    }
    window.addEventListener('resize', onResize)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label={showcaseVideo.label}
      className="relative h-[70vh] min-h-[280px] bg-[#AEB9C4]"
      // The clip makes the fixed picture visible only inside this section
      style={{ clipPath: 'inset(0)' }}
    >
      {still ? (
        <img
          src={IMAGE}
          alt=""
          aria-hidden="true"
          width={2000}
          height={1125}
          className="fixed inset-0 h-screen w-full object-cover object-center"
        />
      ) : (
        <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 h-screen w-full" />
      )}
    </section>
  )
}
