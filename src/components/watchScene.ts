import {
  BoxGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
  type BufferGeometry,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export type Viewer = { draw: (degrees: number, finish: number) => void; dispose: () => void }
const rad = Math.PI / 180

// All parts are made locally. The model needs a new frame only on user input.
export function mountWatch(canvas: HTMLCanvasElement): Viewer {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setSize(768, 768, false)
  const scene = new Scene(),
    camera = new PerspectiveCamera(37, 1, 0.1, 50)
  camera.position.z = 6.35
  const env = new RoomEnvironment()
  const pmrem = new PMREMGenerator(renderer)
  const reflections = pmrem.fromScene(env, 0.04)
  scene.environment = reflections.texture
  env.dispose()
  pmrem.dispose()
  const key = new DirectionalLight(0xe1f4ff, 2.5)
  key.position.set(-3, 5, 4)
  const edge = new DirectionalLight(0x8cbcff, 3)
  edge.position.set(2, 2, -3)
  scene.add(key, edge, new HemisphereLight(0xe9f4ff, 0x435270, 0.6))
  const holder = new Group(),
    model = new Group()
  scene.add(holder)
  holder.add(model)
  holder.position.y = 0.16
  holder.rotation.z = -0.39
  holder.rotation.x = 0.13
  const material = (color: number, metalness: number, roughness: number) =>
    new MeshStandardMaterial({ color, metalness, roughness })
  const steel = material(0xdfe8f4, 1, 0.18)
  const caseMat = material(0xdde4f0, 0.95, 0.22)
  const strap = material(0x17263a, 0.14, 0.67)
  const dial = material(0x102134, 0.45, 0.38)
  const inset = material(0x050b14, 0.5, 0.27)
  const luminous = material(0xffffff, 0.4, 0.2)
  function part(geometry: BufferGeometry, m: MeshStandardMaterial, x: number, y: number, z: number) {
    const obj = new Mesh(geometry, m)
    obj.position.set(x, y, z)
    model.add(obj)
    return obj
  }
  function cylinder(r: number, h: number, z: number, m: MeshStandardMaterial) {
    const mesh = part(new CylinderGeometry(r, r, h, 100), m, 0, 0, z)
    mesh.rotation.x = Math.PI / 2
    return mesh
  }
  for (const sign of [-1, 1]) {
    part(new RoundedBoxGeometry(0.96, 2.7, 0.165, 3, 0.065), strap, 0, sign * 2.43, 0)
    for (const end of [-1, 1]) {
      const lug = part(
        new RoundedBoxGeometry(0.145, 0.6, 0.24, 3, 0.05),
        caseMat,
        end * 0.56,
        sign * 1.08,
        -0.02,
      )
      lug.rotation.x = -sign * 0.16
      part(new BoxGeometry(0.014, 2.28, 0.012), inset, end * 0.41, sign * 2.46, 0.082)
    }
  }
  cylinder(1.208, 0.32, 0, caseMat)
  cylinder(1.16, 0.04, -0.172, inset)
  cylinder(1.09, 0.04, -0.205, caseMat)
  part(new TorusGeometry(1.143, 0.075, 18, 96), caseMat, 0, 0, 0.15)
  part(new TorusGeometry(1.145, 0.051, 16, 100), steel, 0, 0, 0.193)
  cylinder(1.1, 0.024, 0.165, inset)
  cylinder(1.067, 0.018, 0.19, dial)
  const crown = part(new CylinderGeometry(0.115, 0.115, 0.145, 32), caseMat, 1.25, 0, 0)
  crown.rotation.z = Math.PI / 2
  for (let i = 0; i < 60; i++) {
    const a = i * 6 * rad,
      main = i % 5 === 0,
      len = main ? 0.16 : 0.045,
      r = 1.014 - len / 2
    const tick = part(
      new BoxGeometry(main ? 0.036 : 0.011, len, 0.02),
      main ? steel : luminous,
      Math.sin(a) * r,
      Math.cos(a) * r,
      0.214,
    )
    tick.rotation.z = -a
  }
  for (const [length, angle, z, width] of [
    [0.58, -55, 0.24, 0.058],
    [0.89, 61, 0.27, 0.043],
    [0.95, 166, 0.295, 0.012],
  ]) {
    const a = angle * rad
    const hand = part(
      new BoxGeometry(width, length, 0.023),
      luminous,
      (Math.sin(a) * length) / 2,
      (Math.cos(a) * length) / 2,
      z,
    )
    hand.rotation.z = -a
  }
  cylinder(0.06, 0.085, 0.276, steel)
  const label = document.createElement('canvas')
  label.width = 512
  label.height = 128
  const ctx = label.getContext('2d')!
  ctx.textAlign = 'center'
  ctx.fillStyle = 'white'
  ctx.font = '64px sans-serif'
  ctx.fillText('N O V A', 256, 83)
  const texture = new CanvasTexture(label)
  texture.colorSpace = SRGBColorSpace
  const ink = new MeshStandardMaterial({ map: texture, transparent: true, roughness: 0.65 })
  part(new BoxGeometry(0.88, 0.22, 0.001), ink, 0, 0.43, 0.207)
  return {
    draw(degrees, finish) {
      model.rotation.y = degrees * rad
      caseMat.color.copy(new Color([0xe5edf9, 0x434752, 0x5288bd][finish]))
      dial.color.setHex([0x122035, 0x090b12, 0x0d4c8e][finish])
      strap.color.setHex([0x142338, 0x101011, 0x153966][finish])
      renderer.render(scene, camera)
    },
    dispose() {
      model.traverse((obj) => {
        if (obj instanceof Mesh) obj.geometry.dispose()
      })
      for (const m of [steel, caseMat, strap, dial, inset, luminous, ink]) m.dispose()
      texture.dispose()
      reflections.dispose()
      renderer.dispose()
    },
  }
}
