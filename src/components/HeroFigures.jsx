import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, RoundedBox } from '@react-three/drei'
import { Vector3 } from 'three'

const palettes = {
  light: {
    cap: '#b7a8f4',
    books: ['#f28b86', '#f4c35d', '#70c8bf'],
    pages: '#fff5e3',
    globe: '#8bd5ee',
    orbit: '#a18af5',
    laptop: '#a9b5f5',
    screen: '#64d8f2',
    bulb: '#ffd36f',
    bulbBase: '#a18af5',
    glow: '#63eaff',
  },
  dark: {
    cap: '#927cff',
    books: ['#ff5f9e', '#b57cff', '#39dfcf'],
    pages: '#e8e4ff',
    globe: '#1cbdd5',
    orbit: '#ae83ff',
    laptop: '#7669ff',
    screen: '#14e8ff',
    bulb: '#ffd04d',
    bulbBase: '#b16cff',
    glow: '#16eaff',
  },
}

const desktopFigures = [
  { kind: 'cap', anchor: [0.4, 0.34], depth: 0.75, scale: 0.8, z: -0.8 },
  { kind: 'books', anchor: [0.44, 0.06], depth: 1.15, scale: 0.72, z: 0.6 },
  { kind: 'globe', anchor: [0.37, -0.22], depth: 0.85, scale: 0.82, z: -0.4 },
  { kind: 'laptop', anchor: [0.43, -0.36], depth: 1.2, scale: 0.72, z: 0.9 },
  { kind: 'bulb', anchor: [0.32, 0.35], depth: 0.65, scale: 0.72, z: -1.1 },
]

const mobileFigures = [
  { kind: 'globe', anchor: [0.36, 0.39], depth: 0.7, scale: 0.42, z: -0.4 },
  { kind: 'books', anchor: [-0.36, -0.37], depth: 0.8, scale: 0.38, z: 0.5 },
  { kind: 'bulb', anchor: [0.36, -0.39], depth: 0.65, scale: 0.38, z: -0.8 },
]

function GraduationCap({ color }) {
  return (
    <group rotation={[0.08, 0.12, -0.08]}>
      <RoundedBox args={[0.78, 0.25, 0.78]} radius={0.08} smoothness={3} position={[0, 0, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color={color} roughness={0.24} metalness={0.24} clearcoat={0.9} />
      </RoundedBox>
      <mesh position={[0, 0.2, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <boxGeometry args={[1.28, 0.1, 1.28]} />
        <meshPhysicalMaterial color={color} roughness={0.2} metalness={0.28} clearcoat={1} />
      </mesh>
      <mesh position={[0.55, 0.16, 0.55]}>
        <cylinderGeometry args={[0.012, 0.012, 0.42, 8]} />
        <meshStandardMaterial color="#f4c35d" metalness={0.6} />
      </mesh>
      <mesh position={[0.55, -0.05, 0.55]}>
        <sphereGeometry args={[0.075, 16, 12]} />
        <meshStandardMaterial color="#f4c35d" metalness={0.45} roughness={0.25} />
      </mesh>
    </group>
  )
}

function Book({ color, pages, y, angle }) {
  return (
    <group position={[0, y, 0]} rotation={[0, 0, angle]}>
      <RoundedBox args={[1.26, 0.25, 0.82]} radius={0.055} smoothness={3} castShadow receiveShadow>
        <meshPhysicalMaterial color={color} roughness={0.25} metalness={0.12} clearcoat={0.8} />
      </RoundedBox>
      <RoundedBox args={[1.12, 0.17, 0.74]} radius={0.035} smoothness={3} position={[0.015, 0, 0.045]}>
        <meshStandardMaterial color={pages} roughness={0.72} />
      </RoundedBox>
      <RoundedBox args={[0.12, 0.27, 0.84]} radius={0.035} smoothness={3} position={[-0.56, 0, 0]}>
        <meshPhysicalMaterial color={color} roughness={0.22} clearcoat={0.9} />
      </RoundedBox>
      <mesh position={[0.3, 0.13, 0.12]}>
        <boxGeometry args={[0.28, 0.012, 0.025]} />
        <meshStandardMaterial color={pages} metalness={0.2} />
      </mesh>
    </group>
  )
}

function BookStack({ colors }) {
  return (
    <group rotation={[0.08, -0.14, 0.04]}>
      <Book color={colors.books[0]} pages={colors.pages} y={-0.28} angle={0.035} />
      <Book color={colors.books[1]} pages={colors.pages} y={-0.02} angle={-0.045} />
      <Book color={colors.books[2]} pages={colors.pages} y={0.24} angle={0.025} />
    </group>
  )
}

function KnowledgeGlobe({ colors }) {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.48, 40, 32]} />
        <MeshDistortMaterial
          color={colors.globe}
          emissive={colors.globe}
          emissiveIntensity={0.18}
          roughness={0.18}
          metalness={0.18}
          clearcoat={1}
          distort={0.12}
          speed={1}
        />
      </mesh>
      <mesh rotation={[0.65, 0.35, 0.25]}>
        <torusGeometry args={[0.68, 0.025, 10, 64]} />
        <meshPhysicalMaterial color={colors.orbit} roughness={0.2} metalness={0.45} clearcoat={1} />
      </mesh>
      <mesh rotation={[1.2, -0.4, 0.8]}>
        <torusGeometry args={[0.6, 0.018, 8, 64]} />
        <meshStandardMaterial color={colors.glow} emissive={colors.glow} emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0.52, 0.37, 0.1]}>
        <sphereGeometry args={[0.065, 16, 12]} />
        <meshBasicMaterial color={colors.glow} />
      </mesh>
    </group>
  )
}

