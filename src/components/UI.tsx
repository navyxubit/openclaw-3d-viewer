import { useAgentStore, STATUS_COLORS, STATUS_EMOJI } from '../store/agentStore'

const STATUS_LABELS: Record<string, string> = {
  working: '工作中',
  idle: '空闲',
  dreaming: '思考中',
  researching: '调查中',
  learning: '学习中',
  chatting: '沟通中',
  offline: '离线',
}

export function StatusLegend() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 20,
        right: 20,
        background: 'rgba(10, 20, 40, 0.9)',
        backdropFilter: 'blur(10px)',
        padding: '16px 20px',
        borderRadius: 16,
        color: '#fff',
        fontFamily: 'Inter, Noto Sans SC, sans-serif',
        fontSize: 13,
        minWidth: 160,
        zIndex: 100,
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        border: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: 12, fontSize: 14 }}>
        📊 Agent 状态
      </div>
      {Object.entries(STATUS_COLORS).map(([status, color]) => (
        <div key={status} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: color,
              boxShadow: `0 0 8px ${color}`,
            }}
          />
          <span>
            {STATUS_EMOJI[status as keyof typeof STATUS_EMOJI]} {STATUS_LABELS[status]}
          </span>
        </div>
      ))}
    </div>
  )
}

export function EventLog() {
  const events = useAgentStore((s) => s.events)

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 20,
        left: 20,
        right: 200,
        background: 'rgba(10, 20, 40, 0.85)',
        backdropFilter: 'blur(10px)',
        padding: '12px 16px',
        borderRadius: 12,
        color: '#fff',
        fontFamily: 'Inter, Noto Sans SC, sans-serif',
        fontSize: 12,
        maxHeight: 120,
        overflowY: 'auto',
        zIndex: 100,
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        border: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: 8, color: '#94a3b8' }}>
        📋 事件日志
      </div>
      {events.length === 0 ? (
        <div style={{ color: '#64748b' }}>暂无事件... 点击任意 Agent 可模拟沟通</div>
      ) : (
        events.slice(0, 10).map((event) => (
          <div
            key={event.id}
            style={{
              marginBottom: 6,
              padding: '4px 8px',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: 6,
              borderLeft: `3px solid ${event.type === 'interaction' ? '#3b82f6' : '#22c55e'}`,
            }}
          >
            <span style={{ color: '#94a3b8', marginRight: 8 }}>
              {event.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
            {event.message}
          </div>
        ))
      )}
    </div>
  )
}

