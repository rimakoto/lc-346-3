import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { Ground } from './Ground'
import { Stones } from './Stones'
import { WoodLogs } from './WoodLogs'
import { FlameParticles } from './FlameParticles'
import { SparkParticles } from './SparkParticles'
import { Tent } from './Tent'
import { Stars } from './Stars'
import { FireLight } from './FireLight'
import { PlaceableItems } from './PlaceableItems'
import { useCampfireStore } from '@/store/campfire'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function FireDecayController() {
  const decreaseFire = useCampfireStore((s) => s.decreaseFire)

  useFrame((_, delta) => {
    decreaseFire(delta * 1.2)
  })

  return null
}

function CameraController() {
  const { camera } = useThree()
  const isInsideTent = useCampfireStore((s) => s.isInsideTent)
  const controlsRef = useRef<any>(null)

  const tentCamPos = new THREE.Vector3(3.3, 0.55, 0.8)
  const tentLookTarget = new THREE.Vector3(3.8, 0.15, 2.2)

  useEffect(() => {
    if (isInsideTent) {
      camera.position.copy(tentCamPos)
      camera.lookAt(tentLookTarget)
    } else {
      camera.position.set(0, 3.2, 6.5)
      camera.lookAt(0, 0.5, 0)
    }
  }, [camera, isInsideTent])

  useFrame((_, delta) => {
    if (isInsideTent) {
      camera.position.lerp(tentCamPos, delta * 2.5)
      const currentLookAt = new THREE.Vector3()
      camera.getWorldDirection(currentLookAt)
      currentLookAt.add(camera.position)
      currentLookAt.lerp(tentLookTarget, delta * 2)
      camera.lookAt(currentLookAt)
    }
  })

  return null
}

function TentInteriorEffects() {
  const isInsideTent = useCampfireStore((s) => s.isInsideTent)
  const fireIntensity = useCampfireStore((s) => s.fireIntensity)
  const { scene } = useThree()
  const fireLightRef = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    if (fireLightRef.current && isInsideTent) {
      const flicker = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.15
      fireLightRef.current.intensity = (fireIntensity / 100) * 3 * flicker
    }
  })

  if (!isInsideTent) return null

  return (
    <>
      <pointLight
        ref={fireLightRef}
        position={[-1.5, 1.5, -3.5]}
        color="#ff6633"
        intensity={2}
        distance={8}
        decay={2}
      />
      <ambientLight intensity={0.08} color="#ffcc88" />
    </>
  )
}

export function CampfireScene({ onCanvasClick }: { onCanvasClick: () => void }) {
  const isInsideTent = useCampfireStore((s) => s.isInsideTent)

  return (
    <Canvas
      shadows
      camera={{ fov: 60, near: 0.1, far: 200 }}
      onPointerDown={onCanvasClick}
      gl={{ antialias: true, alpha: false }}
    >
      <color attach="background" args={['#0a0e1a']} />
      <fog attach="fog" args={['#0a0e1a', 15, 45]} />

      <CameraController />
      <FireDecayController />
      <TentInteriorEffects />

      <ambientLight intensity={0.04} color="#4a5a8a" />
      <directionalLight
        position={[-10, 15, -8]}
        intensity={0.06}
        color="#8a9abd"
      />
      <FireLight />

      <Stars />
      <Ground />
      <Stones />
      <WoodLogs />
      <FlameParticles />
      <SparkParticles />
      <Tent />
      <PlaceableItems />

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={isInsideTent ? 0.5 : 3}
        maxDistance={isInsideTent ? 3 : 12}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.05}
        target={isInsideTent ? [3.5, 0.5, 0] : [0, 0.5, 0]}
        enableDamping
        dampingFactor={0.05}
        enabled={!isInsideTent}
      />

      <EffectComposer>
        <Bloom
          intensity={0.8}
          luminanceThreshold={0.3}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <Vignette eskil={false} offset={isInsideTent ? 0.4 : 0.25} darkness={isInsideTent ? 0.7 : 0.85} />
      </EffectComposer>
    </Canvas>
  )
}
