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
uniform sampler2D uEarthTex;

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

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.07 + vec3(11.3, 7.1, 5.9);
    a *= 0.5;
  }
  return v;
}

float ridgedFbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    float n = 1.0 - abs(noise(p) * 2.0 - 1.0);
    v += a * n * n;
    p = p * 2.15 + vec3(5.2, 9.4, 3.1);
    a *= 0.5;
  }
  return v;
}

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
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

  // Crisp deep-space starfield
  vec3 starDir = normalize(vec3(uv * 1.1, -1.0));
  starDir.xz = rot2(uTime * 0.0018) * starDir.xz;
  float sg1 = noise(starDir * 220.0);
  float sg2 = noise(starDir * 440.0 + 7.3);
  float stars = pow(clamp((sg1 - 0.86) / 0.14, 0.0, 1.0), 4.5) * 0.9
              + pow(clamp((sg2 - 0.885) / 0.115, 0.0, 1.0), 5.0) * 0.6;
  float twinkle = 0.84 + 0.16 * sin(uTime * 1.1 + sg1 * 55.0);
  vec3 skyCol = vec3(0.001, 0.003, 0.008) + vec3(0.84, 0.91, 1.0) * stars * twinkle;

  // Atmospheric outer limb halo + focused 1 o'clock sun flare
  float closestDist = length(cross(rd, oc));
  float limbDist = max(closestDist - radius, 0.0);
  float tightHalo = exp(-limbDist * 32.0);
  float midHalo = exp(-limbDist * 13.0);
  float softHalo = exp(-limbDist * 4.5) * 0.38;

  vec2 flarePos = aspect > 1.2 ? vec2(0.27, 0.075) : vec2(0.18, 0.06);
  float dFlare = length(uv - flarePos);
  float sunFlare = exp(-dFlare * 15.0) * 1.15 + exp(-dFlare * 4.5) * 0.30;

  vec3 sunDir = normalize(vec3(0.56, 0.44, -0.42));
  skyCol += vec3(0.22, 0.60, 1.0) * (tightHalo * 1.1 + midHalo * 0.65);
  skyCol += vec3(0.06, 0.32, 0.88) * softHalo;
  skyCol += vec3(0.82, 0.94, 1.0) * sunFlare * smoothstep(0.32, 0.0, limbDist);

  if (disc > 0.0) {
    float t = -b - sqrt(disc);
    vec3 hit = ro + rd * t;
    vec3 n = normalize(hit - center);
    vec3 v = -rd;

    // Slow majestic infinite rotation starting over East Asia / Japan
    vec3 p = n;
    p.yz = rot2(0.46) * p.yz;
    p.xz = rot2(-2.22 + uTime * 0.011) * p.xz;

    float lon = atan(p.z, p.x);
    float lat = asin(clamp(p.y, -1.0, 1.0));
    vec2 earthUV = vec2(lon / 6.2831853 + 0.5, 0.5 - lat / 3.14159265);

    vec3 earthData = texture(uEarthTex, earthUV).rgb;
    float landMask = smoothstep(0.35, 0.65, earthData.r);
    float coastGlow = earthData.g;

    // Multi-scale terrain relief + bump normal
    float terrain = ridgedFbm(p * 14.0);
    float fineDetail = fbm(p * 36.0);
    float height = landMask * (0.35 + 0.65 * terrain) * (0.7 + 0.3 * fineDetail);
    vec3 bumpN = normalize(n + 0.14 * vec3(dFdx(height), dFdy(height), 0.0));

    // Subtle drifting high-altitude clouds
    vec3 pCloud = p;
    pCloud.xz = rot2(uTime * 0.005) * pCloud.xz;
    float cNoise = fbm(pCloud * 7.5 + vec3(fbm(pCloud * 3.5)));
    float clouds = smoothstep(0.54, 0.80, cNoise) * 0.38;

    // Terminator lighting from behind-upper-right
    float ndl = max(dot(bumpN, sunDir), 0.0);
    float rawNdl = max(dot(n, sunDir), 0.0);
    float dayFactor = smoothstep(0.0, 0.58, rawNdl);
    float sunLit = smoothstep(0.02, 0.55, ndl);

    float ndv = max(dot(n, v), 0.0);
    float fresnel = pow(1.0 - ndv, 4.4);
    float crispRim = pow(1.0 - ndv, 14.0);

    // Deep midnight ocean -> rich cobalt -> sunlit azure
    vec3 nightOcean = vec3(0.004, 0.012, 0.038);
    vec3 dayOcean = vec3(0.06, 0.38, 0.86);
    vec3 oceanCol = mix(nightOcean, dayOcean, pow(dayFactor, 0.85));

    // Ocean specular sheen near terminator
    vec3 hVec = normalize(sunDir + v);
    float oceanSpec = pow(max(dot(n, hVec), 0.0), 36.0) * (1.0 - landMask) * 0.35;
    oceanCol += vec3(0.45, 0.78, 1.0) * oceanSpec * dayFactor;

    // Landmass: dark silhouette on night side -> icy blue-white terrain on day side
    vec3 nightLand = vec3(0.006, 0.016, 0.042) + vec3(0.008, 0.016, 0.032) * terrain;
    vec3 dayLand = mix(vec3(0.16, 0.50, 0.90), vec3(0.68, 0.88, 1.0), terrain * 0.75 + fineDetail * 0.25);
    vec3 landCol = mix(nightLand, dayLand, pow(sunLit, 0.88));

    vec3 surfCol = mix(oceanCol, landCol, landMask);

    // Atmospheric haze scattering across sunlit hemisphere
    surfCol = mix(surfCol, vec3(0.32, 0.68, 1.0), dayFactor * 0.18);

    // Cloud wisps
    surfCol = mix(surfCol, vec3(0.82, 0.93, 1.0) * (0.08 + 0.92 * dayFactor), clouds * (0.25 + 0.75 * dayFactor));

    // NASA Black Marble style city-light networks & coastal clusters on night side
    float nightMask = 1.0 - smoothstep(0.0, 0.28, rawNdl);
    float roadNet = pow(1.0 - abs(noise(p * 42.0) * 2.0 - 1.0), 5.0);
    float urbanHub = smoothstep(0.48, 0.78, fbm(p * 18.0));
    float sparkFine = pow(noise(p * 240.0), 4.2);
    float sparkMicro = pow(noise(p * 460.0 + 3.7), 4.8);
    float cityDensity = coastGlow * 1.65 + landMask * urbanHub * 0.55;
    float cityGlow = (roadNet * 0.45 + sparkFine * 1.1 + sparkMicro * 1.35) * cityDensity;
    vec3 cityCol = mix(vec3(1.0, 0.78, 0.46), vec3(0.85, 0.92, 1.0), noise(p * 45.0));
    surfCol += cityCol * cityGlow * nightMask * 2.1;

    // Atmospheric blue Rayleigh rim + razor-sharp white-blue horizon line + sun flare
    surfCol += vec3(0.14, 0.54, 1.0) * fresnel * (1.1 + 0.55 * dayFactor);
    surfCol += vec3(0.84, 0.95, 1.0) * crispRim * (1.15 + 0.65 * dayFactor);
    surfCol += vec3(0.90, 0.97, 1.0) * sunFlare * 0.65;

    fragColor = vec4(surfCol, 1.0);
  } else {
    fragColor = vec4(skyCol, 1.0);
  }
}
`

interface GeoPolygon {
  type: string
  coordinates: number[][][] | number[][][][]
}

interface GeoFeature {
  geometry?: GeoPolygon
  coordinates?: number[][][] | number[][][][]
  type?: string
}

interface GeoCollection {
  type: string
  features?: GeoFeature[]
}

function buildEarthTextureCanvas(
  landAtlas: unknown,
  featureFn: (topology: unknown, object: unknown) => GeoCollection
): HTMLCanvasElement {
  const width = 2048
  const height = 1024
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, width, height)

  const atlas = landAtlas as { objects: { land: unknown } }
  const landGeo = featureFn(atlas, atlas.objects.land)

  const projectX = (lon: number) => ((lon + 180) / 360) * width
  const projectY = (lat: number) => ((90 - lat) / 180) * height

  const traceRing = (ring: number[][]) => {
    for (let i = 0; i < ring.length; i++) {
      const [lon, lat] = ring[i]
      const x = projectX(lon)
      const y = projectY(lat)
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()
  }

  const drawLandPath = () => {
    ctx.beginPath()
    const geometries: GeoFeature[] =
      landGeo.type === 'FeatureCollection' && landGeo.features
        ? landGeo.features
        : [landGeo as GeoFeature]
    for (const feat of geometries) {
      const geom = (feat.geometry || feat) as GeoPolygon
      if (geom.type === 'Polygon') {
        for (const ring of geom.coordinates as number[][][]) traceRing(ring)
      } else if (geom.type === 'MultiPolygon') {
        for (const poly of geom.coordinates as number[][][][]) {
          for (const ring of poly) traceRing(ring)
        }
      }
    }
  }

  // Green channel: coastal urban belt density
  drawLandPath()
  ctx.save()
  ctx.filter = 'blur(4px)'
  ctx.strokeStyle = '#00ff00'
  ctx.lineWidth = 5
  ctx.stroke()
  ctx.restore()

  // Red channel: crisp land mask
  drawLandPath()
  ctx.fillStyle = '#ff0000'
  ctx.globalCompositeOperation = 'lighter'
  ctx.fill()
  ctx.globalCompositeOperation = 'source-over'

  return canvas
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
    let earthTex: WebGLTexture | null = null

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
    const texLoc = gl.getUniformLocation(program, 'uEarthTex')

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    Promise.all([
      import('world-atlas/land-50m.json'),
      import('topojson-client'),
    ]).then(([atlasMod, topoMod]) => {
      if (cancelled) return
      const earthCanvas = buildEarthTextureCanvas(
        atlasMod.default || atlasMod,
        topoMod.feature as unknown as (t: unknown, o: unknown) => GeoCollection
      )
      earthTex = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, earthTex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, earthCanvas)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.generateMipmap(gl.TEXTURE_2D)

      const start = performance.now()
      const render = (now: number) => {
        if (cancelled) return
        const elapsed = prefersReducedMotion ? 0.0 : (now - start) * 0.001
        gl.useProgram(program)
        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, earthTex)
        gl.uniform1i(texLoc, 0)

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
      if (earthTex) gl.deleteTexture(earthTex)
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