export function AgentDetail() {
  const agents = useAgentStore((s) => s.agents)
  const selectedAgentId = useAgentStore((s) => s.selectedAgentId)
  const setSelectedAgent = useAgentStore((s) => s.setSelectedAgent)
  const simulateInteraction = useAgentStore((s) => s.simulateInteraction)
  const randomizeStatuses = useAgentStore((s) => s.randomizeStatuses)

  if (!selectedAgentId) return null

  const agent = agents.find((a) => a.id === selectedAgentId)
  if (!agent) return null

  const otherAgents = agents.filter((a) => a.id !== selectedAgentId)

  return (
    <div
      style={{
        position: 'fixed',
        top: '50%',
        right: 20,
        transform: 'translateY(-50%)',
        background: 'rgba(10, 20, 40, 0.95)',
        backdropFilter: 'blur(15px)',
        padding: '20px 24px',
        borderRadius: 20,
        color: '#fff',
        fontFamily: 'Inter, Noto Sans SC, sans-serif',
        fontSize: 13,
        width: 260,
        zIndex: 100,
        boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
        border: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 22 }}>
          {agent.emoji}
        </div>
        <button
          onClick={() => setSelectedAgent(null)}
          style={{
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            color: '#fff',
            borderRadius: '50%',
            width: 28,
            height: 28,
            cursor: 'pointer',
            fontSize: 16,
          }}
        >
          ✕
        </button>
      </div>

      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{agent.name}</div>
      <div style={{ color: '#94a3b8', marginBottom: 16 }}>{agent.role}</div>

      <div style={{ marginBottom: 16 }}>
        <div
          style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: 20,
            background: STATUS_COLORS[agent.status] + '30',
            color: STATUS_COLORS[agent.status],
            border: `1px solid ${STATUS_COLORS[agent.status]}`,
            fontWeight: 600,
          }}
        >
          {STATUS_EMOJI[agent.status]} {STATUS_LABELS[agent.status]}
        </div>
      </div>

      <div style={{ color: '#64748b', marginBottom: 4 }}>位置</div>
      <div style={{ fontFamily: 'monospace', marginBottom: 16 }}>
        [{agent.position[0].toFixed(1)}, {agent.position[1].toFixed(1)}, {agent.position[2].toFixed(1)}]
      </div>

      <div style={{ marginBottom: 16 }}>
        <div style={{ color: '#64748b', marginBottom: 8 }}>与此人沟通</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {otherAgents.slice(0, 6).map((other) => (
            <button
              key={other.id}
              onClick={() => simulateInteraction(agent.id, other.id)}
              style={{
                background: 'rgba(59, 130, 246, 0.2)',
                border: '1px solid rgba(59, 130, 246, 0.4)',
                color: '#93c5fd',
                borderRadius: 8,
                padding: '4px 10px',
                cursor: 'pointer',
                fontSize: 12,
              }}
            >
              {other.emoji} {other.name}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={randomizeStatuses}
        style={{
          width: '100%',
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          border: 'none',
          color: '#fff',
          borderRadius: 10,
          padding: '10px',
          cursor: 'pointer',
          fontWeight: 600,
          fontSize: 13,
        }}
      >
        🎲 随机改变所有状态
      </button>
    </div>
  )
}

export function TitleBar() {
  const isConnected = useAgentStore((s) => s.isConnected)
  const lastSyncTime = useAgentStore((s) => s.lastSyncTime)

  return (
    <div
      style={{
        position: 'fixed',
        top: 20,
        left: 20,
        background: 'rgba(10, 20, 40, 0.9)',
        backdropFilter: 'blur(10px)',
        padding: '12px 20px',
        borderRadius: 14,
        color: '#fff',
        fontFamily: 'Inter, Noto Sans SC, sans-serif',
        fontSize: 16,
        fontWeight: 700,
        zIndex: 100,
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        border: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <span style={{ fontSize: 24 }}>🎮</span>
      OpenClaw 3D Agent 可视化系统
      <div
        style={{
          marginLeft: 12,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          fontSize: 12,
          fontWeight: 500,
          padding: '4px 10px',
          borderRadius: 20,
          background: isConnected ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
          color: isConnected ? '#4ade80' : '#f87171',
          border: `1px solid ${isConnected ? 'rgba(34, 197, 94, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: isConnected ? '#4ade80' : '#f87171',
            boxShadow: isConnected ? '0 0 8px #4ade80' : '0 0 8px #f87171',
          }}
        />
        {isConnected ? '已连接' : '未连接'}
        {lastSyncTime && (
          <span style={{ opacity: 0.7, marginLeft: 4 }}>
            {lastSyncTime.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        )}
      </div>
    </div>
  )
}

export function ControlsHelp() {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 150,
        right: 20,
        background: 'rgba(10, 20, 40, 0.8)',
        backdropFilter: 'blur(10px)',
        padding: '12px 16px',
        borderRadius: 12,
        color: '#94a3b8',
        fontFamily: 'Inter, Noto Sans SC, sans-serif',
        fontSize: 11,
        zIndex: 100,
        border: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <div style={{ color: '#64748b', marginBottom: 6 }}>🕹️ 操作说明</div>
      <div>🖱️ 左键拖拽：旋转视角</div>
      <div>🖱️ 右键拖拽：平移</div>
      <div>🔍 滚轮：缩放</div>
      <div>👆 点击 Agent：查看详情</div>
    </div>
  )
}
