/**
 * 课程 04: State 状态管理
 *
 * 学习目标:
 * 1. 理解 State 的概念
 * 2. 学习使用 useState Hook
 * 3. 掌握状态更新的正确方式
 */

import { useState } from 'react'

function StateExample() {
  // 1. 简单的计数器状态
  const [count, setCount] = useState(0)

  // 2. 字符串状态
  const [name, setName] = useState('访客')

  // 3. 布尔状态
  const [isVisible, setIsVisible] = useState(true)

  // 4. 对象状态
  const [user, setUser] = useState({
    username: '小明',
    score: 0,
    level: 1,
  })

  // 5. 数组状态
  const [items, setItems] = useState<string[]>(['苹果', '香蕉', '橙子'])

  // 增加分数的函数
  const increaseScore = () => {
    setUser({
      ...user,
      score: user.score + 10,
      level: Math.floor(user.score / 50) + 1,
    })
  }

  // 添加水果的函数
  const addFruit = () => {
    const fruits = ['草莓', '葡萄', '西瓜', '芒果', '樱桃']
    const randomFruit = fruits[Math.floor(Math.random() * fruits.length)]
    setItems([...items, randomFruit])
  }

  return (
    <div className="lesson">
      <h1>04 - State 状态管理 🎯</h1>

      <section className="explanation">
        <h2>📖 概念讲解</h2>
        <p>
          State（状态）是组件内部的动态数据。当 State 改变时，组件会重新渲染。
          useState 是 React Hook，用于在函数组件中添加状态。
        </p>
        <div className="code-block">
          <pre>
{`const [state, setState] = useState(initialValue)

// state: 当前状态值
// setState: 更新状态的函数
// initialValue: 初始值`}
          </pre>
        </div>
      </section>

      <section className="demo">
        <h2>🎯 实践演示</h2>

        {/* 演示 1: 简单计数器 */}
        <div className="demo-box">
          <h3>1. 计数器（数字状态）</h3>
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <div
              style={{
                fontSize: '3rem',
                fontWeight: 'bold',
                color: '#667eea',
                margin: '20px 0',
              }}
            >
              {count}
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                onClick={() => setCount(count - 1)}
                style={{
                  padding: '10px 20px',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  backgroundColor: '#ff5252',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                }}
              >
                减少 -
              </button>
              <button
                onClick={() => setCount(0)}
                style={{
                  padding: '10px 20px',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  backgroundColor: '#9e9e9e',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                }}
              >
                重置
              </button>
              <button
                onClick={() => setCount(count + 1)}
                style={{
                  padding: '10px 20px',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  backgroundColor: '#4caf50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                }}
              >
                增加 +
              </button>
            </div>
          </div>
        </div>

        {/* 演示 2: 输入框状态 */}
        <div className="demo-box">
          <h3>2. 输入框（字符串状态）</h3>
          <div style={{ padding: '20px' }}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="输入你的名字"
              style={{
                padding: '10px',
                fontSize: '1rem',
                border: '2px solid #667eea',
                borderRadius: '5px',
                width: '100%',
                maxWidth: '300px',
              }}
            />
            <p style={{ marginTop: '15px', fontSize: '1.2rem' }}>
              你好，<strong style={{ color: '#667eea' }}>{name}</strong>！
            </p>
          </div>
        </div>

        {/* 演示 3: 切换显示 */}
        <div className="demo-box">
          <h3>3. 切换显示（布尔状态）</h3>
          <button
            onClick={() => setIsVisible(!isVisible)}
            style={{
              padding: '10px 20px',
              fontSize: '1rem',
              cursor: 'pointer',
              backgroundColor: '#ff9800',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              marginBottom: '15px',
            }}
          >
            {isVisible ? '隐藏' : '显示'}内容
          </button>
          {isVisible && (
            <div
              style={{
                padding: '20px',
                backgroundColor: '#fff3e0',
                borderRadius: '8px',
                border: '2px solid #ff9800',
              }}
            >
              <p>🎉 这是可以切换显示的内容！</p>
              <p>点击按钮可以控制我的显示和隐藏。</p>
            </div>
          )}
        </div>

        {/* 演示 4: 对象状态 */}
        <div className="demo-box">
          <h3>4. 游戏分数（对象状态）</h3>
          <div
            style={{
              padding: '20px',
              backgroundColor: '#e8f5e9',
              borderRadius: '8px',
            }}
          >
            <p><strong>玩家：</strong>{user.username}</p>
            <p><strong>分数：</strong>{user.score}</p>
            <p><strong>等级：</strong>Level {user.level}</p>
            <button
              onClick={increaseScore}
              style={{
                padding: '10px 20px',
                fontSize: '1rem',
                cursor: 'pointer',
                backgroundColor: '#4caf50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                marginTop: '10px',
              }}
            >
              获得 10 分 🎯
            </button>
          </div>
        </div>

        {/* 演示 5: 数组状态 */}
        <div className="demo-box">
          <h3>5. 水果列表（数组状态）</h3>
          <button
            onClick={addFruit}
            style={{
              padding: '10px 20px',
              fontSize: '1rem',
              cursor: 'pointer',
              backgroundColor: '#e91e63',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              marginBottom: '15px',
            }}
          >
            添加随机水果 🍎
          </button>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {items.map((item, index) => (
              <li
                key={index}
                style={{
                  padding: '10px',
                  margin: '5px 0',
                  backgroundColor: '#fce4ec',
                  borderRadius: '5px',
                  border: '1px solid #e91e63',
                }}
              >
                🍓 {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="practice">
        <h2>✏️ 练习任务</h2>
        <div className="task-box">
          <h3>任务 4: 创建待办事项</h3>
          <p>1. 创建一个输入框状态（用于输入待办事项）</p>
          <p>2. 创建一个数组状态（存储所有待办事项）</p>
          <p>3. 添加按钮，点击后将输入框的内容添加到数组中</p>
          <p>4. 在页面上显示所有待办事项</p>
        </div>
      </section>

      <section className="key-points">
        <h2>🔑 关键知识点</h2>
        <ul>
          <li>✅ State 改变时，组件会自动重新渲染</li>
          <li>✅ 不要直接修改 State，必须使用 setState 函数</li>
          <li>✅ 更新对象/数组时，应该创建新的对象/数组（使用扩展运算符 ...）</li>
          <li>✅ setState 可以接收新值，也可以接收函数：setState(prev =&gt; prev + 1)</li>
          <li>✅ 每次调用 useState 返回一个状态和更新函数的数组</li>
        </ul>
      </section>

      <section className="code-reference">
        <h2>📝 代码示例</h2>
        <div className="code-block">
          <pre>
{`// 基本用法
const [count, setCount] = useState(0)
setCount(count + 1)

// 对象状态（正确方式）
const [user, setUser] = useState({ name: 'Tom', age: 20 })
setUser({ ...user, age: 21 })  // ✅ 创建新对象

// 数组状态（正确方式）
const [list, setList] = useState([1, 2, 3])
setList([...list, 4])  // ✅ 创建新数组

// 使用函数更新（推荐）
setCount(prevCount => prevCount + 1)`}
          </pre>
        </div>
      </section>
    </div>
  )
}

export default StateExample
