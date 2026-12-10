import { Component, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'

function BridgeModel() {
  return (
    <group position={[0, -0.15, 0]}>
      <mesh position={[0, -0.56, 0]} receiveShadow>
        <boxGeometry args={[2.5, 0.12, 0.72]} />
        <meshStandardMaterial color="#78967a" roughness={0.82} />
      </mesh>
      <mesh position={[0, -0.43, 0]}>
        <boxGeometry args={[2.36, 0.08, 0.62]} />
        <meshStandardMaterial color="#b6c39b" roughness={0.8} />
      </mesh>
      <mesh position={[-0.92, -0.05, 0]}>
        <boxGeometry args={[0.1, 0.76, 0.16]} />
        <meshStandardMaterial color="#78967a" roughness={0.8} />
      </mesh>
      <mesh position={[0.92, -0.05, 0]}>
        <boxGeometry args={[0.1, 0.76, 0.16]} />
        <meshStandardMaterial color="#78967a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.08, -0.12]}>
        <torusGeometry args={[0.92, 0.065, 8, 28, Math.PI]} />
        <meshStandardMaterial color="#55785e" roughness={0.72} />
      </mesh>
      <mesh position={[-1.03, -0.45, 0.06]}>
        <sphereGeometry args={[0.2, 10, 8]} />
        <meshStandardMaterial color="#e98569" roughness={0.68} />
      </mesh>
      <mesh position={[1.07, -0.45, 0.02]}>
        <sphereGeometry args={[0.23, 10, 8]} />
        <meshStandardMaterial color="#91ae6e" roughness={0.72} />
      </mesh>
    </group>
  )
}

class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return <div className="scene-fallback" aria-hidden="true" />
    return this.props.children
  }
}

function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <SceneBoundary>
        <Canvas
          camera={{ position: [0, 0.65, 4.5], fov: 38 }}
          dpr={[1, 1.25]}
          frameloop="demand"
          fallback={<div className="scene-fallback" />}
          gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        >
          <ambientLight intensity={1.8} />
          <directionalLight position={[2, 4, 4]} intensity={2.1} />
          <Suspense fallback={null}>
            <BridgeModel />
          </Suspense>
        </Canvas>
      </SceneBoundary>
    </div>
  )
}

export default HeroScene
