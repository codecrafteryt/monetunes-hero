import landMap from '../assets/land.png'
import markImage from '../assets/monetunes-mark-white.png'
import { toSphere } from './math'
import { fragment, vertex } from './shaders'
import { societies } from './societies'

const LAND = 0
const CORE = 1
const ROYALTY = 2
const SCANNER = 3

// Dots are spread over the whole sphere first. About a quarter land on land.
const SPHERE_DOTS = 30000
const CORE_DOTS = 2600
const ROYALTIES_PER_SOCIETY = 34
const SCANNER_DOTS = 900

// Compared with the globe.
const MARK_SIZE = 0.74

const FLOATS = { home: 4, mark: 3, seed: 2 }
const STRIDE = 9

export type Uniforms = {
  time: number
  spin: number
  tilt: number
  size: number
  formed: number
  morph: number
  level: number
  lit: number
}

export type Scene = {
  draw: (uniforms: Uniforms, pointer: [number, number]) => void
  dispose: () => void
}

// Resolves to null when the browser has no WebGL.
export async function createScene(canvas: HTMLCanvasElement, signal: AbortSignal): Promise<Scene | null> {
  const gl = canvas.getContext('webgl', { antialias: false })
  if (!gl) return null

  const [land, mark] = await Promise.all([readPixels(landMap), readPixels(markImage)])
  if (signal.aborted) return null
  const particles = createParticles(land, mark)

  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, particles, gl.STATIC_DRAW)
  let offset = 0
  for (const [name, length] of Object.entries(FLOATS)) {
    const location = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, length, gl.FLOAT, false, STRIDE * 4, offset * 4)
    offset += length
  }

  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const locations = new Map<string, WebGLUniformLocation | null>()
  const locate = (name: string) => {
    if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name))
    return locations.get(name)!
  }

  return {
    draw(uniforms, pointer) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clear(gl.COLOR_BUFFER_BIT)
      for (const [name, value] of Object.entries(uniforms)) gl.uniform1f(locate(name), value)
      gl.uniform2f(locate('pointer'), ...pointer)
      gl.drawArrays(gl.POINTS, 0, particles.length / STRIDE)
    },
    dispose() {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}

function createParticles(land: ImageData, mark: ImageData) {
  const data: number[] = []
  const markPixels = opaquePixels(mark)

  const add = (kind: number, x: number, y: number, z: number, seed = Math.random()) => {
    const [px, py] = markPixels[Math.floor(Math.random() * markPixels.length)]
    const markX = ((px + Math.random()) / mark.width) * 2 - 1
    const markY = 1 - ((py + Math.random()) / mark.height) * 2
    data.push(x, y, z, kind, markX * MARK_SIZE, markY * MARK_SIZE, (Math.random() - 0.5) * 0.16, seed, Math.random())
  }

  // A golden-angle spiral spaces the dots evenly, with no bunching at the poles.
  const goldenAngle = 180 * (3 - Math.sqrt(5))
  for (let i = 0; i < SPHERE_DOTS; i++) {
    const latitude = (Math.asin(1 - (2 * (i + 0.5)) / SPHERE_DOTS) * 180) / Math.PI
    const longitude = ((i * goldenAngle) % 360) - 180
    if (latitude > -60 && isLand(land, latitude, longitude)) add(LAND, ...toSphere(latitude, longitude))
  }

  for (let i = 0; i < CORE_DOTS; i++) add(CORE, ...toSphere(Math.random() * 180 - 90, Math.random() * 360))

  for (const { at } of societies) {
    for (let i = 0; i < ROYALTIES_PER_SOCIETY; i++) add(ROYALTY, ...at, i / ROYALTIES_PER_SOCIETY)
  }

  for (let i = 0; i < SCANNER_DOTS; i++) add(SCANNER, ...toSphere(0, (i / SCANNER_DOTS) * 360))

  return new Float32Array(data)
}

function isLand({ data, width, height }: ImageData, latitude: number, longitude: number) {
  const x = Math.floor(((longitude + 180) / 360) * width)
  const y = Math.floor(((90 - latitude) / 180) * height)
  return data[(y * width + x) * 4] > 128
}

function opaquePixels({ data, width, height }: ImageData) {
  const pixels: [number, number][] = []
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) if (data[(y * width + x) * 4 + 3] > 128) pixels.push([x, y])
  }
  return pixels
}

async function readPixels(src: string) {
  const image = new Image()
  image.src = src
  await image.decode()
  const context = new OffscreenCanvas(image.width, image.height).getContext('2d')!
  context.drawImage(image, 0, 0)
  return context.getImageData(0, 0, image.width, image.height)
}
