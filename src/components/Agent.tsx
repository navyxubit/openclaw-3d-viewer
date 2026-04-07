import { useRef, useState, useMemo } from 'react'
import { Html, useCursor } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Agent as AgentType } from '../store/agentStore'
import { STATUS_COLORS } from '../store/agentStore'

interface AgentProps {
  agent: AgentType
  isSelected: boolean
  onClick: () => void
  onSimulateInteraction: (id: string) => void
}

export function Agent({ agent, isSelected, onClick, onSimulateInteraction }: AgentProps) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const [currentPos, setCurrentPos] = useState<[number, number, number]>(agent.position)
  
  useCursor(hovered)

  useFrame((_, delta) => {
    if (!groupRef.current) return

    if (agent.isWalking && agent.targetPosition) {
      const [tx, , tz] = agent.targetPosition
      const [cx, cy, cz] = currentPos
      const speed = 3 * delta
      const dx = tx - cx
      const dz = tz - cz
      const dist = Math.sqrt(dx * dx + dz * dz)

      if (dist > 0.05) {
        const moveX = (dx / dist) * Math.min(speed, dist)
        const moveZ = (dz / dist) * Math.min(speed, dist)
        setCurrentPos([cx + moveX, cy, cz + moveZ])
        // Walking animation - bob up and down
        groupRef.current.position.y = Math.sin(Date.now() * 0.015) * 0.08
      }
    } else if (!agent.isWalking) {
      // Smooth return to position
      const [cx, cy, cz] = currentPos
      const [tx, , tz] = agent.position
      const dx = tx - cx
      const dz = tz - cz
      const dist = Math.sqrt(dx * dx + dz * dz)
      if (dist > 0.01) {
        const speed = 5 * delta
        setCurrentPos([cx + dx * speed * delta * 10, cy, cz + dz * speed * delta * 10])
      } else {
        setCurrentPos([tx, 0, tz])
        groupRef.current.position.y = 0
      }
    }
  })

  // Update group position from currentPos
  if (groupRef.current) {
    groupRef.current.position.set(currentPos[0], currentPos[1], currentPos[2])
  }

  const statusColor = STATUS_COLORS[agent.status]
  const emissiveColor = useMemo(() => new THREE.Color(statusColor), [statusColor])

  return (
    <group
      ref={groupRef}
      position={agent.position}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Status glow */}
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial
          color={statusColor}
          emissive={emissiveColor}
          emissiveIntensity={hovered || isSelected ? 0.8 : 0.4}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Selection ring */}
      {isSelected && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.4, 0.5, 32]} />
          <meshBasicMaterial color="#3b82f6" side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Body */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 0.5, 8]} />
        <meshStandardMaterial color={statusColor} emissive={emissiveColor} emissiveIntensity={0.3} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#fcd5b8" />
      </mesh>

      {/* Label */}
      <Html position={[0, 1.7, 0]} center distanceFactor={8}>
        <div
          style={{
            background: 'rgba(0,0,0,0.75)',
            color: '#fff',
            padding: '4px 10px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            border: `2px solid ${statusColor}`,
            boxShadow: `0 0 10px ${statusColor}80`,
            cursor: 'pointer',
            userSelect: 'none',
          }}
          onClick={(e) => {
            e.stopPropagation()
            onSimulateInteraction(agent.id)
          }}
          title="点击模拟与此人沟通"
        >
          {agent.emoji} {agent.name}
          <div style={{ fontSize: '9px', opacity: 0.7, marginTop: 2 }}>
            {agent.status === 'working' && '💻工作中'}
            {agent.status === 'idle' && '😴空闲中'}
            {agent.status === 'dreaming' && '💭思考中'}
            {agent.status === 'researching' && '🔍调查中'}
            {agent.status === 'learning' && '📚学习中'}
            {agent.status === 'chatting' && '💬沟通中'}
            {agent.status === 'offline' && '❌离线'}
          </div>
        </div>
      </Html>
    </group>
  )
}
