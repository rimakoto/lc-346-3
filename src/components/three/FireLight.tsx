import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useCampfireStore } from '@/store/campfire'

export function FireLight() {
  const lightRef = useRef<THREE.PointLight>(null)
  const fireIntensity = useCampfireStore((s) => s.fireIntensity)

  useFrame((state) => {
    if (!lightRef.current) return
    const intensity = fireIntensity / 100
    const flicker = 0.85 + Math.sin(state.clock.elapsedTime * 12) * 0.1 + Math.sin(state.clock.elapsedTime * 7.3) * 0.05
    lightRef.current.intensity = (1.2 + intensity * 1.8) * flicker
    lightRef.current.distance = 8 + intensity * 6
    lightRef.current.color.setRGB(
      1,
      0.45 + intensity * 0.15,
      0.08 + intensity * 0.05,
    )
  })

  return (
    <pointLight
      ref={lightRef}
      position={[0, 0.8, 0]}
      castShadow
      shadow-mapSize-width={512}
      shadow-mapSize-height={512}
      shadow-camera-near={0.1}
      shadow-camera-far={20}
      decay={2}
    />
  )
}