function Laptop({ colors }) {
  return (
    <group rotation={[0.08, -0.1, -0.08]}>
      <RoundedBox args={[1.42, 0.1, 0.94]} radius={0.055} smoothness={3} position={[0, -0.2, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color={colors.laptop} roughness={0.24} metalness={0.35} clearcoat={1} />
      </RoundedBox>
      <RoundedBox args={[1.26, 0.035, 0.72]} radius={0.025} smoothness={3} position={[0, -0.138, 0.015]}>
        <meshStandardMaterial color="#c9ccdc" roughness={0.48} metalness={0.22} />
      </RoundedBox>
      {Array.from({ length: 10 }, (_, index) => (
        <mesh key={index} position={[-0.46 + (index % 5) * 0.23, -0.112, -0.16 + Math.floor(index / 5) * 0.16]}>
          <boxGeometry args={[0.12, 0.012, 0.075]} />
          <meshStandardMaterial color="#706c91" roughness={0.45} />
        </mesh>
      ))}
      <RoundedBox args={[1.18, 0.82, 0.075]} radius={0.06} smoothness={4} position={[0, 0.28, -0.38]} rotation={[-0.06, 0, 0]} castShadow>
        <meshPhysicalMaterial color={colors.laptop} roughness={0.22} metalness={0.35} clearcoat={1} />
      </RoundedBox>
      <mesh position={[0, 0.28, -0.333]} rotation={[-0.06, 0, 0]}>
        <planeGeometry args={[1.04, 0.67]} />
        <meshStandardMaterial
          color={colors.screen}
          emissive={colors.screen}
          emissiveIntensity={1.6}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0, 0.06, -0.326]} rotation={[-0.06, 0, 0]}>
        <planeGeometry args={[0.42, 0.035]} />
        <meshBasicMaterial color="#efffff" transparent opacity={0.76} />
      </mesh>
      <mesh position={[0, 0.18, -0.326]} rotation={[-0.06, 0, 0]}>
        <planeGeometry args={[0.72, 0.025]} />
        <meshBasicMaterial color="#efffff" transparent opacity={0.54} />
      </mesh>
    </group>
  )
}

