/* eslint-disable */
import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export default function ParticleField({ count = 350, scroll = 0, theme = 'cosmic' }) {
  const points = useRef()
  const { pointer } = useThree()

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const themeColors = {
      cosmic: [[0.5, 0.55, 0.95], [0.15, 0.8, 0.9]],
      fire: [[0.95, 0.25, 0.35], [0.95, 0.55, 0.2]],
      forest: [[0.05, 0.7, 0.5], [0.15, 0.8, 0.75]],
      nebula: [[0.85, 0.25, 0.95], [0.65, 0.3, 0.95]],
    }
    const pair = themeColors[theme] || themeColors.cosmic

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = 4 + Math.random() * 11
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      pos[i3] = radius * Math.sin(phi) * Math.cos(theta)
      pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      pos[i3 + 2] = radius * Math.cos(phi)

      const select = Math.random() > 0.5 ? pair[0] : pair[1]
      col[i3] = select[0] + (Math.random() - 0.5) * 0.05
      col[i3 + 1] = select[1] + (Math.random() - 0.5) * 0.05
      col[i3 + 2] = select[2] + (Math.random() - 0.5) * 0.05
    }

    return [pos, col]
  }, [count, theme])

  // Cache original positions to calculate offset/physics against
  const originalPositions = useMemo(() => positions.slice(), [positions])

  useFrame((state, delta) => {
    if (!points.current) return
    
    // Slow overall rotation
    points.current.rotation.y = scroll * 0.4

    // Mouse coordinates in approximate world space at z=0
    const mx = pointer.x * 4.5
    const my = pointer.y * 3.0

    const positionAttribute = points.current.geometry.attributes.position
    const array = positionAttribute.array

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      
      const ox = originalPositions[i3]
      const oy = originalPositions[i3 + 1]
      const oz = originalPositions[i3 + 2]

      const cx = array[i3]
      const cy = array[i3 + 1]
      const cz = array[i3 + 2]

      // Slowly rotate original positions about Y axis to give dynamic feel
      const time = state.clock.getElapsedTime() * 0.04
      const rx = ox * Math.cos(time) - oz * Math.sin(time)
      const rz = ox * Math.sin(time) + oz * Math.cos(time)

      // Calculate distance to mouse cursor on XY plane
      const dx = cx - mx
      const dy = cy - my
      const distSq = dx * dx + dy * dy
      const dist = Math.sqrt(distSq)

      let targetX = rx
      let targetY = oy
      let targetZ = rz

      if (dist < 2.2) {
        // Push particle away (repulsion)
        const pushForce = (2.2 - dist) / 2.2 // 0 to 1
        const angle = Math.atan2(dy, dx)
        targetX += Math.cos(angle) * pushForce * 1.5
        targetY += Math.sin(angle) * pushForce * 1.5
      }

      // Smoothly interpolate towards target positions
      array[i3] += (targetX - cx) * delta * 2.5
      array[i3 + 1] += (targetY - cy) * delta * 2.5
      array[i3 + 2] += (targetZ - cz) * delta * 2.5
    }

    positionAttribute.needsUpdate = true
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

