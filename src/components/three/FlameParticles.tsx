import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useCampfireStore } from '@/store/campfire'

interface ParticleData {
  velocity: THREE.Vector3
  life: number
  maxLife: number
  size: number
  baseColor: THREE.Color
}

export function FlameParticles() {
  const pointsRef = useRef<THREE.Points>(null)
  const particleData = useRef<ParticleData[]>([])
  const fireIntensity = useCampfireStore((s) => s.fireIntensity)
  const maxParticles = 150

  const { positions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(maxParticles * 3)
    const col = new Float32Array(maxParticles * 3)
    const sz = new Float32Array(maxParticles)
    for (let i = 0; i < maxParticles; i++) {
      pos[i * 3] = 0
      pos[i * 3 + 1] = -100
      pos[i * 3 + 2] = 0
      col[i * 3] = 1
      col[i * 3 + 1] = 0.5
      col[i * 3 + 2] = 0.1
      sz[i] = 0
      particleData.current.push({
        velocity: new THREE.Vector3(),
        life: 0,
        maxLife: 1,
        size: 0,
        baseColor: new THREE.Color(),
      })
    }
    return { positions: pos, colors: col, sizes: sz }
  }, [])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    const intensity = fireIntensity / 100
    const spawnRate = Math.floor(intensity * 4) + 1
    const geo = pointsRef.current.geometry
    const posAttr = geo.attributes.position as THREE.BufferAttribute
    const colAttr = geo.attributes.color as THREE.BufferAttribute
    const sizeAttr = geo.attributes.size as THREE.BufferAttribute

    for (let i = 0; i < maxParticles; i++) {
      const p = particleData.current[i]
      if (p.life > 0) {
        p.life -= delta
        if (p.life <= 0) {
          posAttr.setXYZ(i, 0, -100, 0)
          sizeAttr.setX(i, 0)
        } else {
          const idx = i * 3
          const x = posAttr.getX(i)
          const y = posAttr.getY(i)
          const z = posAttr.getZ(i)
          posAttr.setXYZ(
            i,
            x + p.velocity.x * delta,
            y + p.velocity.y * delta,
            z + p.velocity.z * delta,
          )
          p.velocity.y += delta * 0.5
          p.velocity.x += (Math.random() - 0.5) * delta * 0.3
          p.velocity.z += (Math.random() - 0.5) * delta * 0.3
          const lifeRatio = p.life / p.maxLife
          const flicker = 0.8 + Math.sin(state.clock.elapsedTime * 10 + i) * 0.2
          const finalSize = p.size * lifeRatio * flicker * intensity
          sizeAttr.setX(i, finalSize)
          const color = new THREE.Color()
          if (lifeRatio > 0.6) {
            color.setRGB(1, 0.9 - (1 - lifeRatio) * 0.5, 0.3)
          } else if (lifeRatio > 0.3) {
            color.setRGB(1, 0.4 + lifeRatio * 0.3, 0.05)
          } else {
            color.setRGB(0.8, 0.2, 0.02)
          }
          colAttr.setXYZ(i, color.r, color.g, color.b)
        }
      }
    }

    for (let s = 0; s < spawnRate; s++) {
      for (let i = 0; i < maxParticles; i++) {
        if (particleData.current[i].life <= 0) {
          const angle = Math.random() * Math.PI * 2
          const radius = Math.random() * 0.3
          const x = Math.cos(angle) * radius
          const z = Math.sin(angle) * radius
          const y = 0.2 + Math.random() * 0.1
          posAttr.setXYZ(i, x, y, z)
          const p = particleData.current[i]
          p.velocity.set(
            (Math.random() - 0.5) * 0.3,
            0.8 + Math.random() * 0.6,
            (Math.random() - 0.5) * 0.3,
          )
          p.life = 0.6 + Math.random() * 0.6
          p.maxLife = p.life
          p.size = 0.3 + Math.random() * 0.3
          colAttr.setXYZ(i, 1, 0.8, 0.3)
          sizeAttr.setX(i, p.size)
          break
        }
      }
    }

    posAttr.needsUpdate = true
    colAttr.needsUpdate = true
    sizeAttr.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.4}
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  )
}
