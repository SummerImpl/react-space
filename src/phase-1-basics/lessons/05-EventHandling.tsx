/**
 * 课程 05: 事件处理
 *
 * 学习目标:
 * 1. 学习 React 中的事件绑定
 * 2. 理解事件处理函数的写法
 * 3. 掌握常见的事件类型
 */

import { useState } from 'react'

function EventHandling() {
  const [clickCount, setClickCount] = useState(0)
  const [inputValue, setInputValue] = useState('')
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [selectedColor, setSelectedColor] = useState('#667eea')

  // 点击事件处理
  const handleClick = () => {
    setClickCount(clickCount + 1)
    alert('按钮被点击了！')
  }

  // 输入事件处理
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value)
  }

  // 鼠标移动事件
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    setMousePosition({
      x: event.clientX,
      y: event.clientY,
    })
  }

  // 表单提交事件
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault() // 阻止默认行为
    alert(`提交的内容：${inputValue}`)
  }

  // 键盘事件
  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      alert(`你按下了回车键，输入内容：${inputValue}`)
    }
  }

  return (
    <div className="lesson">
      <h1>05 - 事件处理 ⚡</h1>

      <section className="explanation">
        <h2>📖 概念讲解</h2>
        <p>
          React 中的事件处理与 DOM 事件类似，但有一些语法差异：
        </p>
        <ul>
          <li>React 事件使用驼峰命名：onClick, onChange, onSubmit</li>
          <li>事件处理函数传递的是函数本身，不是字符串</li>
          <li>需要显式调用 preventDefault() 来阻止默认行为</li>
        </ul>
      </section>

      <section className="demo">
        <h2>🎯 实践演示</h2>

        {/* 演示 1: 点击事件 */}
        <div className="demo-box">
          <h3>1. onClick - 点击事件</h3>
          <p>点击次数：<strong>{clickCount}</strong></p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={handleClick}
              style={{
                padding: '10px 20px',
                fontSize: '1rem',
                cursor: 'pointer',
                backgroundColor: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
              }}
            >
              点击弹出提示
            </button>
            <button
              onClick={() => setClickCount(clickCount + 1)}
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
              增加计数
            </button>
            <button
              onClick={() => setClickCount(0)}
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
              重置
            </button>
          </div>
        </div>

        {/* 演示 2: 输入事件 */}
        <div className="demo-box">
          <h3>2. onChange - 输入事件</h3>
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="输入内容后按回车"
            style={{
              padding: '10px',
              fontSize: '1rem',
              border: '2px solid #667eea',
              borderRadius: '5px',
              width: '100%',
              maxWidth: '400px',
            }}
          />
          <p style={{ marginTop: '10px' }}>
            你输入的内容：<strong style={{ color: '#667eea' }}>{inputValue}</strong>
          </p>
          <p style={{ fontSize: '0.9rem', color: '#666' }}>
            💡 提示：按回车键会触发特殊效果
          </p>
        </div>

        {/* 演示 3: 鼠标事件 */}
        <div className="demo-box">
          <h3>3. onMouseMove - 鼠标移动事件</h3>
          <div
            onMouseMove={handleMouseMove}
            style={{
              padding: '40px',
              backgroundColor: '#e3f2fd',
              borderRadius: '8px',
              textAlign: 'center',
              cursor: 'crosshair',
            }}
          >
            <p>在这个区域移动鼠标</p>
            <p>
              鼠标位置：X: <strong>{mousePosition.x}</strong> px, Y:{' '}
              <strong>{mousePosition.y}</strong> px
            </p>
          </div>
        </div>

        {/* 演示 4: 鼠标悬停事件 */}
        <div className="demo-box">
          <h3>4. onMouseEnter / onMouseLeave - 悬停事件</h3>
          <div
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            style={{
              padding: '40px',
              backgroundColor: isHovering ? '#4caf50' : '#9e9e9e',
              color: 'white',
              borderRadius: '8px',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              transform: isHovering ? 'scale(1.05)' : 'scale(1)',
            }}
          >
            {isHovering ? '鼠标在这里！👆' : '把鼠标移到这里试试'}
          </div>
        </div>

        {/* 演示 5: 表单提交事件 */}
        <div className="demo-box">
          <h3>5. onSubmit - 表单提交事件</h3>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="输入内容后点击提交"
              style={{
                padding: '10px',
                fontSize: '1rem',
                border: '2px solid #667eea',
                borderRadius: '5px',
                marginRight: '10px',
              }}
            />
            <button
              type="submit"
              style={{
                padding: '10px 20px',
                fontSize: '1rem',
                cursor: 'pointer',
                backgroundColor: '#e91e63',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
              }}
            >
              提交
            </button>
          </form>
        </div>

        {/* 演示 6: 选择事件 */}
        <div className="demo-box">
          <h3>6. onChange - 下拉选择事件</h3>
          <select
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
            style={{
              padding: '10px',
              fontSize: '1rem',
              border: '2px solid #667eea',
              borderRadius: '5px',
              cursor: 'pointer',
            }}
          >
            <option value="#667eea">紫色</option>
            <option value="#4caf50">绿色</option>
            <option value="#ff9800">橙色</option>
            <option value="#e91e63">粉色</option>
            <option value="#2196f3">蓝色</option>
          </select>
          <div
            style={{
              marginTop: '15px',
              padding: '30px',
              backgroundColor: selectedColor,
              borderRadius: '8px',
              color: 'white',
              textAlign: 'center',
              fontSize: '1.2rem',
            }}
          >
            当前选择的颜色：{selectedColor}
          </div>
        </div>
      </section>

      <section className="practice">
        <h2>✏️ 练习任务</h2>
        <div className="task-box">
          <h3>任务 5: 创建简单计算器</h3>
          <p>1. 创建两个数字输入框（使用 onChange 事件）</p>
          <p>2. 创建四个按钮：加、减、乘、除（使用 onClick 事件）</p>
          <p>3. 点击按钮后显示计算结果</p>
          <p>4. 添加一个重置按钮，清空所有输入</p>
        </div>
      </section>

      <section className="key-points">
        <h2>🔑 关键知识点</h2>
        <ul>
          <li>✅ React 事件命名采用驼峰式：onClick, onChange</li>
          <li>✅ 事件处理函数传递引用：onClick={'{handleClick}'}</li>
          <li>✅ 行内箭头函数：onClick={'{() => doSomething()}'}</li>
          <li>✅ 事件对象是合成事件（SyntheticEvent）</li>
          <li>✅ 使用 event.preventDefault() 阻止默认行为</li>
          <li>✅ 使用 event.target 获取触发事件的元素</li>
        </ul>
      </section>

      <section className="code-reference">
        <h2>📝 代码示例</h2>
        <div className="code-block">
          <pre>
{`// 1. 点击事件
<button onClick={handleClick}>点击</button>
<button onClick={() => setCount(count + 1)}>+1</button>

// 2. 输入事件
<input
  onChange={(e) => setValue(e.target.value)}
  value={value}
/>

// 3. 表单提交
<form onSubmit={(e) => {
  e.preventDefault()
  handleSubmit()
}}>
  <button type="submit">提交</button>
</form>

// 4. 鼠标事件
<div
  onMouseEnter={() => setHover(true)}
  onMouseLeave={() => setHover(false)}
>
  悬停内容
</div>

// 5. 键盘事件
<input
  onKeyPress={(e) => {
    if (e.key === 'Enter') {
      handleEnter()
    }
  }}
/>`}
          </pre>
        </div>
      </section>
    </div>
  )
}

export default EventHandling
