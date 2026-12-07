import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { greyCells, lilacCells, limeCells, type Cell } from '../content/blocks'

interface Block {
  x: number
  y: number
  z: number
  depth: number
  color: string
  /** Order in the fly-in and phase of the idle float. */
  order: number
}

function buildBlocks(): Block[] {
  const make = (cells: Cell[], color: string, depth: number, lift: number) =>
    cells.map(([c, r]) => ({ x: c - 4.5, y: 3 - r, z: depth / 2 + lift, depth, color }))
  return [
    ...make(greyCells, '#E6E5EF', 0.45, 0),
    ...make(limeCells, '#BDF71C', 1.1, 0.25),
    ...make(lilacCells, '#8F86FF', 0.85, 0.15),
  ].map((block, order) => ({ ...block, order }))
}

/** Soft studio reflections generated in code, so no image has to be downloaded. */
function Studio() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = texture
    // Kept low: strong reflections would wash the brand colours out
    scene.environmentIntensity = 0.22
    return () => {
      scene.environment = null
      texture.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])
  return null
}

function Cube({ block, animate }: { block: Block; animate: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
  const start = useRef<number | null>(null)
  const geometry = useMemo(() => new RoundedBoxGeometry(0.98, 0.98, block.depth, 5, 0.2), [block.depth])

  useFrame(({ clock }) => {
    const mesh = ref.current
    if (!mesh || !animate) return
    if (start.current === null) start.current = clock.elapsedTime
    const t = Math.min(1, Math.max(0, (clock.elapsedTime - start.current - block.order * 0.028) / 1.1))
    // Ease out with a slight overshoot as each block lands
    const eased = 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2)
    const float = Math.sin(clock.elapsedTime * 1.1 + block.order * 0.55) * 0.07
    mesh.position.z = block.z + (1 - eased) * 9 + float * t
    mesh.scale.setScalar(Math.max(0.001, eased))
    mesh.rotation.x = (1 - eased) * 1.6
  })

  return (
    <mesh ref={ref} geometry={geometry} position={[block.x, block.y, block.z]} castShadow receiveShadow>
      <meshPhysicalMaterial
        color={block.color}
        roughness={0.38}
        metalness={0.05}
        clearcoat={0.6}
        clearcoatRoughness={0.2}
      />
    </mesh>
  )
}

/** A few free-floating glossy shapes for extra depth. */
function Orbiters({ animate }: { animate: boolean }) {
  const ring = useRef<THREE.Mesh>(null)
  const ball = useRef<THREE.Mesh>(null)
  const gem = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!animate) return
    const t = clock.elapsedTime
    if (ring.current) {
      ring.current.rotation.set(t * 0.35, t * 0.5, 0)
      ring.current.position.z = 2.4 + Math.sin(t * 0.8) * 0.35
    }
    if (ball.current) ball.current.position.z = 1.9 + Math.sin(t * 1.05 + 2) * 0.45
    if (gem.current) {
      gem.current.rotation.set(t * 0.6, t * 0.4, t * 0.2)
      gem.current.position.z = 2.2 + Math.cos(t * 0.9) * 0.35
    }
  })

  return (
    <>
      <mesh ref={ring} position={[3.4, 2.1, 2.4]} castShadow>
        <torusGeometry args={[0.62, 0.22, 32, 80]} />
        <meshPhysicalMaterial color="#7D39EB" roughness={0.12} metalness={0.35} clearcoat={1} />
      </mesh>
      <mesh ref={ball} position={[-3.9, -2.2, 1.9]} castShadow>
        <sphereGeometry args={[0.52, 48, 48]} />
        <meshPhysicalMaterial color="#C6FF33" roughness={0.08} metalness={0.15} clearcoat={1} />
      </mesh>
      <mesh ref={gem} position={[-3.4, 2.6, 2.2]} castShadow>
        <icosahedronGeometry args={[0.5, 0]} />
        <meshPhysicalMaterial color="#111111" roughness={0.1} metalness={0.7} clearcoat={1} flatShading />
      </mesh>
    </>
  )
}

function Composition({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const blocks = useMemo(buildBlocks, [])
  const width = useThree((state) => state.size.width)
  // On wide screens the canvas covers the whole hero, so the blocks sit to the right of the text
  const wide = width >= 1000
  const scale = wide ? 0.86 : Math.min(0.86, Math.max(0.46, width / 760))
  const shift = wide ? 3.9 : 0

  // Follow the pointer anywhere on the page, not only over the canvas
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((_, delta) => {
    const g = group.current
    if (!g || !animate) return
    const k = 1 - Math.pow(0.002, delta)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -0.72 + pointer.current.y * 0.2, k)
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, pointer.current.x * 0.28, k)
  })

  return (
    <group ref={group} rotation={[-0.72, 0, 0.42]} position={[shift, 0, 0]} scale={scale}>
      {blocks.map((block) => (
        <Cube key={block.order} block={block} animate={animate} />
      ))}
      <Orbiters animate={animate} />
      {/* Catches the soft shadow under the blocks */}
      <mesh position={[0, 0, -0.35]} receiveShadow>
        <planeGeometry args={[26, 22]} />
        <shadowMaterial opacity={0.13} />
      </mesh>
    </group>
  )
}

export default function HeroScene({ active, animate }: { active: boolean; animate: boolean }) {
  return (
    <Canvas
      // No filmic tone mapping, so the brand colours stay at full strength
      flat
      shadows="soft"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 20], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={!animate ? 'demand' : active ? 'always' : 'never'}
    >
      <Studio />
      <ambientLight intensity={1.35} />
      <directionalLight
        position={[-5, 8, 12]}
        intensity={1.6}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-radius={6}
      />
      <directionalLight position={[8, -4, 6]} intensity={0.5} color="#B9B6FF" />
      <Composition animate={animate} />
    </Canvas>
  )
}
