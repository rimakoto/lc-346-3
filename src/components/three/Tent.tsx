import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useCampfireStore } from '@/store/campfire'

export function Tent() {
  const toggleInsideTent = useCampfireStore((s) => s.toggleInsideTent)
  const fireIntensity = useCampfireStore((s) => s.fireIntensity)
  const lanternLightRef = useRef<THREE.PointLight>(null)
  const flapRef = useRef<THREE.Mesh>(null)
  const [flapOpen, setFlapOpen] = useState(false)

  const polePositions = useMemo(() => {
    return [
      { pos: [-1.3, 0, 2.8] as [number, number, number], rot: [0, 0, -0.35] as [number, number, number] },
      { pos: [1.3, 0, 2.8] as [number, number, number], rot: [0, 0, 0.35] as [number, number, number] },
    ]
  }, [])

  useFrame((state) => {
    if (lanternLightRef.current) {
      const flicker = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.08
      lanternLightRef.current.intensity = 1.5 * flicker
    }
    if (flapRef.current) {
      const targetRot = flapOpen ? -Math.PI / 2.5 : 0
      flapRef.current.rotation.x += (targetRot - flapRef.current.rotation.x) * 0.1
    }
  })

  const handleClick = (e: any) => {
    e.stopPropagation()
    setFlapOpen(!flapOpen)
    if (!flapOpen) {
      setTimeout(() => {
        toggleInsideTent()
      }, 300)
    } else {
      toggleInsideTent()
    }
  }

  return (
    <group position={[3.5, 0, 1.5]} rotation={[0, -0.6, 0]}>
      <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
        <coneGeometry args={[1.6, 2.2, 4]} />
        <meshStandardMaterial
          color="#6b4226"
          roughness={0.85}
          metalness={0.05}
          side={THREE.DoubleSide}
          transparent
          opacity={0.92}
        />
      </mesh>

      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.5, 4]} />
        <meshStandardMaterial
          color="#3d2616"
          roughness={0.95}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh
        ref={flapRef}
        position={[0, 1.0, 1.5]}
        rotation={[0, 0, 0]}
        onClick={handleClick}
        onPointerOver={(e) => {
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default'
        }}
        castShadow
      >
        <planeGeometry args={[0.9, 1.6]} />
        <meshStandardMaterial
          color="#5a3820"
          roughness={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>

      <group position={[0, 0.06, 0.5]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.5, 0.15, 8]} />
          <meshStandardMaterial color="#8b6914" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 0.25, 8]} />
          <meshStandardMaterial
            color="#ffd700"
            emissive="#ff8c00"
            emissiveIntensity={0.6}
            transparent
            opacity={0.9}
          />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.08, 0.12, 0.08, 8]} />
          <meshStandardMaterial color="#4a3520" roughness={0.9} />
        </mesh>
        <pointLight
          ref={lanternLightRef}
          position={[0, 0.2, 0.3]}
          color="#ffaa44"
          intensity={1.5}
          distance={6}
          decay={2}
        />
      </group>

      <group position={[0, 0.08, -0.3]} rotation={[0, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.2, 0.15, 0.6]} />
          <meshStandardMaterial color="#c4a35a" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.12, -0.05]}>
          <boxGeometry args={[1.0, 0.1, 0.4]} />
          <meshStandardMaterial color="#8b7355" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.05, 0.2]}>
          <cylinderGeometry args={[0.1, 0.12, 0.12, 16]} />
          <meshStandardMaterial color="#d4a574" roughness={0.8} />
        </mesh>
      </group>

      {polePositions.map((pole, i) => (
        <mesh key={i} position={pole.pos} rotation={pole.rot as unknown as THREE.Euler} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 2.4, 6]} />
          <meshStandardMaterial color="#2a1810" roughness={0.95} />
        </mesh>
      ))}

      <mesh position={[0, 1.0, 0]}>
        <coneGeometry args={[1.55, 2.1, 4]} />
        <meshBasicMaterial
          color="#1a0a00"
          transparent
          opacity={0.15 + (fireIntensity / 100) * 0.2}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
