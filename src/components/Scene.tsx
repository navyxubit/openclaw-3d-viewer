import { useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Office } from './Office'
import { Agent } from './Agent'
import { TitleBar, StatusLegend, EventLog, AgentDetail, ControlsHelp } from './UI'
import { useAgentStore } from '../store/agentStore'

function Agents() {
  const agents = useAgentStore((s) => s.agents)
  const selectedAgentId = useAgentStore((s) => s.selectedAgentId)
  const setSelectedAgent = useAgentStore((s) => s.setSelectedAgent)
  const simulateInteraction = useAgentStore((s) => s.simulateInteraction)

  return (
    <>
      {agents.map((agent) => (
        <Agent
          key={agent.id}
          agent={agent}
          isSelected={agent.id === selectedAgentId}
          onClick={() => setSelectedAgent(agent.id)}
          onSimulateInteraction={(id) => {
            const other = agents.find((a) => a.id !== id)
            if (other) {
              const candidates = agents.filter((a) => a.id !== id && a.id !== 'yuzu')
              if (candidates.length > 0) {
                const target = candidates[Math.floor(Math.random() * candidates.length)]
                simulateInteraction(id, target.id)
              }
            }
          }}
        />
      ))}
    </>
  )
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[10, 15, 10]}
        intensity={0.8}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      <pointLight position={[-10, 8, -10]} intensity={0.3} color="#fef3c7" />
      <pointLight position={[10, 8, -10]} intensity={0.3} color="#dbeafe" />
    </>
  )
}

// Sync with real OpenClaw agent statuses
function AgentStatusSync() {
  const fetchAgentStatuses = useAgentStore((s) => s.fetchAgentStatuses)

  useEffect(() => {
    // Initial fetch
    fetchAgentStatuses()

    // Poll every 3 seconds
    const interval = setInterval(() => {
      fetchAgentStatuses()
    }, 3000)

    return () => clearInterval(interval)
  }, [fetchAgentStatuses])

  return null
}

function DemoSimulation() {
  const simulateInteraction = useAgentStore((s) => s.simulateInteraction)
  const agents = useAgentStore((s) => s.agents)

  useEffect(() => {
    const ids = agents.map((a) => a.id).filter((id) => id !== 'yuzu')
    const interval = setInterval(() => {
      if (ids.length >= 2) {
        const id1 = ids[Math.floor(Math.random() * ids.length)]
        let id2 = ids[Math.floor(Math.random() * ids.length)]
        while (id2 === id1) {
          id2 = ids[Math.floor(Math.random() * ids.length)]
        }
        simulateInteraction(id1, id2)
      }
    }, 12000)

    return () => clearInterval(interval)
  }, [agents, simulateInteraction])

  return null
}

export function Scene() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: 'linear-gradient(135deg, #0f172a, #1e293b)' }}>
      <Canvas
        shadows
        camera={{ position: [20, 18, 20], fov: 50 }}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={['#0f172a']} />
        <fog attach="fog" args={['#0f172a', 30, 80]} />
        
        <Lighting />
        
        <Office />
        <Agents />
        <AgentStatusSync />
        <DemoSimulation />
        
        <OrbitControls
          enablePan
          enableZoom
          enableRotate
          minPolarAngle={0.2}
          maxPolarAngle={Math.PI / 2.2}
          minDistance={5}
          maxDistance={50}
          target={[0, 0, 0]}
        />
      </Canvas>

      {/* UI Overlays */}
      <TitleBar />
      <StatusLegend />
      <EventLog />
      <AgentDetail />
      <ControlsHelp />
    </div>
  )
}
