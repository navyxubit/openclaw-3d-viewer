import { Text } from '@react-three/drei'

interface DeskProps {
  position: [number, number, number]
  label?: string
}

export function Desk({ position, label }: DeskProps) {
  return (
    <group position={position}>
      {/* Desk */}
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.06, 0.8]} />
        <meshStandardMaterial color="#8B7355" roughness={0.7} />
      </mesh>
      {/* Desk legs */}
      {[-0.6, 0.6].map((x) =>
        [-0.3, 0.3].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.2, z]} castShadow>
            <boxGeometry args={[0.05, 0.4, 0.05]} />
            <meshStandardMaterial color="#555" metalness={0.5} />
          </mesh>
        ))
      )}
      {/* Monitor */}
      <mesh position={[0, 0.65, -0.2]} castShadow>
        <boxGeometry args={[0.5, 0.35, 0.02]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
      {/* Monitor stand */}
      <mesh position={[0, 0.46, -0.2]}>
        <boxGeometry args={[0.05, 0.05, 0.1]} />
        <meshStandardMaterial color="#333" metalness={0.5} />
      </mesh>
      {/* Keyboard */}
      <mesh position={[0, 0.45, 0.15]}>
        <boxGeometry args={[0.35, 0.02, 0.12]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      {label && (
        <Text position={[0, 0.05, 0.5]} fontSize={0.12} color="#666" anchorX="center">
          {label}
        </Text>
      )}
    </group>
  )
}

interface RoomProps {
  position: [number, number, number]
  size: [number, number, number]
  label?: string
  color?: string
}

export function Room({ position, size, label, color = '#f5f5f5' }: RoomProps) {
  const [w, h, d] = size
  const wallThickness = 0.1

  return (
    <group position={position}>
      {/* Floor */}
      <mesh position={[0, 0.01, 0]} receiveShadow>
        <boxGeometry args={[w, 0.02, d]} />
        <meshStandardMaterial color="#e8e4df" />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, h / 2, -d / 2]} castShadow receiveShadow>
        <boxGeometry args={[w, h, wallThickness]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Front wall (with door opening) */}
      <mesh position={[0, h / 2, d / 2]} receiveShadow>
        <boxGeometry args={[w, h, wallThickness]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Left wall */}
      <mesh position={[-w / 2, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[wallThickness, h, d]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Right wall */}
      <mesh position={[w / 2, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[wallThickness, h, d]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Ceiling */}
      <mesh position={[0, h, 0]}>
        <boxGeometry args={[w, wallThickness, d]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      {label && (
        <Text position={[0, h + 0.3, 0]} fontSize={0.3} color="#333" anchorX="center">
          {label}
        </Text>
      )}
    </group>
  )
}

export function Office() {
  return (
    <group>
      {/* Main floor */}
      <mesh position={[0, 0, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 30]} />
        <meshStandardMaterial color="#e8e4df" />
      </mesh>

      {/* Boss Office */}
      <Room position={[-12, 0, 6]} size={[6, 3, 5]} label="🕴️ 老板办公室" color="#e8e0d5" />

      {/* Secretary Office (Yuzu) */}
      <Room position={[-5, 0, 6]} size={[4, 2.8, 4]} label="🍊 秘书办公室" color="#fff5e6" />

      {/* Dev Lead Office */}
      <Room position={[-11, 0, -3]} size={[5, 2.8, 5]} label="💻 开发总监办公室" color="#e6f0ff" />

      {/* Ops Lead Office */}
      <Room position={[8, 0, 6]} size={[5, 2.8, 5]} label="📢 运营总监办公室" color="#fff0e6" />

      {/* Meeting Room */}
      <group position={[0, 0, 10]}>
        <mesh position={[0, 0.05, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[10, 7]} />
          <meshStandardMaterial color="#e8e4df" />
        </mesh>
        {/* Meeting table */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[2.5, 2.5, 0.1, 32]} />
          <meshStandardMaterial color="#8B7355" roughness={0.6} />
        </mesh>
        {/* Chairs around table */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2
          const x = Math.sin(angle) * 3.5
          const z = Math.cos(angle) * 3.5
          return (
            <mesh key={i} position={[x, 0.25, z]} castShadow>
              <boxGeometry args={[0.5, 0.5, 0.5]} />
              <meshStandardMaterial color="#555" />
            </mesh>
          )
        })}
        <Text position={[0, 2, 0]} fontSize={0.4} color="#666" anchorX="center">
          📅 会议室
        </Text>
      </group>

      {/* Dev Team Workdesks */}
      <Desk position={[-4, 0, -6]} label="📋" />
      <Desk position={[-1, 0, -6]} label="🎨" />
      <Desk position={[-4, 0, -9]} label="⚙️" />
      <Desk position={[-1, 0, -9]} label="🔍" />
      <Desk position={[3, 0, -7.5]} label="🖥️" />

      {/* Ops Team Workdesks */}
      <Desk position={[5, 0, -6]} label="💡" />
      <Desk position={[8, 0, -6]} label="✍️" />
      <Desk position={[5, 0, -9]} label="📱" />
      <Desk position={[8, 0, -9]} label="📊" />

      {/* Area Labels */}
      <Text position={[-2.5, 0.02, -7.5]} fontSize={0.4} color="#3b82f6" anchorX="center" rotation={[-Math.PI / 2, 0, 0]}>
        💻 开发团队工位区
      </Text>
      <Text position={[6.5, 0.02, -7.5]} fontSize={0.4} color="#f97316" anchorX="center" rotation={[-Math.PI / 2, 0, 0]}>
        📢 运营团队工位区
      </Text>

      {/* Corridor/path markers */}
      {[-10, -5, 0, 5, 10].map((x) => (
        <mesh key={x} position={[x, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.1, 20]} />
          <meshBasicMaterial color="#ddd" transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  )
}
