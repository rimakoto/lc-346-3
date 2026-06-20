import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

interface FairyLightsProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
}

export function FairyLights({ position = [0, 0, 0], rotation = [0, 0, 0] }: FairyLightsProps) {
  const lightsRef = useRef<THREE.Group>(null)

  const bulbPositions = useMemo(() => {
    const positions: [number, number, number][] = []
    const segments = 12
    const radius = 3.5

    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle * 0.8) * 1.2 - 0.5
      const z = Math.sin(angle) * radius
      positions.push([x, y, z])
    }
    return positions
  }, [])

  const bulbs = useMemo(() => {
    return bulbPositions.map((pos, i) => ({
      position: pos,
      color: ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6b9d'][i % 5],
      phase: i * 0.5,
    }))
  }, [bulbPositions])

  useFrame((state) => {
    if (lightsRef.current) {
      lightsRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          const material = child.material as THREE.MeshStandardMaterial
          const flicker = 0.7 + Math.sin(state.clock.elapsedTime * 2 + i * 0.7) * 0.3
          material.emissiveIntensity = flicker
        }
      })
    }
  })

  return (
    <group position={position} rotation={rotation as unknown as THREE.Euler}>
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={bulbPositions.length}
            array={new Float32Array(bulbPositions.flat())}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#2a1810" linewidth={2} />
      </line>

      <group ref={lightsRef}>
        {bulbs.map((bulb, i) => (
          <mesh key={i} position={bulb.position as [number, number, number]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial
              color={bulb.color}
              emissive={bulb.color}
              emissiveIntensity={0.8}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}
