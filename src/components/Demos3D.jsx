/* eslint-disable */
import { useRef, useMemo, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Sparkles, Grid } from '@react-three/drei'
import * as THREE from 'three'

const themeConfigs = {
  cosmic: { light: '#6366f1', light2: '#22d3ee' },
  fire: { light: '#f43f5e', light2: '#fb923c' },
  forest: { light: '#10b981', light2: '#2dd4bf' },
  nebula: { light: '#d946ef', light2: '#a855f7' },
}

// ---------------------------------------------------------------------------
// 1. ADDITIVE MANUFACTURING (3D PRINTING SIMULATOR)
// ---------------------------------------------------------------------------
export function Printer3D({ theme = 'cosmic' }) {
  const nozzleRef = useRef()
  const printRef = useRef()
  const laserRef = useRef()
  const [progress, setProgress] = useState(0)

  const config = themeConfigs[theme] || themeConfigs.cosmic

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime()
    // 6-second printing cycles
    const currentProgress = (time % 6) / 6
    setProgress(currentProgress)

    const baseHeight = -1.2
    const totalHeight = 2.0
    const printHeight = baseHeight + currentProgress * totalHeight
    
    // Nozzle traces a spiral path
    const theta = time * 8
    const radius = 0.6 * (1 - currentProgress * 0.4)
    const nozzleX = Math.cos(theta) * radius
    const nozzleZ = Math.sin(theta) * radius

    if (nozzleRef.current) {
      nozzleRef.current.position.set(nozzleX, printHeight + 0.4, nozzleZ)
    }

    if (printRef.current) {
      // Scale cylinder height
      printRef.current.scale.y = currentProgress * totalHeight
      printRef.current.position.y = baseHeight + (currentProgress * totalHeight) / 2
      // Rotate print slightly
      printRef.current.rotation.y = time * 0.15
    }

    if (laserRef.current) {
      // Connect nozzle to printed object center
      laserRef.current.position.set(nozzleX, printHeight + 0.2, nozzleZ)
    }
  })

  return (
    <group>
      {/* Build plate */}
      <mesh position={[0, -1.25, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[3, 3]} />
        <meshStandardMaterial color="#111827" roughness={0.8} metalness={0.9} />
      </mesh>
      <gridHelper args={[3, 10, config.light, '#374151']} position={[0, -1.24, 0]} />

      {/* Nozzle Assembly */}
      <group ref={nozzleRef}>
        {/* Nozzle Cone */}
        <mesh rotation-x={Math.PI}>
          <coneGeometry args={[0.15, 0.4, 16]} />
          <meshStandardMaterial color="#4b5563" roughness={0.2} metalness={0.9} />
        </mesh>
        {/* Glowing tip */}
        <mesh position={[0, -0.2, 0]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial color={config.light2} />
        </mesh>
        {/* Ring indicator */}
        <mesh position={[0, 0.1, 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[0.12, 0.02, 8, 24]} />
          <meshBasicMaterial color={config.light} />
        </mesh>
      </group>

      {/* Laser beam */}
      <mesh ref={laserRef}>
        <cylinderGeometry args={[0.015, 0.015, 0.4, 8]} />
        <meshBasicMaterial color={config.light2} transparent opacity={0.8} />
      </mesh>

      {/* The 3D Printed Object (Morphing Vase/Lattice structure) */}
      <mesh ref={printRef}>
        <cylinderGeometry args={[0.45, 0.6, 1.0, 16, 16, true]} />
        <meshStandardMaterial
          color={config.light}
          emissive={config.light2}
          emissiveIntensity={0.6}
          wireframe
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Inner Glowing Core of printed item */}
      <mesh position={[0, -0.2, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={config.light}
          emissiveIntensity={0.5 + progress * 0.5}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Progress display (3D text simulator using boxes) */}
      <group position={[0, -1.5, 1.2]}>
        <mesh>
          <boxGeometry args={[1.5, 0.08, 0.1]} />
          <meshBasicMaterial color="#1f2937" />
        </mesh>
        <mesh position={[(-0.75 + (progress * 1.5) / 2), 0, 0.01]}>
          <boxGeometry args={[progress * 1.5, 0.1, 0.1]} />
          <meshBasicMaterial color={config.light2} />
        </mesh>
      </group>

      {/* Sparks flying from nozzle */}
      <Sparkles
        count={25}
        scale={1.2}
        size={2.5}
        speed={1.0}
        color={config.light2}
        position={[0, -0.2, 0]}
      />
    </group>
  )
}

// ---------------------------------------------------------------------------
// 2. INTERACTIVE PHYSICS SHAPES
// ---------------------------------------------------------------------------
export function FloatingShapes({ theme = 'cosmic' }) {
  const shapesRef = useRef([])
  const { pointer } = useThree()

  const config = themeConfigs[theme] || themeConfigs.cosmic

  // Initialize shape data
  const shapes = useMemo(() => {
    const geometries = ['box', 'sphere', 'cone', 'octahedron', 'torusKnot']
    return Array.from({ length: 6 }, (_, i) => ({
      id: i,
      geom: geometries[i % geometries.length],
      scale: 0.22 + Math.random() * 0.24,
      pos: [
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 1.5,
      ],
      vel: [
        (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 0.8,
      ],
      rotVel: [
        (Math.random() - 0.5) * 1.5,
        (Math.random() - 0.5) * 1.5,
        (Math.random() - 0.5) * 1.5,
      ],
      color: i % 2 === 0 ? config.light : config.light2,
    }))
  }, [config])

  useFrame((_, delta) => {
    // Mouse coords in approximate 3D space
    const mx = pointer.x * 4.0
    const my = pointer.y * 3.0

    shapesRef.current.forEach((ref, idx) => {
      if (!ref) return
      const s = shapes[idx]

      // Move
      ref.position.x += s.vel[0] * delta
      ref.position.y += s.vel[1] * delta
      ref.position.z += s.vel[2] * delta

      // Spin
      ref.rotation.x += s.rotVel[0] * delta
      ref.rotation.y += s.rotVel[1] * delta
      ref.rotation.z += s.rotVel[2] * delta

      // Boundaries collision checks (X, Y, Z boundaries)
      const limX = 2.4, limY = 1.6, limZ = 1.0
      if (Math.abs(ref.position.x) > limX) {
        s.vel[0] *= -1
        ref.position.x = Math.sign(ref.position.x) * limX
      }
      if (Math.abs(ref.position.y) > limY) {
        s.vel[1] *= -1
        ref.position.y = Math.sign(ref.position.y) * limY
      }
      if (Math.abs(ref.position.z) > limZ) {
        s.vel[2] *= -1
        ref.position.z = Math.sign(ref.position.z) * limZ
      }

      // Deflect/Repulse from mouse cursor if it is close
      const dx = ref.position.x - mx
      const dy = ref.position.y - my
      const dist = Math.sqrt(dx * dx + dy * dy)
      
      if (dist < 1.1) {
        const force = (1.1 - dist) * 2.2
        s.vel[0] += (dx / dist) * force * delta
        s.vel[1] += (dy / dist) * force * delta
      }

      // Drag friction to stabilize
      s.vel[0] *= Math.exp(-0.4 * delta)
      s.vel[1] *= Math.exp(-0.4 * delta)
      s.vel[2] *= Math.exp(-0.4 * delta)
    })
  })

  return (
    <group>
      {/* Bounds cages helper */}
      <mesh>
        <boxGeometry args={[4.8, 3.2, 2.0]} />
        <meshBasicMaterial color="#374151" wireframe transparent opacity={0.1} />
      </mesh>

      {shapes.map((s, i) => (
        <mesh
          key={s.id}
          ref={(el) => (shapesRef.current[i] = el)}
          position={s.pos}
          scale={s.scale}
        >
          {s.geom === 'box' && <boxGeometry />}
          {s.geom === 'sphere' && <sphereGeometry args={[0.6, 16, 16]} />}
          {s.geom === 'cone' && <coneGeometry args={[0.5, 1, 16]} />}
          {s.geom === 'octahedron' && <octahedronGeometry args={[0.6]} />}
          {s.geom === 'torusKnot' && <torusKnotGeometry args={[0.3, 0.1, 48, 8]} />}
          
          <meshStandardMaterial
            color={s.color}
            emissive={s.color}
            emissiveIntensity={0.35}
            roughness={0.1}
            metalness={0.9}
            wireframe={i % 2 === 0}
          />
        </mesh>
      ))}
    </group>
  )
}

// ---------------------------------------------------------------------------
// 3. IMMERSIVE 3D UI CARDS
// ---------------------------------------------------------------------------
export function ImmersiveUI({ theme = 'cosmic' }) {
  const groupRef = useRef()
  const { pointer } = useThree()
  const config = themeConfigs[theme] || themeConfigs.cosmic

  const cardsData = [
    { pos: [-1.4, 0, 0], rot: [0, 0.25, 0], label: 'React Native', val: '90%' },
    { pos: [0, 0.1, 0.2], rot: [0, 0, 0], label: 'Three.js / WebGL', val: '88%' },
    { pos: [1.4, 0, 0], rot: [0, -0.25, 0], label: 'Angular App', val: '82%' },
  ]

  useFrame((_, delta) => {
    if (!groupRef.current) return

    // Mouse coordinates
    const mx = pointer.x * 2.0
    const my = pointer.y * 1.5

    groupRef.current.children.forEach((card, idx) => {
      // Find offset to target rotation based on hover
      const data = cardsData[idx]
      const dx = card.position.x - mx
      const dy = card.position.y - my
      const dist = Math.sqrt(dx * dx + dy * dy)

      let targetRotX = data.rot[0]
      let targetRotY = data.rot[1]
      let targetScale = 1.0

      if (dist < 1.2) {
        // Tilt cards towards or away from pointer
        targetRotY += pointer.x * 0.35
        targetRotX -= pointer.y * 0.25
        targetScale = 1.12
      }

      // Lerp rotation and scale
      card.rotation.x += (targetRotX - card.rotation.x) * delta * 5.0
      card.rotation.y += (targetRotY - card.rotation.y) * delta * 5.0
      
      const scl = card.scale.x
      const nextScl = THREE.MathUtils.lerp(scl, targetScale, delta * 6.0)
      card.scale.setScalar(nextScl)

      // Float effect
      card.position.y = data.pos[1] + Math.sin(state.clock.getElapsedTime() * 1.5 + idx) * 0.04
    })
  })

  return (
    <group ref={groupRef}>
      {cardsData.map((c, i) => (
        <group key={i} position={c.pos} rotation={c.rot}>
          {/* Card Backplate */}
          <mesh>
            <planeGeometry args={[1.1, 1.6]} />
            <meshStandardMaterial
              color="#0d0d15"
              roughness={0.2}
              metalness={0.8}
              transparent
              opacity={0.8}
            />
          </mesh>

          {/* Border (Wireframe Offset) */}
          <mesh position={[0, 0, 0.01]}>
            <planeGeometry args={[1.14, 1.64]} />
            <meshBasicMaterial color={config.light} wireframe />
          </mesh>

          {/* Core graphic in card */}
          <mesh position={[0, 0.2, 0.02]}>
            <torusGeometry args={[0.2, 0.06, 8, 16]} />
            <meshStandardMaterial
              color={config.light2}
              emissive={config.light}
              emissiveIntensity={0.6}
              wireframe={i === 0}
            />
          </mesh>

          {/* Indicator bars / lines */}
          <mesh position={[0, -0.2, 0.02]}>
            <boxGeometry args={[0.7, 0.05, 0.01]} />
            <meshBasicMaterial color="#374151" />
          </mesh>
          <mesh position={[-0.35 + 0.3, -0.2, 0.03]}>
            <boxGeometry args={[0.6, 0.07, 0.01]} />
            <meshBasicMaterial color={config.light} />
          </mesh>

          {/* Secondary graphic */}
          <mesh position={[0, -0.4, 0.02]}>
            <boxGeometry args={[0.7, 0.05, 0.01]} />
            <meshBasicMaterial color="#374151" />
          </mesh>
          <mesh position={[-0.35 + 0.22, -0.4, 0.03]}>
            <boxGeometry args={[0.44, 0.07, 0.01]} />
            <meshBasicMaterial color={config.light2} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
