/**
 * 课程 02: JSX 基础语法
 *
 * 学习目标:
 * 1. 掌握 JSX 中嵌入 JavaScript 表达式
 * 2. 学习 JSX 属性的使用
 * 3. 理解 JSX 中的样式绑定
 */

function JSXBasics() {
  // JavaScript 变量
  const title = 'JSX 语法学习'
  const name = '小明'
  const age = 18
  const isStudent = true

  // 对象
  const user = {
    firstName: '张',
    lastName: '三',
    avatar: '👨‍💻',
  }

  // 样式对象
  const boxStyle = {
    backgroundColor: '#e3f2fd',
    padding: '20px',
    borderRadius: '8px',
    marginTop: '10px',
  }

  const highlightStyle = {
    color: '#1976d2',
    fontWeight: 'bold',
  }

  return (
    <div className="lesson">
      <h1>02 - JSX 基础语法 🎨</h1>

      <section className="explanation">
        <h2>📖 概念讲解</h2>
        <p>
          JSX 允许在 JavaScript 中编写类似 HTML 的代码。
          使用花括号 {'{}'} 可以嵌入任何 JavaScript 表达式。
        </p>
      </section>

      <section className="demo">
        <h2>🎯 实践演示</h2>

        {/* 演示 1: 基本变量插值 */}
        <div className="demo-box">
          <h3>1. 嵌入 JavaScript 变量</h3>
          <p>课程标题：{title}</p>
          <p>学生姓名：{name}</p>
          <p>学生年龄：{age} 岁</p>
          <p>是否为学生：{isStudent ? '是' : '否'}</p>
        </div>

        {/* 演示 2: 表达式计算 */}
        <div className="demo-box">
          <h3>2. JavaScript 表达式</h3>
          <p>两数相加：2 + 3 = {2 + 3}</p>
          <p>字符串拼接：{'Hello ' + 'World'}</p>
          <p>数组长度：{[1, 2, 3, 4, 5].length} 个元素</p>
          <p>函数调用：{new Date().getFullYear()} 年</p>
        </div>

        {/* 演示 3: 对象属性访问 */}
        <div className="demo-box">
          <h3>3. 访问对象属性</h3>
          <p>用户：{user.avatar} {user.firstName}{user.lastName}</p>
        </div>

        {/* 演示 4: 内联样式 */}
        <div className="demo-box">
          <h3>4. 样式绑定</h3>
          <div style={boxStyle}>
            <p>这个盒子使用了内联样式对象</p>
            <p style={highlightStyle}>这段文字有特殊样式</p>
          </div>
        </div>

        {/* 演示 5: JSX 属性 */}
        <div className="demo-box">
          <h3>5. 动态属性</h3>
          <img
            src="https://via.placeholder.com/150"
            alt={`${name}的头像`}
            width="150"
            height="150"
            style={{ borderRadius: '50%' }}
          />
          <p>图片的 alt 属性是动态生成的</p>
        </div>
      </section>

      <section className="practice">
        <h2>✏️ 练习任务</h2>
        <div className="task-box">
          <h3>任务 2: 尝试修改</h3>
          <p>1. 修改 name 和 age 变量的值</p>
          <p>2. 创建自己的样式对象，改变盒子颜色</p>
          <p>3. 添加更多的数学表达式计算</p>
          <p>4. 尝试使用模板字符串 `${'{变量}'}`</p>
        </div>
      </section>

      <section className="key-points">
        <h2>🔑 关键知识点</h2>
        <ul>
          <li>✅ 使用 {'{}'} 在 JSX 中嵌入 JavaScript 表达式</li>
          <li>✅ JSX 属性使用驼峰命名：className, onClick 等</li>
          <li>✅ style 属性接收对象，CSS 属性名用驼峰命名</li>
          <li>✅ JSX 中的注释：{'{/* 注释内容 */}'}</li>
          <li>✅ 所有标签必须闭合：&lt;img /&gt;、&lt;br /&gt;</li>
        </ul>
      </section>

      <section className="code-reference">
        <h2>📝 代码示例</h2>
        <div className="code-block">
          <pre>
{`// 嵌入变量
<p>Hello {name}</p>

// 嵌入表达式
<p>{2 + 2}</p>

// 条件表达式
<p>{age >= 18 ? '成年' : '未成年'}</p>

// 内联样式
<div style={{ color: 'red', fontSize: '20px' }}>
  文本
</div>

// 动态属性
<img src={imageUrl} alt={description} />`}
          </pre>
        </div>
      </section>
    </div>
  )
}

export default JSXBasics
