import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Grid, Sparkles } from '@react-three/drei'

export default function InteractiveScene({ scroll = 0 }) {
  const core = useRef()
  const { pointer } = useThree()

  useFrame((state, delta) => {
    if (!core.current) return

    const targetRotY = pointer.x * 0.35
    const targetRotX = pointer.y * 0.2

    core.current.rotation.y += (targetRotY - core.current.rotation.y) * delta * 1.8
    core.current.rotation.x += (targetRotX - core.current.rotation.x) * delta * 1.8
    core.current.position.y = -scroll * 0.5 + Math.sin(state.clock.elapsedTime * 0.4) * 0.04

    const scale = Math.max(0.5, 1 - scroll * 0.3)
    core.current.scale.setScalar(scale)
  })

  return (
    <group>
      <Grid
        position={[0, -2.2, 0]}
        args={[16, 16]}
        cellSize={0.6}
        cellThickness={0.35}
        cellColor="#1e1b4b"
        sectionSize={3}
        sectionThickness={0.6}
        sectionColor="#312e81"
        fadeDistance={16}
        fadeStrength={1.8}
        infiniteGrid
      />

      <group ref={core}>
        <mesh>
          <icosahedronGeometry args={[1.1, 1]} />
          <meshBasicMaterial color="#818cf8" wireframe transparent opacity={0.45} />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[1.05, 2]} />
          <meshStandardMaterial
            color="#4338ca"
            emissive="#6366f1"
            emissiveIntensity={0.25}
            transparent
            opacity={0.12}
            roughness={0.15}
            metalness={0.85}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.35, 24, 24]} />
          <meshStandardMaterial
            color="#a5b4fc"
            emissive="#6366f1"
            emissiveIntensity={0.8}
            transparent
            opacity={0.6}
            roughness={0.1}
            metalness={0.5}
          />
        </mesh>
      </group>

      <Sparkles count={35} scale={5} size={1.5} speed={0.15} opacity={0.3} color="#818cf8" />
    </group>
  )
}
