import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Preload } from '@react-three/drei'
import Experience from './Experience'

function Loader() {
  return (
    <mesh>
      <sphereGeometry args={[0.4, 16, 16]} />
      <meshBasicMaterial color="#6366f1" wireframe />
    </mesh>
  )
}

export default function Scene3D({
  scroll = 0,
  theme = 'cosmic',
  geometry = 'icosahedron',
  wireframe = false,
  particleDensity = 'medium',
  rotationSpeed = 1,
  activePreview = null,
  onResetPreview,
}) {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
      >
        <Suspense fallback={<Loader />}>
          <Experience
            scroll={scroll}
            theme={theme}
            geometry={geometry}
            wireframe={wireframe}
            particleDensity={particleDensity}
            rotationSpeed={rotationSpeed}
            activePreview={activePreview}
            onResetPreview={onResetPreview}
          />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  )
}

