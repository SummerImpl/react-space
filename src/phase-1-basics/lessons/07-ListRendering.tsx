/**
 * 课程 07: 列表渲染
 *
 * 学习目标:
 * 1. 学习使用 map() 渲染列表
 * 2. 理解 key 属性的重要性
 * 3. 掌握列表操作（增删改查）
 */

import { useState } from 'react'

interface Todo {
  id: number
  text: string
  completed: boolean
}

interface Product {
  id: number
  name: string
  price: number
  category: string
}

function ListRendering() {
  // 简单数组
  const fruits = ['苹果', '香蕉', '橙子', '葡萄', '西瓜']
  const colors = ['红色', '蓝色', '绿色', '黄色', '紫色']

  // 对象数组 - 待办事项
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: '学习 React 基础', completed: true },
    { id: 2, text: '练习组件开发', completed: false },
    { id: 3, text: '完成项目作业', completed: false },
  ])

  // 产品列表
  const [products] = useState<Product[]>([
    { id: 1, name: 'MacBook Pro', price: 12999, category: '电脑' },
    { id: 2, name: 'iPhone 15', price: 5999, category: '手机' },
    { id: 3, name: 'iPad Air', price: 4399, category: '平板' },
    { id: 4, name: 'AirPods Pro', price: 1999, category: '耳机' },
    { id: 5, name: 'Apple Watch', price: 2999, category: '手表' },
  ])

  // 输入框状态
  const [newTodo, setNewTodo] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  // 添加待办事项
  const addTodo = () => {
    if (newTodo.trim()) {
      const newTodoItem: Todo = {
        id: Date.now(),
        text: newTodo,
        completed: false,
      }
      setTodos([...todos, newTodoItem])
      setNewTodo('')
    }
  }

  // 切换完成状态
  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  // 删除待办事项
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  // 过滤待办事项
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <div className="lesson">
      <h1>07 - 列表渲染 📋</h1>

      <section className="explanation">
        <h2>📖 概念讲解</h2>
        <p>
          在 React 中，使用 JavaScript 的 map() 方法来渲染列表。
          每个列表项必须有一个唯一的 key 属性，帮助 React 识别哪些项被改变、添加或删除。
        </p>
        <div className="code-block">
          <pre>
{`const items = ['A', 'B', 'C']
return (
  <ul>
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
)`}
          </pre>
        </div>
      </section>

      <section className="demo">
        <h2>🎯 实践演示</h2>

        {/* 演示 1: 简单列表 */}
        <div className="demo-box">
          <h3>1. 简单数组渲染</h3>
          <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
            <div>
              <h4>水果列表</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {fruits.map((fruit, index) => (
                  <li
                    key={index}
                    style={{
                      padding: '10px',
                      margin: '5px 0',
                      backgroundColor: '#e3f2fd',
                      borderRadius: '5px',
                      borderLeft: '4px solid #2196f3',
                    }}
                  >
                    🍎 {fruit}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>颜色列表</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {colors.map((color, index) => (
                  <li
                    key={index}
                    style={{
                      padding: '10px',
                      margin: '5px 0',
                      backgroundColor: '#f3e5f5',
                      borderRadius: '5px',
                      borderLeft: '4px solid #9c27b0',
                    }}
                  >
                    🎨 {color}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 演示 2: 产品卡片网格 */}
        <div className="demo-box">
          <h3>2. 对象数组渲染 - 产品列表</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '15px',
            }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                style={{
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  padding: '15px',
                  backgroundColor: 'white',
                  transition: 'transform 0.2s',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)'
                  e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: '#666',
                    marginBottom: '5px',
                  }}
                >
                  {product.category}
                </div>
                <h4 style={{ margin: '5px 0', color: '#333' }}>
                  {product.name}
                </h4>
                <div
                  style={{
                    fontSize: '1.3rem',
                    fontWeight: 'bold',
                    color: '#e91e63',
                    marginTop: '10px',
                  }}
                >
                  ¥{product.price.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 演示 3: 交互式待办列表 */}
        <div className="demo-box">
          <h3>3. 完整的列表操作 - 待办事项</h3>

          {/* 添加待办 */}
          <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
              placeholder="输入新的待办事项..."
              style={{
                flex: 1,
                padding: '10px',
                fontSize: '1rem',
                border: '2px solid #667eea',
                borderRadius: '5px',
              }}
            />
            <button
              onClick={addTodo}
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
              添加
            </button>
          </div>

          {/* 过滤按钮 */}
          <div style={{ marginBottom: '15px' }}>
            <button
              onClick={() => setFilter('all')}
              style={{
                padding: '8px 16px',
                margin: '0 5px',
                cursor: 'pointer',
                backgroundColor: filter === 'all' ? '#667eea' : '#e0e0e0',
                color: filter === 'all' ? 'white' : '#333',
                border: 'none',
                borderRadius: '5px',
              }}
            >
              全部 ({todos.length})
            </button>
            <button
              onClick={() => setFilter('active')}
              style={{
                padding: '8px 16px',
                margin: '0 5px',
                cursor: 'pointer',
                backgroundColor: filter === 'active' ? '#667eea' : '#e0e0e0',
                color: filter === 'active' ? 'white' : '#333',
                border: 'none',
                borderRadius: '5px',
              }}
            >
              进行中 ({todos.filter((t) => !t.completed).length})
            </button>
            <button
              onClick={() => setFilter('completed')}
              style={{
                padding: '8px 16px',
                margin: '0 5px',
                cursor: 'pointer',
                backgroundColor: filter === 'completed' ? '#667eea' : '#e0e0e0',
                color: filter === 'completed' ? 'white' : '#333',
                border: 'none',
                borderRadius: '5px',
              }}
            >
              已完成 ({todos.filter((t) => t.completed).length})
            </button>
          </div>

          {/* 待办列表 */}
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {filteredTodos.map((todo) => (
              <li
                key={todo.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '12px',
                  margin: '8px 0',
                  backgroundColor: todo.completed ? '#f5f5f5' : 'white',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  transition: 'all 0.2s',
                }}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  style={{
                    width: '20px',
                    height: '20px',
                    marginRight: '12px',
                    cursor: 'pointer',
                  }}
                />
                <span
                  style={{
                    flex: 1,
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#999' : '#333',
                  }}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  style={{
                    padding: '6px 12px',
                    cursor: 'pointer',
                    backgroundColor: '#ff5252',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                  }}
                >
                  删除
                </button>
              </li>
            ))}
          </ul>

          {filteredTodos.length === 0 && (
            <div
              style={{
                textAlign: 'center',
                padding: '40px',
                color: '#999',
                backgroundColor: '#f9f9f9',
                borderRadius: '8px',
              }}
            >
              <p>暂无待办事项</p>
            </div>
          )}
        </div>
      </section>

      <section className="practice">
        <h2>✏️ 练习任务</h2>
        <div className="task-box">
          <h3>任务 7: 创建学生管理系统</h3>
          <p>1. 创建学生列表，每个学生包含：</p>
          <ul>
            <li>id: number（学号）</li>
            <li>name: string（姓名）</li>
            <li>age: number（年龄）</li>
            <li>grade: string（年级）</li>
          </ul>
          <p>2. 实现添加学生功能（表单输入）</p>
          <p>3. 实现删除学生功能</p>
          <p>4. 实现按年级筛选功能</p>
          <p>5. 显示学生总数</p>
        </div>
      </section>

      <section className="key-points">
        <h2>🔑 关键知识点</h2>
        <ul>
          <li>✅ 使用 map() 方法遍历数组并返回 JSX 元素</li>
          <li>✅ 每个列表项必须有唯一的 key 属性</li>
          <li>✅ key 应该是稳定的、唯一的标识符（如 id），避免使用 index</li>
          <li>✅ key 帮助 React 识别哪些元素改变了</li>
          <li>✅ 列表操作：增（concat/spread）、删（filter）、改（map）</li>
          <li>✅ 更新数组状态时要创建新数组，不要直接修改原数组</li>
        </ul>
      </section>

      <section className="code-reference">
        <h2>📝 代码示例</h2>
        <div className="code-block">
          <pre>
{`// 1. 基本列表渲染
{items.map((item) => (
  <div key={item.id}>{item.name}</div>
))}

// 2. 添加到列表
setItems([...items, newItem])

// 3. 从列表删除
setItems(items.filter(item => item.id !== deleteId))

// 4. 更新列表项
setItems(items.map(item =>
  item.id === updateId
    ? { ...item, name: newName }
    : item
))

// 5. 过滤列表
const filtered = items.filter(item =>
  item.category === 'electronics'
)

// 6. 排序列表
const sorted = [...items].sort((a, b) =>
  a.price - b.price
)`}
          </pre>
        </div>
      </section>
    </div>
  )
}

export default ListRendering
