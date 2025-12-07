/**
 * 课程 01: Hello World - 第一个 React 组件
 *
 * 学习目标:
 * 1. 理解 React 组件的基本结构
 * 2. 学习函数组件的写法
 * 3. 了解 JSX 的基本语法
 */

function HelloWorld() {
  return (
    <div className="lesson">
      <h1>01 - Hello World 第一个组件 👋</h1>

      <section className="explanation">
        <h2>📖 概念讲解</h2>
        <p>
          React 组件是构建用户界面的基本单元。函数组件是最简单的组件形式，
          它接收 props 作为参数，返回 JSX 元素。
        </p>

        <div className="code-block">
          <h3>基本语法：</h3>
          <pre>
{`function ComponentName() {
  return (
    <div>
      <h1>Hello, React!</h1>
    </div>
  )
}`}
          </pre>
        </div>
      </section>

      <section className="demo">
        <h2>🎯 实践演示</h2>
        <div className="demo-box">
          <h3>你好，React 世界！</h3>
          <p>这是你的第一个 React 组件</p>
          <div className="welcome-card">
            <h4>🎉 欢迎学习 React + TypeScript</h4>
            <p>你正在查看一个真实的 React 函数组件</p>
          </div>
        </div>
      </section>

      <section className="practice">
        <h2>✏️ 练习任务</h2>
        <div className="task-box">
          <h3>任务 1: 修改组件</h3>
          <p>1. 打开 src/phase-1-basics/lessons/01-HelloWorld.tsx</p>
          <p>2. 尝试修改上面的文字内容</p>
          <p>3. 添加更多的 HTML 元素（如 &lt;p&gt;、&lt;button&gt; 等）</p>
          <p>4. 保存文件并查看浏览器自动刷新</p>
        </div>
      </section>

      <section className="key-points">
        <h2>🔑 关键知识点</h2>
        <ul>
          <li>✅ React 组件必须返回单个根元素</li>
          <li>✅ 组件名称必须以大写字母开头</li>
          <li>✅ JSX 看起来像 HTML，但实际上是 JavaScript</li>
          <li>✅ className 代替 HTML 中的 class</li>
        </ul>
      </section>
    </div>
  )
}

export default HelloWorld