function IdeaBulb({ colors }) {
  return (
    <group>
      <mesh position={[0, 0.2, 0]} castShadow>
        <sphereGeometry args={[0.38, 32, 24]} />
        <meshPhysicalMaterial
          color={colors.bulb}
          emissive={colors.bulb}
          emissiveIntensity={0.48}
          roughness={0.16}
          metalness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      <mesh position={[0, -0.17, 0]}>
        <cylinderGeometry args={[0.17, 0.13, 0.23, 24]} />
        <meshPhysicalMaterial color={colors.bulbBase} roughness={0.27} metalness={0.3} clearcoat={0.8} />
      </mesh>
      {[0, 1, 2].map((line) => (
        <mesh key={line} position={[0, -0.13 - line * 0.065, 0]}>
          <torusGeometry args={[0.145 - line * 0.008, 0.018, 8, 24]} />
          <meshStandardMaterial color={colors.pages} metalness={0.24} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 0.19, 0]}>
        <sphereGeometry args={[0.17, 20, 16]} />
        <meshBasicMaterial color="#fff4b8" />
      </mesh>
      <mesh position={[0, -0.39, 0]}>
        <sphereGeometry args={[0.035, 12, 8]} />
        <meshStandardMaterial color="#fff0a8" emissive={colors.bulb} emissiveIntensity={0.8} />
      </mesh>
    </group>
  )
}

const figureModels = {
  cap: GraduationCap,
  books: BookStack,
  globe: KnowledgeGlobe,
  laptop: Laptop,
  bulb: IdeaBulb,
}

function AnimatedFigure({ figure, colors, mobile, pointer }) {
  const outerRef = useRef(null)
  const modelRef = useRef(null)
  const spinRemaining = useRef(0)
  const { viewport } = useThree()
  const { anchor, depth, scale, z, kind } = figure
  const Model = figureModels[kind]
  const easedScale = useRef(new Vector3(scale, scale, scale))

  useFrame(({ clock }, delta) => {
    if (!outerRef.current || !modelRef.current) return

    const time = clock.elapsedTime
    const pointerX = mobile ? Math.sin(time * 0.28) * 0.14 : pointer.current.x
    const pointerY = mobile ? Math.cos(time * 0.23) * 0.12 : pointer.current.y
    const baseX = anchor[0] * viewport.width
    const baseY = anchor[1] * viewport.height
    const cursorWorldX = pointerX * viewport.width / 2
    const cursorWorldY = pointerY * viewport.height / 2
    const distanceX = baseX - cursorWorldX
    const distanceY = baseY - cursorWorldY
    const distance = Math.hypot(distanceX, distanceY)
    const proximity = Math.max(0, 1 - distance / 1.65)
    const repel = proximity * 0.22
    const easing = 1 - Math.exp(-5 * delta)

    outerRef.current.position.x += (baseX + pointerX * depth * 0.22 + (distance ? distanceX / distance * repel : 0) - outerRef.current.position.x) * easing
    outerRef.current.position.y += (baseY + pointerY * depth * 0.18 + (distance ? distanceY / distance * repel : 0) - outerRef.current.position.y) * easing

    const relativeX = pointerX - anchor[0]
    const relativeY = pointerY - anchor[1]
    const targetRotationX = relativeY * 0.22
    const targetRotationY = relativeX * 0.28 + Math.sin(time * 0.32 + z) * 0.12
    const targetRotationZ = -relativeX * 0.1 + Math.cos(time * 0.24 + z) * 0.035
    modelRef.current.rotation.x += (targetRotationX - modelRef.current.rotation.x) * easing
    modelRef.current.rotation.y += (targetRotationY - modelRef.current.rotation.y) * easing
    modelRef.current.rotation.z += (targetRotationZ - modelRef.current.rotation.z) * easing

    const spinStep = Math.min(spinRemaining.current, delta * 14)
    if (spinStep > 0) {
      modelRef.current.rotation.y += spinStep
      spinRemaining.current -= spinStep
    }

    const targetScale = scale * (1 + proximity * 0.1)
    easedScale.current.setScalar(targetScale)
    modelRef.current.scale.x += (easedScale.current.x - modelRef.current.scale.x) * easing
    modelRef.current.scale.y += (easedScale.current.y - modelRef.current.scale.y) * easing
    modelRef.current.scale.z += (easedScale.current.z - modelRef.current.scale.z) * easing
  })

  return (
    <group ref={outerRef} position={[anchor[0] * viewport.width, anchor[1] * viewport.height, z]}>
      <mesh position={[0, -0.82, -0.45]} scale={[0.7, 0.16, 1]}>
        <circleGeometry args={[0.72, 32]} />
        <meshBasicMaterial color="#25203b" transparent opacity={0.13} depthWrite={false} />
      </mesh>
      <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.18}>
        <group
          ref={modelRef}
          scale={scale}
          onClick={(event) => {
            const target = event.nativeEvent.target
            if (target instanceof Element && target.closest('a, button, input, [role="button"]')) return
            event.stopPropagation()
            spinRemaining.current += Math.PI * 2
          }}
        >
          <Model colors={colors} />
        </group>
      </Float>
    </group>
  )
}

function FigureScene({ dark }) {
  const { viewport } = useThree()
  const mobile = viewport.width < 7
  const pointer = useRef({ x: 0, y: 0 })
  const colors = palettes[dark ? 'dark' : 'light']
  const figures = mobile ? mobileFigures : desktopFigures

  return (
    <>
      <ambientLight intensity={1.35} />
      <hemisphereLight args={['#fff9f2', dark ? '#29315e' : '#cadbff', 1.5]} />
      <directionalLight position={[-4, 6, 8]} intensity={2.2} color={dark ? '#c9c4ff' : '#fff6e8'} />
      <pointLight position={[4, 2, 4]} intensity={18} distance={14} color={dark ? '#7f62ff' : '#b5a4ff'} />
      <mesh
        position={[0, 0, -3]}
        onPointerMove={(event) => {
          pointer.current = { x: event.pointer.x, y: event.pointer.y }
        }}
      >
        <planeGeometry args={[viewport.width * 2, viewport.height * 2]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {figures.map((figure) => (
        <AnimatedFigure key={figure.kind} figure={figure} colors={colors} mobile={mobile} pointer={pointer} />
      ))}
    </>
  )
}

export default function HeroFigures({ dark, eventSource }) {
  return (
    <div className="hero-figures-layer" aria-hidden="true">
      <Canvas
        aria-hidden="true"
        camera={{ position: [0, 0, 10], zoom: 80, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        eventPrefix="client"
        eventSource={eventSource}
        frameloop="always"
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        fallback={null}
        orthographic
        style={{ touchAction: 'pan-y' }}
      >
        <FigureScene dark={dark} />
      </Canvas>
    </div>
  )
}
