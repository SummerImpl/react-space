import { useState } from 'react'
import './Phase1.css'
import HelloWorld from './lessons/01-HelloWorld'
import JSXBasics from './lessons/02-JSXBasics'
import ComponentProps from './lessons/03-ComponentProps'
import StateExample from './lessons/04-StateExample'
import EventHandling from './lessons/05-EventHandling'
import ConditionalRendering from './lessons/06-ConditionalRendering'
import ListRendering from './lessons/07-ListRendering'

interface Lesson {
  id: number
  title: string
  component: React.ComponentType
  concepts: string[]
}

const lessons: Lesson[] = [
  {
    id: 1,
    title: '01 - Hello World 第一个组件',
    component: HelloWorld,
    concepts: ['组件基础', '函数组件', 'JSX语法'],
  },
  {
    id: 2,
    title: '02 - JSX 基础语法',
    component: JSXBasics,
    concepts: ['JSX表达式', '样式绑定', '属性使用'],
  },
  {
    id: 3,
    title: '03 - Props 组件传参',
    component: ComponentProps,
    concepts: ['Props传递', 'TypeScript接口', '父子组件通信'],
  },
  {
    id: 4,
    title: '04 - State 状态管理',
    component: StateExample,
    concepts: ['useState Hook', '状态更新', '响应式数据'],
  },
  {
    id: 5,
    title: '05 - 事件处理',
    component: EventHandling,
    concepts: ['事件绑定', '事件处理函数', '事件对象'],
  },
  {
    id: 6,
    title: '06 - 条件渲染',
    component: ConditionalRendering,
    concepts: ['条件判断', '三元运算符', '&&运算符'],
  },
  {
    id: 7,
    title: '07 - 列表渲染',
    component: ListRendering,
    concepts: ['map函数', 'key属性', '数组遍历'],
  },
]

function Phase1Main() {
  const [selectedLesson, setSelectedLesson] = useState(1)

  const currentLesson = lessons.find((lesson) => lesson.id === selectedLesson)
  const LessonComponent = currentLesson?.component

  return (
    <div className="phase1-container">
      <div className="container">
        <div className="phase-header">
          <h2>📚 阶段一：React 基础入门</h2>
          <p>学习 React 的核心概念和基础语法</p>
        </div>

        <div className="lesson-layout">
          <aside className="lesson-sidebar">
            <h3>课程目录</h3>
            {lessons.map((lesson) => (
              <div
                key={lesson.id}
                className={`lesson-item ${selectedLesson === lesson.id ? 'active' : ''}`}
                onClick={() => setSelectedLesson(lesson.id)}
              >
                <div className="lesson-title">{lesson.title}</div>
                <div className="lesson-concepts">
                  {lesson.concepts.map((concept, index) => (
                    <span key={index} className="concept-tag">
                      {concept}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </aside>

          <main className="lesson-content">
            {LessonComponent && <LessonComponent />}
          </main>
        </div>
      </div>
    </div>
  )
}

export default Phase1Main
