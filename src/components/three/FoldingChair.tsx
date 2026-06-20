import * as THREE from 'three'

interface FoldingChairProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
}

export function FoldingChair({ position = [0, 0, 0], rotation = [0, 0, 0] }: FoldingChairProps) {
  return (
    <group position={position} rotation={rotation as unknown as THREE.Euler}>
      <mesh position={[0, 0.4, 0]} rotation={[0.3, 0, 0]} castShadow>
        <boxGeometry args={[0.5, 0.6, 0.05]} />
        <meshStandardMaterial color="#4a3728" roughness={0.9} />
      </mesh>

      <mesh position={[0, 0.03, 0.05]} rotation={[-0.1, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.04, 0.45]} />
        <meshStandardMaterial color="#5a4738" roughness={0.9} />
      </mesh>

      <mesh position={[-0.22, 0.2, -0.1]} rotation={[0.1, 0, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.55, 8]} />
        <meshStandardMaterial color="#3a2718" roughness={0.95} />
      </mesh>
      <mesh position={[0.22, 0.2, -0.1]} rotation={[0.1, 0, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.55, 8]} />
        <meshStandardMaterial color="#3a2718" roughness={0.95} />
      </mesh>

      <mesh position={[-0.22, 0.35, 0.15]} rotation={[-0.3, 0, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.65, 8]} />
        <meshStandardMaterial color="#3a2718" roughness={0.95} />
      </mesh>
      <mesh position={[0.22, 0.35, 0.15]} rotation={[-0.3, 0, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.65, 8]} />
        <meshStandardMaterial color="#3a2718" roughness={0.95} />
      </mesh>

      <mesh position={[-0.22, 0.05, -0.08]} castShadow>
        <cylinderGeometry args={[0.015, 0.015, 0.1, 8]} />
        <meshStandardMaterial color="#2a1708" roughness={0.95} />
      </mesh>
      <mesh position={[0.22, 0.05, -0.08]} castShadow>
        <cylinderGeometry args={[0.015, 0.015, 0.1, 8]} />
        <meshStandardMaterial color="#2a1708" roughness={0.95} />
      </mesh>
      <mesh position={[-0.22, 0.05, 0.18]} castShadow>
        <cylinderGeometry args={[0.015, 0.015, 0.1, 8]} />
        <meshStandardMaterial color="#2a1708" roughness={0.95} />
      </mesh>
      <mesh position={[0.22, 0.05, 0.18]} castShadow>
        <cylinderGeometry args={[0.015, 0.015, 0.1, 8]} />
        <meshStandardMaterial color="#2a1708" roughness={0.95} />
      </mesh>
    </group>
  )
}
