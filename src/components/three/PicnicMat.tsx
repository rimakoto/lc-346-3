import { useMemo } from 'react'
import * as THREE from 'three'

interface PicnicMatProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
}

export function PicnicMat({ position = [0, 0, 0], rotation = [0, 0, 0] }: PicnicMatProps) {
  const stripes = useMemo(() => {
    const result: { x: number; color: string }[] = []
    const colors = ['#8B4513', '#D2B48C', '#8B4513', '#D2B48C', '#8B4513', '#D2B48C', '#8B4513']
    const stripeWidth = 0.25
    const totalWidth = stripeWidth * colors.length
    const startX = -totalWidth / 2 + stripeWidth / 2

    for (let i = 0; i < colors.length; i++) {
      result.push({
        x: startX + i * stripeWidth,
        color: colors[i],
      })
    }
    return result
  }, [])

  return (
    <group position={position} rotation={rotation as unknown as THREE.Euler}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2, 1.6]} />
        <meshStandardMaterial color="#c4a35a" roughness={0.95} side={THREE.DoubleSide} />
      </mesh>

      {stripes.map((stripe, i) => (
        <mesh key={i} position={[stripe.x, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.22, 1.55]} />
          <meshStandardMaterial color={stripe.color} roughness={0.9} />
        </mesh>
      ))}

      <mesh position={[0, 0.015, 0.5]}>
        <boxGeometry args={[0.25, 0.03, 0.2]} />
        <meshStandardMaterial color="#8b4513" roughness={0.8} />
      </mesh>

      <mesh position={[-0.3, 0.015, 0.45]}>
        <cylinderGeometry args={[0.08, 0.08, 0.12, 16]} />
        <meshStandardMaterial color="#cd853f" roughness={0.7} />
      </mesh>

      <mesh position={[0.3, 0.015, 0.5]}>
        <boxGeometry args={[0.15, 0.04, 0.12]} />
        <meshStandardMaterial color="#deb887" roughness={0.85} />
      </mesh>
    </group>
  )
}
