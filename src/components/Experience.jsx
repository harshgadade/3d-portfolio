import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import ParticleField from './ParticleField'
import InteractiveScene from './InteractiveScene'

function CameraRig({ scroll = 0 }) {
  const { camera } = useThree()
  const target = useRef({ x: 0, y: 0, z: 6 })

  useFrame((_, delta) => {
    target.current.z = 6 - scroll * 1.5
    target.current.y = scroll * 0.8
    target.current.x = Math.sin(scroll * Math.PI * 0.5) * 0.6

    camera.position.x += (target.current.x - camera.position.x) * delta * 1.5
    camera.position.y += (target.current.y - camera.position.y) * delta * 1.5
    camera.position.z += (target.current.z - camera.position.z) * delta * 1.5
    camera.lookAt(0, 0, 0)
  })

  return null
}

export default function Experience({ scroll = 0 }) {
  return (
    <>
      <color attach="background" args={['#050508']} />
      <fog attach="fog" args={['#050508', 10, 30]} />

      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 4]} intensity={0.9} color="#e0e7ff" />
      <pointLight position={[-3, 2, 2]} intensity={1.2} color="#6366f1" />
      <pointLight position={[3, -1, -1]} intensity={0.6} color="#22d3ee" />

      <CameraRig scroll={scroll} />

      <Stars radius={60} depth={30} count={1200} factor={2.5} saturation={0} fade speed={0.3} />
      <ParticleField scroll={scroll} />
      <InteractiveScene scroll={scroll} />
    </>
  )
}
