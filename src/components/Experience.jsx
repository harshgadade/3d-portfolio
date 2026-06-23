/* eslint-disable */
import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import ParticleField from './ParticleField'
import InteractiveScene from './InteractiveScene'
import { Printer3D, FloatingShapes, ImmersiveUI } from './Demos3D'

const themeConfigs = {
  cosmic: {
    bg: '#050508',
    light1: '#6366f1',
    light2: '#22d3ee',
    starColor: '#818cf8',
  },
  fire: {
    bg: '#0c0204',
    light1: '#f43f5e',
    light2: '#fb923c',
    starColor: '#f43f5e',
  },
  forest: {
    bg: '#010805',
    light1: '#10b981',
    light2: '#2dd4bf',
    starColor: '#10b981',
  },
  nebula: {
    bg: '#070208',
    light1: '#d946ef',
    light2: '#a855f7',
    starColor: '#d946ef',
  },
}

function CameraRig({ scroll = 0, hasActivePreview = false }) {
  const { camera } = useThree()
  const target = useRef({ x: 0, y: 0, z: 6 })

  useFrame((_, delta) => {
    if (hasActivePreview) {
      // Pin camera to a nice static interactive angle during 3D previews
      target.current.z = 5.5
      target.current.y = 0.5
      target.current.x = 0
    } else {
      target.current.z = 6 - scroll * 1.5
      target.current.y = scroll * 0.8
      target.current.x = Math.sin(scroll * Math.PI * 0.5) * 0.6
    }

    camera.position.x += (target.current.x - camera.position.x) * delta * 1.8
    camera.position.y += (target.current.y - camera.position.y) * delta * 1.8
    camera.position.z += (target.current.z - camera.position.z) * delta * 1.8
    camera.lookAt(0, 0, 0)
  })

  return null
}

export default function Experience({
  scroll = 0,
  theme = 'cosmic',
  geometry = 'icosahedron',
  wireframe = false,
  particleDensity = 'medium',
  rotationSpeed = 1,
  activePreview = null,
}) {
  const config = themeConfigs[theme] || themeConfigs.cosmic

  // Map particle density to count
  const particleCount = {
    low: 100,
    medium: 350,
    high: 850,
  }[particleDensity] || 350

  const hasActivePreview = activePreview !== null

  return (
    <>
      <color attach="background" args={[config.bg]} />
      <fog attach="fog" args={[config.bg, 10, 30]} />

      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 4]} intensity={1.1} color="#e0e7ff" />
      <pointLight position={[-3, 2, 2]} intensity={1.5} color={config.light1} />
      <pointLight position={[3, -1, -1]} intensity={0.8} color={config.light2} />

      <CameraRig scroll={scroll} hasActivePreview={hasActivePreview} />

      <Stars
        radius={60}
        depth={30}
        count={particleCount * 3}
        factor={3}
        saturation={0.5}
        fade
        speed={0.4}
      />

      <ParticleField scroll={scroll} count={particleCount} theme={theme} />

      {activePreview === 'printing' && <Printer3D theme={theme} />}
      {activePreview === 'shapes' && <FloatingShapes theme={theme} />}
      {activePreview === 'uicards' && <ImmersiveUI theme={theme} />}

      {!activePreview && (
        <InteractiveScene
          scroll={scroll}
          theme={theme}
          geometry={geometry}
          wireframe={wireframe}
          rotationSpeed={rotationSpeed}
        />
      )}
    </>
  )
}

