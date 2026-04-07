import { create } from 'zustand'

export type AgentStatus = 'working' | 'idle' | 'dreaming' | 'researching' | 'learning' | 'chatting' | 'offline'

export interface Agent {
  id: string
  name: string
  emoji: string
  role: string
  status: AgentStatus
  position: [number, number, number]
  targetPosition?: [number, number, number] | null
  isWalking?: boolean
}

export interface AgentEvent {
  id: string
  type: 'interaction' | 'status_change'
  agents: string[]
  message: string
  timestamp: Date
}

const STATUS_COLORS: Record<AgentStatus, string> = {
  working: '#22c55e',
  idle: '#eab308',
  dreaming: '#3b82f6',
  researching: '#f97316',
  learning: '#a855f7',
  chatting: '#ec4899',
  offline: '#6b7280',
}

const STATUS_EMOJI: Record<AgentStatus, string> = {
  working: '💻',
  idle: '😴',
  dreaming: '💭',
  researching: '🔍',
  learning: '📚',
  chatting: '💬',
  offline: '❌',
}

export const AGENTS: Agent[] = [
  { id: 'dev-lead', name: '开发总监', emoji: '💻', role: '开发团队负责人', status: 'idle', position: [-10, 0, -2] },
  { id: 'dev-pm', name: '产品经理', emoji: '📋', role: '产品经理', status: 'working', position: [-4, 0, -6] },
  { id: 'dev-frontend', name: '前端开发', emoji: '🎨', role: '前端开发', status: 'working', position: [-1, 0, -6] },
  { id: 'dev-backend', name: '后端开发', emoji: '⚙️', role: '后端开发', status: 'idle', position: [-4, 0, -9] },
  { id: 'dev-test', name: '测试工程师', emoji: '🔍', role: '测试工程师', status: 'researching', position: [-1, 0, -9] },
  { id: 'dev-ops', name: '运维工程师', emoji: '🖥️', role: '运维工程师', status: 'offline', position: [3, 0, -7.5] },
  { id: 'ops-lead', name: '运营总监', emoji: '📢', role: '运营团队负责人', status: 'idle', position: [8, 0, 8] },
  { id: 'ops-planner', name: '内容策划', emoji: '💡', role: '内容策划', status: 'learning', position: [5, 0, -6] },
  { id: 'ops-editor', name: '内容编辑', emoji: '✍️', role: '内容编辑', status: 'working', position: [8, 0, -6] },
  { id: 'ops-social', name: '社交媒体运营', emoji: '📱', role: '社交媒体运营', status: 'chatting', position: [5, 0, -9] },
  { id: 'ops-analytics', name: '数据分析', emoji: '📊', role: '数据分析', status: 'dreaming', position: [8, 0, -9] },
  { id: 'yuzu', name: '柚子', emoji: '🍊', role: '首席秘书', status: 'idle', position: [-5, 0, 8] },
]

const ALL_STATUSES: AgentStatus[] = ['working', 'idle', 'dreaming', 'researching', 'learning', 'chatting', 'offline']

interface AgentStore {
  agents: Agent[]
  events: AgentEvent[]
  selectedAgentId: string | null
  setAgentStatus: (id: string, status: AgentStatus) => void
  setAgentPosition: (id: string, position: [number, number, number]) => void
  setSelectedAgent: (id: string | null) => void
  simulateInteraction: (id1: string, id2: string) => void
  addEvent: (event: Omit<AgentEvent, 'id' | 'timestamp'>) => void
  randomizeStatuses: () => void
}

let eventIdCounter = 0

export const useAgentStore = create<AgentStore>((set, get) => ({
  agents: AGENTS,
  events: [],
  selectedAgentId: null,

  setAgentStatus: (id, status) => {
    set((state) => ({
      agents: state.agents.map((a) => (a.id === id ? { ...a, status } : a)),
    }))
  },

  setAgentPosition: (id, position) => {
    set((state) => ({
      agents: state.agents.map((a) => (a.id === id ? { ...a, position } : a)),
    }))
  },

  setSelectedAgent: (id) => {
    set({ selectedAgentId: id })
  },

  addEvent: (event) => {
    const newEvent: AgentEvent = {
      ...event,
      id: `event-${++eventIdCounter}`,
      timestamp: new Date(),
    }
    set((state) => ({
      events: [newEvent, ...state.events].slice(0, 50),
    }))
  },

  simulateInteraction: (id1, id2) => {
    const state = get()
    const agent1 = state.agents.find((a) => a.id === id1)
    const agent2 = state.agents.find((a) => a.id === id2)
    if (!agent1 || !agent2) return

    const pos1 = agent1.position
    const pos2 = agent2.position

    // Agent 1 walks to Agent 2
    set((s) => ({
      agents: s.agents.map((a) =>
        a.id === id1 ? { ...a, isWalking: true, targetPosition: [pos2[0] + 1.5, 0, pos2[2]] } :
        a.id === id2 ? { ...a, isWalking: true, targetPosition: [pos1[0] - 1.5, 0, pos1[2]] } : a
      ),
    }))

    setTimeout(() => {
      set((s) => ({
        agents: s.agents.map((a) =>
          a.id === id1 || a.id === id2 ? { ...a, status: 'chatting' as AgentStatus, isWalking: false, targetPosition: null } : a
        ),
      }))
      get().addEvent({
        type: 'interaction',
        agents: [id1, id2],
        message: `${agent1.name} 正在与 ${agent2.name} 沟通`,
      })
    }, 2000)

    // End conversation after 4 seconds
    setTimeout(() => {
      const randomStatus = () => ALL_STATUSES[Math.floor(Math.random() * ALL_STATUSES.length)]
      set((s) => ({
        agents: s.agents.map((a) =>
          a.id === id1 || a.id === id2 ? { ...a, status: randomStatus() } : a
        ),
      }))
    }, 6000)
  },

  randomizeStatuses: () => {
    set((state) => ({
      agents: state.agents.map((a) => ({
        ...a,
        status: ALL_STATUSES[Math.floor(Math.random() * ALL_STATUSES.length)],
      })),
    }))
  },
}))

export { STATUS_COLORS, STATUS_EMOJI }
