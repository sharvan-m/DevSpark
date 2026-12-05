import { useEffect, useRef } from 'react'

const VERTEX_SHADER = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform sampler2D uDayTex;
uniform sampler2D uNightTex;

out vec4 fragColor;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(hash(i + vec3(0, 0, 0)), hash(i + vec3(1, 0, 0)), f.x),
      mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x),
      f.y
    ),
    mix(
      mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x),
      mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x),
      f.y
    ),
    f.z
  );
}

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

vec3 acesToneMap(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);

  vec3 ro = vec3(0.0, 0.0, 2.35);
  vec3 rd = normalize(vec3(uv, -1.62));

  float aspect = uResolution.x / max(uResolution.y, 1.0);
  float radius = aspect > 1.2 ? 1.54 : 1.18;
  vec3 center = vec3(0.0, -radius * 0.90, 0.0);

  vec3 oc = ro - center;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - radius * radius;
  float disc = b * b - c;

  // Subtle, realistic deep-space starfield
  vec3 starDir = normalize(vec3(uv * 1.1, -1.0));
  starDir.xz = rot2(uTime * 0.0014) * starDir.xz;
  float sg1 = noise(starDir * 230.0);
  float sg2 = noise(starDir * 460.0 + 7.3);
  float stars = pow(clamp((sg1 - 0.875) / 0.125, 0.0, 1.0), 5.0) * 0.55
              + pow(clamp((sg2 - 0.895) / 0.105, 0.0, 1.0), 5.5) * 0.35;
  float twinkle = 0.86 + 0.14 * sin(uTime * 1.0 + sg1 * 50.0);
  vec3 skyCol = vec3(0.001, 0.002, 0.006) + vec3(0.78, 0.87, 1.0) * stars * twinkle;

  // Restrained atmospheric limb glow + focused 1 o'clock horizon glint
  float closestDist = length(cross(rd, oc));
  float limbDist = max(closestDist - radius, 0.0);
  float tightHalo = exp(-limbDist * 42.0) * 0.55;
  float midHalo = exp(-limbDist * 16.0) * 0.24;
  float softHalo = exp(-limbDist * 5.0) * 0.10;

  vec2 flarePos = aspect > 1.2 ? vec2(0.24, 0.088) : vec2(0.16, 0.072);
  float dFlare = length(uv - flarePos);
  float sunFlare = (exp(-dFlare * 22.0) * 0.65 + exp(-dFlare * 6.5) * 0.14) * smoothstep(0.22, 0.0, limbDist);

  // Sun positioned behind upper-right limb for realistic crescent illumination
  vec3 sunDir = normalize(vec3(0.52, 0.40, -0.56));
  skyCol += vec3(0.14, 0.45, 0.95) * (tightHalo + midHalo) + vec3(0.04, 0.20, 0.65) * softHalo;
  skyCol += vec3(0.70, 0.88, 1.0) * sunFlare;

  if (disc > 0.0) {
    float t = -b - sqrt(disc);
    vec3 hit = ro + rd * t;
    vec3 n = normalize(hit - center);
    vec3 v = -rd;

    // Tilt toward northern hemisphere (~36 deg N) & rotate infinitely starting over East Asia / Japan
    vec3 p = n;
    p.yz = rot2(-0.56) * p.yz;
    p.xz = rot2(0.82 + uTime * 0.009) * p.xz;

    float lon = atan(p.z, p.x);
    float lat = asin(clamp(p.y, -1.0, 1.0));
    vec2 earthUV = vec2(lon / 6.2831853 + 0.5, 0.5 - lat / 3.14159265);

    vec3 dayTex = texture(uDayTex, earthUV).rgb;
    vec3 nightTex = texture(uNightTex, earthUV).rgb;

    float rawNdl = dot(n, sunDir);
    float dayFactor = smoothstep(-0.08, 0.48, rawNdl);
    float nightMask = 1.0 - smoothstep(-0.04, 0.30, rawNdl);

    float ndv = max(dot(n, v), 0.0);
    float fresnel = pow(1.0 - ndv, 4.8);
    float crispRim = pow(1.0 - ndv, 20.0);

    // Day side: real NASA Blue Marble graded into deep atmospheric cobalt-cyan (controlled brightness)
    float lum = dot(dayTex, vec3(0.299, 0.587, 0.114));
    vec3 cobaltDay = mix(dayTex * vec3(0.24, 0.48, 0.92), vec3(0.18, 0.48, 0.92) * (0.45 + 0.85 * lum), 0.45);
    vec3 dayCol = cobaltDay * (0.14 + 0.72 * pow(dayFactor, 1.1));

    // Night side: deep moody space-navy base + real NASA Black Marble city lights
    vec3 nightBase = vec3(0.004, 0.010, 0.028) + dayTex * vec3(0.012, 0.026, 0.060);
    vec3 cleanCities = max(nightTex - vec3(0.055), vec3(0.0));
    vec3 cityLights = pow(cleanCities, vec3(1.25)) * vec3(1.15, 0.98, 0.78) * 1.15;

    vec3 surfCol = mix(nightBase, dayCol, dayFactor);
    surfCol += cityLights * nightMask;

    // Restrained atmospheric Fresnel + razor-thin luminous rim + upper-right horizon glint
    surfCol += vec3(0.08, 0.36, 0.88) * fresnel * (0.48 + 0.40 * dayFactor);
    surfCol += vec3(0.62, 0.86, 1.0) * crispRim * (0.55 + 0.55 * dayFactor);
    surfCol += vec3(0.75, 0.90, 1.0) * sunFlare * 0.42;

    fragColor = vec4(acesToneMap(surfCol), 1.0);
  } else {
    fragColor = vec4(acesToneMap(skyCol), 1.0);
  }
}
`

function loadTexture(gl: WebGL2RenderingContext, url: string): Promise<WebGLTexture | null> {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const tex = gl.createTexture()
      if (!tex) {
        resolve(null)
        return
      }
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.generateMipmap(gl.TEXTURE_2D)
      resolve(tex)
    }
    img.onerror = () => resolve(null)
    img.src = url
  })
}

function createShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export default function GlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl2', {
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    })
    if (!gl) return

    const vs = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    if (!vs || !fs) return

    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return

    let cancelled = false
    let rafId = 0
    let dayTex: WebGLTexture | null = null
    let nightTex: WebGLTexture | null = null

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      const width = Math.floor(canvas.clientWidth * dpr)
      const height = Math.floor(canvas.clientHeight * dpr)
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    resize()
    window.addEventListener('resize', resize)

    const quadBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    const posLoc = gl.getAttribLocation(program, 'aPosition')
    const resLoc = gl.getUniformLocation(program, 'uResolution')
    const timeLoc = gl.getUniformLocation(program, 'uTime')
    const dayLoc = gl.getUniformLocation(program, 'uDayTex')
    const nightLoc = gl.getUniformLocation(program, 'uNightTex')

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    Promise.all([
      loadTexture(gl, `${import.meta.env.BASE_URL}textures/earth-day.jpg`),
      loadTexture(gl, `${import.meta.env.BASE_URL}textures/earth-night.jpg`),
    ]).then(([dTex, nTex]) => {
      if (cancelled || !dTex || !nTex) return
      dayTex = dTex
      nightTex = nTex

      const start = performance.now()
      const render = (now: number) => {
        if (cancelled) return
        const elapsed = prefersReducedMotion ? 0.0 : (now - start) * 0.001
        gl.useProgram(program)

        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, dayTex)
        gl.uniform1i(dayLoc, 0)

        gl.activeTexture(gl.TEXTURE1)
        gl.bindTexture(gl.TEXTURE_2D, nightTex)
        gl.uniform1i(nightLoc, 1)

        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer)
        gl.enableVertexAttribArray(posLoc)
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)
        gl.uniform2f(resLoc, canvas.width, canvas.height)
        gl.uniform1f(timeLoc, elapsed)
        gl.drawArrays(gl.TRIANGLES, 0, 6)

        if (!prefersReducedMotion) {
          rafId = requestAnimationFrame(render)
        }
      }

      rafId = requestAnimationFrame(render)
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      if (dayTex) gl.deleteTexture(dayTex)
      if (nightTex) gl.deleteTexture(nightTex)
      gl.deleteBuffer(quadBuffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
