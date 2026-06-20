import { useRef, useState } from 'react'
import * as THREE from 'three'
import { useThree, useFrame } from '@react-three/fiber'
import { useCampfireStore, PlaceableItem } from '@/store/campfire'
import { FoldingChair } from './FoldingChair'
import { PicnicMat } from './PicnicMat'
import { FairyLights } from './FairyLights'

interface DraggableItemProps {
  item: PlaceableItem
  isDragging: boolean
  onDragStart: (id: string) => void
  onDragEnd: () => void
}

function DraggableItem({ item, isDragging, onDragStart, onDragEnd }: DraggableItemProps) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const updateItemPosition = useCampfireStore((s) => s.updateItemPosition)
  const { camera, raycaster, pointer } = useThree()
  const groundPlane = useRef(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0))

  useFrame(() => {
    if (isDragging && groupRef.current) {
      raycaster.setFromCamera(pointer, camera)
      const intersectPoint = new THREE.Vector3()
      raycaster.ray.intersectPlane(groundPlane.current, intersectPoint)
      if (intersectPoint) {
        intersectPoint.y = 0
        const currentPos = groupRef.current.position
        currentPos.lerp(intersectPoint, 0.3)
        updateItemPosition(item.id, [currentPos.x, currentPos.y, currentPos.z])
      }
    }
  })

  const handlePointerDown = (e: any) => {
    e.stopPropagation()
    onDragStart(item.id)
  }

  const handlePointerUp = (e: any) => {
    e.stopPropagation()
    onDragEnd()
  }

  const handlePointerOver = (e: any) => {
    e.stopPropagation()
    setHovered(true)
    document.body.style.cursor = 'grab'
  }

  const handlePointerOut = () => {
    setHovered(false)
    if (!isDragging) {
      document.body.style.cursor = 'default'
    }
  }

  const renderItem = () => {
    switch (item.type) {
      case 'foldingChair':
        return <FoldingChair />
      case 'picnicMat':
        return <PicnicMat />
      case 'fairyLights':
        return <FairyLights />
      default:
        return null
    }
  }

  return (
    <group
      ref={groupRef}
      position={item.position}
      rotation={item.rotation as unknown as THREE.Euler}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {renderItem()}
      {hovered && !isDragging && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.4, 0.5, 32]} />
          <meshBasicMaterial color="#ffaa00" transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
      )}
      {isDragging && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.4, 0.55, 32]} />
          <meshBasicMaterial color="#ff6600" transparent opacity={0.7} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  )
}

export function PlaceableItems() {
  const placeableItems = useCampfireStore((s) => s.placeableItems)
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const { gl } = useThree()

  const handleDragStart = (id: string) => {
    setDraggingId(id)
    gl.domElement.style.cursor = 'grabbing'
  }

  const handleDragEnd = () => {
    setDraggingId(null)
    gl.domElement.style.cursor = 'default'
  }

  return (
    <group>
      {placeableItems.map((item) => (
        <DraggableItem
          key={item.id}
          item={item}
          isDragging={draggingId === item.id}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        />
      ))}
    </group>
  )
}
