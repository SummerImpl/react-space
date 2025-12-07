import './PhaseSelector.css'

interface PhaseSelectorProps {
  currentPhase: number
  onPhaseChange: (phase: number) => void
}

interface Phase {
  id: number
  title: string
  description: string
  level: string
}

const phases: Phase[] = [
  {
    id: 1,
    title: '阶段一：基础入门',
    description: 'JSX、组件、Props、State、事件处理',
    level: '初级',
  },
  {
    id: 2,
    title: '阶段二：进阶提升',
    description: 'Hooks、表单处理、API请求、路由',
    level: '中级',
  },
  {
    id: 3,
    title: '阶段三：高级技巧',
    description: '状态管理、性能优化、自定义Hooks',
    level: '高级',
  },
  {
    id: 4,
    title: '阶段四：大型项目',
    description: '企业级架构、最佳实践、完整项目',
    level: '专家',
  },
]

function PhaseSelector({ currentPhase, onPhaseChange }: PhaseSelectorProps) {
  return (
    <div className="phase-selector">
      <div className="container">
        <h2>选择学习阶段</h2>
        <div className="phase-grid">
          {phases.map((phase) => (
            <div
              key={phase.id}
              className={`phase-card ${currentPhase === phase.id ? 'active' : ''}`}
              onClick={() => onPhaseChange(phase.id)}
            >
              <div className="phase-level">{phase.level}</div>
              <h3>{phase.title}</h3>
              <p>{phase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PhaseSelector
