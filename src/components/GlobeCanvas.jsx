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
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.05 + vec3(11.3, 7.1, 5.9);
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

  // Camera & massive Earth horizon rising from bottom-center
  vec3 ro = vec3(0.0, 0.0, 2.35);
  vec3 rd = normalize(vec3(uv, -1.68));

  float aspect = uResolution.x / max(uResolution.y, 1.0);
  float radius = aspect > 1.2 ? 1.32 : 1.08;
  vec3 center = vec3(0.0, -radius * 0.94, 0.0);

  vec3 oc = ro - center;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - radius * radius;
  float disc = b * b - c;

  // Deep-space pinprick starfield
  vec3 starDir = normalize(vec3(uv * 1.15, -1.0));
  starDir.xz = rot2(uTime * 0.0025) * starDir.xz;
  float sg1 = noise(starDir * 210.0);
  float sg2 = noise(starDir * 420.0 + 7.3);
  float stars = pow(clamp((sg1 - 0.855) / 0.145, 0.0, 1.0), 4.5) * 0.85
              + pow(clamp((sg2 - 0.88) / 0.12, 0.0, 1.0), 5.0) * 0.55;
  float twinkle = 0.82 + 0.18 * sin(uTime * 1.3 + sg1 * 50.0);
  vec3 skyCol = vec3(0.002, 0.004, 0.01) + vec3(0.82, 0.9, 1.0) * stars * twinkle;

  // Outer atmospheric glow + upper-right sun-flare on the limb
  float closestDist = length(cross(rd, oc));
  float limbDist = max(closestDist - radius, 0.0);
  float outerHalo = exp(-limbDist * 18.0);
  float softHalo = exp(-limbDist * 5.5) * 0.35;

  // Sun-flare position on upper-right horizon
  vec2 flarePos = vec2(0.24, -0.02);
  float dFlare = length(uv - flarePos);
  float sunBurst = exp(-dFlare * 10.5) * 0.85 + exp(-dFlare * 3.5) * 0.22;

  vec3 sunDir = normalize(vec3(0.48, 0.62, 0.36));
  skyCol += vec3(0.12, 0.48, 1.0) * (outerHalo * 0.85 + softHalo);
  skyCol += vec3(0.75, 0.9, 1.0) * sunBurst * smoothstep(0.35, 0.0, limbDist);

  if (disc > 0.0) {
    float t = -b - sqrt(disc);
    vec3 hit = ro + rd * t;
    vec3 n = normalize(hit - center);
    vec3 v = -rd;

    // Tilt toward northern hemisphere & rotate infinitely around Y axis (starting near East Asia)
    vec3 p = n;
    p.yz = rot2(0.46) * p.yz;
    p.xz = rot2(-2.28 + uTime * 0.018) * p.xz;

    // Equirectangular UV lookup into real Earth coastline texture
    float lon = atan(p.z, p.x);
    float lat = asin(clamp(p.y, -1.0, 1.0));
    vec2 earthUV = vec2(lon / 6.2831853 + 0.5, 0.5 - lat / 3.14159265);

    vec3 earthData = texture(uEarthTex, earthUV).rgb;
    float landMask = earthData.r;
    float coastGlow = earthData.g;

    // Subtle terrain & cloud micro-detail
    float detail = fbm(p * 18.0);
    vec3 pCloud = p;
    pCloud.xz = rot2(uTime * 0.008) * pCloud.xz;
    float clouds = smoothstep(0.54, 0.82, fbm(pCloud * 6.5)) * 0.42;

    // Day/night terminator lighting from upper-right
    float ndl = max(dot(n, sunDir), 0.0);
    float dayFactor = smoothstep(0.02, 0.62, ndl);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 4.0);
    float crispRim = pow(1.0 - max(dot(n, v), 0.0), 9.0);

    // Deep midnight ocean vs bright sunlit azure ocean
    vec3 nightOcean = vec3(0.006, 0.018, 0.055);
    vec3 dayOcean = vec3(0.08, 0.42, 0.92);
    vec3 oceanCol = mix(nightOcean, dayOcean, pow(dayFactor, 0.85));

    // Dark night landmass vs bright icy-blue sunlit landmass
    vec3 nightLand = vec3(0.01, 0.022, 0.052) + vec3(0.012, 0.02, 0.04) * detail;
    vec3 dayLand = mix(vec3(0.18, 0.55, 0.96), vec3(0.58, 0.82, 1.0), detail);
    vec3 landCol = mix(nightLand, dayLand, pow(dayFactor, 0.9));

    vec3 surfCol = mix(oceanCol, landCol, landMask);

    // Subtle sunlit clouds
    surfCol = mix(surfCol, vec3(0.75, 0.9, 1.0) * (0.12 + 0.88 * dayFactor), clouds * (0.35 + 0.65 * dayFactor));

    // Real coastline & urban city lights on the night hemisphere
    float nightMask = 1.0 - smoothstep(0.0, 0.34, ndl);
    float sparkA = pow(noise(p * 145.0), 3.6);
    float sparkB = pow(noise(p * 310.0 + 4.1), 4.2);
    float citySpark = (sparkA * 0.9 + sparkB * 1.2) * (coastGlow * 1.45 + landMask * 0.32);
    vec3 cityCol = mix(vec3(1.0, 0.82, 0.5), vec3(0.75, 0.88, 1.0), noise(p * 32.0));
    surfCol += cityCol * citySpark * nightMask * 1.9;

    // Electric-blue atmospheric Fresnel & sharp bright white-blue limb
    surfCol += vec3(0.1, 0.48, 1.0) * fresnel * (0.85 + 0.6 * dayFactor);
    surfCol += vec3(0.78, 0.92, 1.0) * crispRim * (0.9 + 0.7 * dayFactor);
    surfCol += vec3(0.85, 0.95, 1.0) * sunBurst * 0.55;

    fragColor = vec4(surfCol, 1.0);
  } else {
    fragColor = vec4(skyCol, 1.0);
  }
}
`

function buildEarthTextureCanvas(landAtlas, feature) {
  const width = 2048
  const height = 1024
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, width, height)

  const landGeo = feature(landAtlas, landAtlas.objects.land)

  const projectX = (lon) => ((lon + 180) / 360) * width
  const projectY = (lat) => ((90 - lat) / 180) * height

  const traceRing = (ring) => {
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
    const geometries = landGeo.type === 'FeatureCollection' ? landGeo.features : [landGeo]
    for (const feat of geometries) {
      const geom = feat.geometry || feat
      if (geom.type === 'Polygon') {
        for (const ring of geom.coordinates) traceRing(ring)
      } else if (geom.type === 'MultiPolygon') {
        for (const poly of geom.coordinates) {
          for (const ring of poly) traceRing(ring)
        }
      }
    }
  }

  // Green channel = soft coastal city-density glow
  drawLandPath()
  ctx.save()
  ctx.filter = 'blur(5px)'
  ctx.strokeStyle = '#00ff00'
  ctx.lineWidth = 6
  ctx.stroke()
  ctx.restore()

  // Red channel = crisp real Earth land mask
  drawLandPath()
  ctx.fillStyle = '#ff0000'
  ctx.globalCompositeOperation = 'lighter'
  ctx.fill()
  ctx.globalCompositeOperation = 'source-over'

  return canvas
}

function createShader(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export default function GlobeCanvas() {
  const canvasRef = useRef(null)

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
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return

    let cancelled = false
    let rafId = 0
    let earthTex = null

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
      const earthCanvas = buildEarthTextureCanvas(atlasMod.default || atlasMod, topoMod.feature)
      earthTex = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, earthTex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, earthCanvas)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.generateMipmap(gl.TEXTURE_2D)

      const start = performance.now()
      const render = (now) => {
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
