import { useMemo } from 'react'
import * as THREE from 'three'

interface StoneData {
  position: [number, number, number]
  scale: number
  rotation: [number, number, number]
}

function generateStoneRing(radius: number, count: number, baseScale: number): StoneData[] {
  const result: StoneData[] = []
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.15
    const r = radius + (Math.random() - 0.5) * 0.15
    result.push({
      position: [
        Math.cos(angle) * r,
        baseScale * 0.6 + Math.random() * 0.05,
        Math.sin(angle) * r,
      ],
      scale: baseScale + Math.random() * (baseScale * 0.3),
      rotation: [Math.random() * 0.4, Math.random() * Math.PI, Math.random() * 0.3],
    })
  }
  return result
}

export function Stones() {
  const stones = useMemo(() => {
    const innerRing = generateStoneRing(1.3, 14, 0.25)
    const outerRing = generateStoneRing(2.8, 20, 0.35)

    const scattered: StoneData[] = []
    for (let i = 0; i < 8; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 3.5 + Math.random() * 2
      scattered.push({
        position: [
          Math.cos(angle) * radius,
          0.15 + Math.random() * 0.1,
          Math.sin(angle) * radius,
        ],
        scale: 0.2 + Math.random() * 0.25,
        rotation: [Math.random() * 0.5, Math.random() * Math.PI, Math.random() * 0.3],
      })
    }

    return [...innerRing, ...outerRing, ...scattered]
  }, [])

  return (
    <group>
      {stones.map((stone, i) => (
        <mesh
          key={i}
          position={stone.position}
          rotation={stone.rotation as unknown as THREE.Euler}
          scale={stone.scale}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#4a4a4a"
            roughness={0.9}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  )
}
