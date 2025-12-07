/**
 * 课程 03: Props 组件传参
 *
 * 学习目标:
 * 1. 理解 Props 的概念和作用
 * 2. 学习如何定义和使用 Props
 * 3. 掌握 TypeScript 中的 Props 类型定义
 */

// 定义 Props 的 TypeScript 接口
interface UserCardProps {
  name: string
  age: number
  occupation: string
  avatar?: string  // ? 表示可选属性
}

// 子组件：用户卡片
function UserCard({ name, age, occupation, avatar = '👤' }: UserCardProps) {
  return (
    <div
      style={{
        border: '2px solid #667eea',
        borderRadius: '12px',
        padding: '20px',
        margin: '10px',
        backgroundColor: '#f8f9ff',
      }}
    >
      <div style={{ fontSize: '3rem', textAlign: 'center' }}>{avatar}</div>
      <h3 style={{ color: '#667eea', margin: '10px 0' }}>{name}</h3>
      <p><strong>年龄：</strong>{age} 岁</p>
      <p><strong>职业：</strong>{occupation}</p>
    </div>
  )
}

// 产品卡片 Props
interface ProductCardProps {
  name: string
  price: number
  description: string
  inStock: boolean
}

function ProductCard({ name, price, description, inStock }: ProductCardProps) {
  return (
    <div
      style={{
        border: '2px solid #4caf50',
        borderRadius: '8px',
        padding: '15px',
        margin: '10px',
        backgroundColor: inStock ? '#f1f8f4' : '#fff3e0',
      }}
    >
      <h4 style={{ color: '#4caf50' }}>{name}</h4>
      <p style={{ color: '#666', fontSize: '0.9rem' }}>{description}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#e91e63' }}>
          ¥{price}
        </span>
        <span
          style={{
            padding: '5px 10px',
            borderRadius: '4px',
            fontSize: '0.85rem',
            backgroundColor: inStock ? '#4caf50' : '#ff9800',
            color: 'white',
          }}
        >
          {inStock ? '有货' : '缺货'}
        </span>
      </div>
    </div>
  )
}

// 主组件
function ComponentProps() {
  return (
    <div className="lesson">
      <h1>03 - Props 组件传参 📦</h1>

      <section className="explanation">
        <h2>📖 概念讲解</h2>
        <p>
          Props（properties 的缩写）是组件之间传递数据的方式。
          父组件可以通过 Props 向子组件传递数据，类似于函数的参数。
        </p>
        <p>
          在 TypeScript 中，我们使用 interface 或 type 来定义 Props 的类型，
          确保组件使用时传入正确的数据类型。
        </p>
      </section>

      <section className="demo">
        <h2>🎯 实践演示</h2>

        {/* 演示 1: 基本 Props 传递 */}
        <div className="demo-box">
          <h3>1. 用户卡片组件（传递不同的 Props）</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            <UserCard
              name="李明"
              age={25}
              occupation="前端工程师"
              avatar="👨‍💻"
            />
            <UserCard
              name="王芳"
              age={23}
              occupation="UI设计师"
              avatar="👩‍🎨"
            />
            <UserCard
              name="张伟"
              age={28}
              occupation="产品经理"
              avatar="👨‍💼"
            />
          </div>
        </div>

        {/* 演示 2: 不同类型的 Props */}
        <div className="demo-box">
          <h3>2. 产品卡片（包含多种数据类型）</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            <ProductCard
              name="MacBook Pro"
              price={12999}
              description="强大的专业笔记本电脑"
              inStock={true}
            />
            <ProductCard
              name="iPhone 15"
              price={5999}
              description="全新设计的智能手机"
              inStock={true}
            />
            <ProductCard
              name="iPad Air"
              price={4399}
              description="轻薄便携的平板电脑"
              inStock={false}
            />
          </div>
        </div>
      </section>

      <section className="practice">
        <h2>✏️ 练习任务</h2>
        <div className="task-box">
          <h3>任务 3: 创建自己的组件</h3>
          <p>1. 创建一个 BookCard 组件，包含以下 Props：</p>
          <ul>
            <li>title: string（书名）</li>
            <li>author: string（作者）</li>
            <li>pages: number（页数）</li>
            <li>isRead: boolean（是否已读）</li>
          </ul>
          <p>2. 定义 TypeScript 接口</p>
          <p>3. 创建 3 个不同的书籍卡片实例</p>
        </div>
      </section>

      <section className="key-points">
        <h2>🔑 关键知识点</h2>
        <ul>
          <li>✅ Props 是只读的，子组件不能修改 Props</li>
          <li>✅ Props 可以传递任何 JavaScript 值：字符串、数字、布尔值、对象、函数等</li>
          <li>✅ 使用 interface 定义 Props 类型可以获得类型检查和自动补全</li>
          <li>✅ 可选 Props 使用 ? 标记：name?: string</li>
          <li>✅ 可以为 Props 设置默认值</li>
        </ul>
      </section>

      <section className="code-reference">
        <h2>📝 代码示例</h2>
        <div className="code-block">
          <pre>
{`// 1. 定义 Props 接口
interface CardProps {
  title: string
  count: number
  isActive?: boolean  // 可选
}

// 2. 使用 Props
function Card({ title, count, isActive = false }: CardProps) {
  return (
    <div>
      <h3>{title}</h3>
      <p>Count: {count}</p>
      <p>{isActive ? '激活' : '未激活'}</p>
    </div>
  )
}

// 3. 使用组件并传递 Props
function App() {
  return (
    <div>
      <Card title="卡片1" count={10} isActive={true} />
      <Card title="卡片2" count={5} />
    </div>
  )
}`}
          </pre>
        </div>
      </section>
    </div>
  )
}

export default ComponentProps
