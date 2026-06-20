import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useCampfireStore } from '@/store/campfire'

export function Tent() {
  const toggleInsideTent = useCampfireStore((s) => s.toggleInsideTent)
  const isInsideTent = useCampfireStore((s) => s.isInsideTent)
  const fireIntensity = useCampfireStore((s) => s.fireIntensity)
  const lanternLightRef = useRef<THREE.PointLight>(null)
  const flapRef = useRef<THREE.Mesh>(null)
  const innerFlapRef = useRef<THREE.Mesh>(null)
  const [flapOpen, setFlapOpen] = useState(false)
  const fireShadowRef = useRef<THREE.Mesh>(null)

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
    if (innerFlapRef.current) {
      const targetRot = flapOpen ? Math.PI / 2.5 : 0
      innerFlapRef.current.rotation.x += (targetRot - innerFlapRef.current.rotation.x) * 0.1
    }
    if (fireShadowRef.current && isInsideTent) {
      const flicker = 0.5 + Math.sin(state.clock.elapsedTime * 4) * 0.3
      const material = fireShadowRef.current.material as THREE.MeshBasicMaterial
      material.opacity = (fireIntensity / 100) * 0.4 * flicker
    }
  })

  const handleFlapClick = (e: any) => {
    e.stopPropagation()
    if (!isInsideTent) {
      setFlapOpen(true)
      setTimeout(() => {
        toggleInsideTent()
      }, 350)
    } else {
      setFlapOpen(false)
      setTimeout(() => {
        toggleInsideTent()
      }, 200)
    }
  }

  const tentOpacity = isInsideTent ? 0.35 : 0.92

  return (
    <group position={[3.5, 0, 1.5]} rotation={[0, -0.6, 0]}>
      <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
        <coneGeometry args={[1.6, 2.2, 4]} />
        <meshStandardMaterial
          color={isInsideTent ? '#8b5a2b' : '#6b4226'}
          roughness={0.85}
          metalness={0.05}
          side={THREE.DoubleSide}
          transparent
          opacity={tentOpacity}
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
        onClick={handleFlapClick}
        onPointerOver={(e) => {
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default'
        }}
        castShadow
        visible={!isInsideTent}
      >
        <planeGeometry args={[0.9, 1.6]} />
        <meshStandardMaterial
          color="#5a3820"
          roughness={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh
        ref={innerFlapRef}
        position={[0, 1.0, 1.48]}
        rotation={[0, Math.PI, 0]}
        onClick={handleFlapClick}
        onPointerOver={(e) => {
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default'
        }}
        visible={isInsideTent}
      >
        <planeGeometry args={[0.85, 1.5]} />
        <meshStandardMaterial
          color="#7a5030"
          roughness={0.85}
          side={THREE.DoubleSide}
          transparent
          opacity={0.9}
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

      <group position={[0, 0.08, -0.5]} rotation={[0, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.0, 0.15, 0.5]} />
          <meshStandardMaterial color="#c4a35a" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.12, -0.03]}>
          <boxGeometry args={[0.85, 0.1, 0.35]} />
          <meshStandardMaterial color="#8b7355" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.05, 0.15]}>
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

      <mesh ref={fireShadowRef} position={[0, 1.0, 0]} visible={isInsideTent}>
        <coneGeometry args={[1.52, 2.1, 4]} />
        <meshBasicMaterial
          color="#ff4400"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh position={[0, 0.8, 1.4]} rotation={[0, 0, 0]} visible={isInsideTent}>
        <planeGeometry args={[1.0, 1.2]} />
        <meshBasicMaterial
          color="#ff6600"
          transparent
          opacity={0.08 + (fireIntensity / 100) * 0.15}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}
