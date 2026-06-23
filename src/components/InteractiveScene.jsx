import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Grid, Sparkles } from '@react-three/drei'

const colorThemes = {
  cosmic: {
    accent: '#818cf8',
    glow: '#6366f1',
    gridCell: '#1e1b4b',
    gridSec: '#312e81',
  },
  fire: {
    accent: '#f43f5e',
    glow: '#fb923c',
    gridCell: '#310a12',
    gridSec: '#4c0c16',
  },
  forest: {
    accent: '#10b981',
    glow: '#2dd4bf',
    gridCell: '#04271c',
    gridSec: '#063c2c',
  },
  nebula: {
    accent: '#d946ef',
    glow: '#a855f7',
    gridCell: '#230a38',
    gridSec: '#370f59',
  },
}

function ClickShockwave({ color }) {
  const meshRef = useRef()
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.scale.x += delta * 4
      meshRef.current.scale.y += delta * 4
      meshRef.current.scale.z += delta * 4
      if (meshRef.current.material.opacity > 0) {
        meshRef.current.material.opacity -= delta * 1.2
      }
    }
  })
  return (
    <mesh ref={meshRef} rotation-x={-Math.PI / 2}>
      <ringGeometry args={[0.2, 0.4, 32]} />
      <meshBasicMaterial color={color} transparent opacity={0.8} depthWrite={false} />
    </mesh>
  )
}

export default function InteractiveScene({
  scroll = 0,
  theme = 'cosmic',
  geometry = 'icosahedron',
  wireframe = false,
  rotationSpeed = 1,
}) {
  const core = useRef()
  const spinVelocity = useRef(0)
  const [hovered, setHovered] = useState(false)
  const [shockwaves, setShockwaves] = useState([])
  const { pointer } = useThree()

  const colors = colorThemes[theme] || colorThemes.cosmic

  useFrame((state, delta) => {
    if (!core.current) return

    // Mouse pointer parallax rotation
    const targetRotY = pointer.x * 0.35
    const targetRotX = pointer.y * 0.2

    // Apply auto-rotation + manual spin velocity + mouse pointer tracking
    const autoSpin = delta * 0.4 * rotationSpeed
    core.current.rotation.y += (targetRotY - core.current.rotation.y) * delta * 1.8 + autoSpin + spinVelocity.current * delta
    core.current.rotation.x += (targetRotX - core.current.rotation.x) * delta * 1.8

    // Decay the spin velocity
    spinVelocity.current *= Math.exp(-3 * delta)

    // Bounce floating animation
    const floatOffset = Math.sin(state.clock.elapsedTime * 0.6) * 0.05
    core.current.position.y = -scroll * 0.5 + floatOffset

    // Interpolate scale based on scroll and hover status
    const targetScale = hovered ? 1.25 : 1.05
    const currentScale = Math.max(0.4, (1 - scroll * 0.3) * targetScale)
    core.current.scale.lerp({ x: currentScale, y: currentScale, z: currentScale }, 6 * delta)
  })

  const handleClick = (e) => {
    e.stopPropagation()
    // Trigger rapid spin
    spinVelocity.current = 15

    // Add a shockwave
    const id = Date.now()
    setShockwaves((prev) => [...prev, id])
    setTimeout(() => {
      setShockwaves((prev) => prev.filter((item) => item !== id))
    }, 1000)
  }

  const renderGeometry = (isOuter) => {
    switch (geometry) {
      case 'torusKnot':
        return <torusKnotGeometry args={isOuter ? [0.65, 0.22, 120, 16] : [0.62, 0.2, 100, 16]} />
      case 'sphere':
        return <sphereGeometry args={isOuter ? [0.85, 32, 32] : [0.82, 32, 32]} />
      case 'octahedron':
        return <octahedronGeometry args={isOuter ? [1.1, 1] : [1.05, 1]} />
      case 'icosahedron':
      default:
        return <icosahedronGeometry args={isOuter ? [1.1, 1] : [1.05, 2]} />
    }
  }

  return (
    <group>
      <Grid
        position={[0, -2.2, 0]}
        args={[16, 16]}
        cellSize={0.6}
        cellThickness={0.35}
        cellColor={colors.gridCell}
        sectionSize={3}
        sectionThickness={0.6}
        sectionColor={colors.gridSec}
        fadeDistance={16}
        fadeStrength={1.8}
        infiniteGrid
      />

      <group
        ref={core}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Outer wireframe/mesh layer */}
        <mesh>
          {renderGeometry(true)}
          <meshBasicMaterial
            color={colors.accent}
            wireframe={wireframe || true}
            transparent
            opacity={hovered ? 0.65 : 0.45}
          />
        </mesh>

        {/* Inner solid translucent core */}
        {!wireframe && (
          <mesh>
            {renderGeometry(false)}
            <meshStandardMaterial
              color={colors.accent}
              emissive={colors.glow}
              emissiveIntensity={hovered ? 0.6 : 0.25}
              transparent
              opacity={0.15}
              roughness={0.15}
              metalness={0.85}
            />
          </mesh>
        )}

        {/* Glow Sphere Center Core */}
        <mesh>
          <sphereGeometry args={[0.3, 24, 24]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive={colors.accent}
            emissiveIntensity={hovered ? 1.6 : 0.9}
            transparent
            opacity={0.7}
            roughness={0.1}
            metalness={0.5}
          />
        </mesh>
      </group>

      {/* Render Shockwaves on grid */}
      {shockwaves.map((id) => (
        <group key={id} position={[0, -2.2, 0]}>
          <ClickShockwave color={colors.accent} />
        </group>
      ))}

      <Sparkles
        count={35}
        scale={5}
        size={1.5}
        speed={0.15}
        opacity={0.3}
        color={colors.accent}
      />
    </group>
  )
}

