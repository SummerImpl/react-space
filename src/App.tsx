import { useState } from 'react'
import './App.css'
import PhaseSelector from './components/PhaseSelector'

// 导入各阶段的主组件
import Phase1Main from './phase-1-basics/Phase1Main'
import Phase2Main from './phase-2-intermediate/Phase2Main'
import Phase3Main from './phase-3-advanced/Phase3Main'
import Phase4Main from './phase-4-large-project/Phase4Main'

function App() {
  const [currentPhase, setCurrentPhase] = useState(1)

  const renderPhase = () => {
    switch (currentPhase) {
      case 1:
        return <Phase1Main />
      case 2:
        return <Phase2Main />
      case 3:
        return <Phase3Main />
      case 4:
        return <Phase4Main />
      default:
        return <Phase1Main />
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚀 React + TypeScript 学习之旅</h1>
        <p>从零基础到大型项目开发</p>
      </header>

      <PhaseSelector currentPhase={currentPhase} onPhaseChange={setCurrentPhase} />

      <main className="app-main">
        {renderPhase()}
      </main>
    </div>
  )
}

export default App
