/**
 * 课程 06: 条件渲染
 *
 * 学习目标:
 * 1. 学习条件渲染的多种方式
 * 2. 掌握三元运算符和 && 运算符
 * 3. 理解不同场景下的最佳实践
 */

import { useState } from 'react'

function ConditionalRendering() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<'admin' | 'user' | 'guest'>('guest')
  const [score, setScore] = useState(75)
  const [hasNotifications, setHasNotifications] = useState(true)
  const [loadingState, setLoadingState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  // 模拟加载数据
  const handleLoad = () => {
    setLoadingState('loading')
    setTimeout(() => {
      setLoadingState(Math.random() > 0.3 ? 'success' : 'error')
    }, 2000)
  }

  return (
    <div className="lesson">
      <h1>06 - 条件渲染 🔀</h1>

      <section className="explanation">
        <h2>📖 概念讲解</h2>
        <p>
          条件渲染是根据不同的条件显示不同的内容。React 支持多种条件渲染方式：
        </p>
        <ul>
          <li>if 语句（在函数内部）</li>
          <li>三元运算符：condition ? true : false</li>
          <li>逻辑与运算符：condition && element</li>
          <li>switch 语句（适合多个分支）</li>
        </ul>
      </section>

      <section className="demo">
        <h2>🎯 实践演示</h2>

        {/* 演示 1: 三元运算符 */}
        <div className="demo-box">
          <h3>1. 三元运算符 - 登录状态</h3>
          <div
            style={{
              padding: '20px',
              backgroundColor: isLoggedIn ? '#e8f5e9' : '#ffebee',
              borderRadius: '8px',
              marginBottom: '15px',
            }}
          >
            {isLoggedIn ? (
              <div>
                <h4>✅ 欢迎回来！</h4>
                <p>你已成功登录</p>
              </div>
            ) : (
              <div>
                <h4>❌ 请先登录</h4>
                <p>你需要登录才能访问此内容</p>
              </div>
            )}
          </div>
          <button
            onClick={() => setIsLoggedIn(!isLoggedIn)}
            style={{
              padding: '10px 20px',
              fontSize: '1rem',
              cursor: 'pointer',
              backgroundColor: isLoggedIn ? '#ff5252' : '#4caf50',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
            }}
          >
            {isLoggedIn ? '退出登录' : '立即登录'}
          </button>
        </div>

        {/* 演示 2: && 运算符 */}
        <div className="demo-box">
          <h3>2. && 运算符 - 通知提示</h3>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <button
              style={{
                padding: '10px 20px',
                fontSize: '1rem',
                cursor: 'pointer',
                backgroundColor: '#2196f3',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                position: 'relative',
              }}
            >
              通知 🔔
              {hasNotifications && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-5px',
                    right: '-5px',
                    backgroundColor: '#ff5252',
                    color: 'white',
                    borderRadius: '50%',
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.7rem',
                  }}
                >
                  3
                </span>
              )}
            </button>
          </div>
          <button
            onClick={() => setHasNotifications(!hasNotifications)}
            style={{
              padding: '10px 20px',
              fontSize: '1rem',
              cursor: 'pointer',
              backgroundColor: '#9e9e9e',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              marginLeft: '10px',
            }}
          >
            切换通知状态
          </button>
        </div>

        {/* 演示 3: 多条件判断 */}
        <div className="demo-box">
          <h3>3. 多条件判断 - 用户角色</h3>
          <div style={{ marginBottom: '15px' }}>
            <button
              onClick={() => setUserRole('guest')}
              style={{
                padding: '8px 16px',
                margin: '0 5px',
                cursor: 'pointer',
                backgroundColor: userRole === 'guest' ? '#667eea' : '#e0e0e0',
                color: userRole === 'guest' ? 'white' : '#333',
                border: 'none',
                borderRadius: '5px',
              }}
            >
              访客
            </button>
            <button
              onClick={() => setUserRole('user')}
              style={{
                padding: '8px 16px',
                margin: '0 5px',
                cursor: 'pointer',
                backgroundColor: userRole === 'user' ? '#667eea' : '#e0e0e0',
                color: userRole === 'user' ? 'white' : '#333',
                border: 'none',
                borderRadius: '5px',
              }}
            >
              普通用户
            </button>
            <button
              onClick={() => setUserRole('admin')}
              style={{
                padding: '8px 16px',
                margin: '0 5px',
                cursor: 'pointer',
                backgroundColor: userRole === 'admin' ? '#667eea' : '#e0e0e0',
                color: userRole === 'admin' ? 'white' : '#333',
                border: 'none',
                borderRadius: '5px',
              }}
            >
              管理员
            </button>
          </div>
          <div
            style={{
              padding: '20px',
              backgroundColor: '#f5f5f5',
              borderRadius: '8px',
            }}
          >
            {userRole === 'guest' && (
              <div>
                <h4>👤 访客模式</h4>
                <p>你只能查看公开内容</p>
              </div>
            )}
            {userRole === 'user' && (
              <div>
                <h4>👨‍💻 普通用户</h4>
                <p>你可以查看和编辑自己的内容</p>
              </div>
            )}
            {userRole === 'admin' && (
              <div>
                <h4>👑 管理员</h4>
                <p>你拥有所有权限，可以管理全部内容</p>
              </div>
            )}
          </div>
        </div>

        {/* 演示 4: 分数等级 */}
        <div className="demo-box">
          <h3>4. 区间判断 - 成绩等级</h3>
          <div>
            <input
              type="range"
              min="0"
              max="100"
              value={score}
              onChange={(e) => setScore(Number(e.target.value))}
              style={{ width: '100%', maxWidth: '400px' }}
            />
            <p style={{ fontSize: '1.5rem', margin: '15px 0' }}>
              分数：<strong>{score}</strong>
            </p>
          </div>
          <div
            style={{
              padding: '20px',
              borderRadius: '8px',
              backgroundColor:
                score >= 90
                  ? '#4caf50'
                  : score >= 80
                  ? '#8bc34a'
                  : score >= 70
                  ? '#ffc107'
                  : score >= 60
                  ? '#ff9800'
                  : '#ff5252',
              color: 'white',
              fontSize: '1.2rem',
              textAlign: 'center',
            }}
          >
            {score >= 90 ? (
              <div>
                <h4>🏆 优秀（A）</h4>
                <p>太棒了！</p>
              </div>
            ) : score >= 80 ? (
              <div>
                <h4>😊 良好（B）</h4>
                <p>很不错！</p>
              </div>
            ) : score >= 70 ? (
              <div>
                <h4>🙂 中等（C）</h4>
                <p>还可以</p>
              </div>
            ) : score >= 60 ? (
              <div>
                <h4>😐 及格（D）</h4>
                <p>勉强通过</p>
              </div>
            ) : (
              <div>
                <h4>😢 不及格（F）</h4>
                <p>需要努力</p>
              </div>
            )}
          </div>
        </div>

        {/* 演示 5: 加载状态 */}
        <div className="demo-box">
          <h3>5. 状态机模式 - 加载状态</h3>
          <button
            onClick={handleLoad}
            disabled={loadingState === 'loading'}
            style={{
              padding: '10px 20px',
              fontSize: '1rem',
              cursor: loadingState === 'loading' ? 'not-allowed' : 'pointer',
              backgroundColor: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              marginBottom: '15px',
              opacity: loadingState === 'loading' ? 0.6 : 1,
            }}
          >
            {loadingState === 'loading' ? '加载中...' : '加载数据'}
          </button>

          <div
            style={{
              padding: '20px',
              borderRadius: '8px',
              backgroundColor: '#f5f5f5',
              minHeight: '100px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {loadingState === 'idle' && <p>点击按钮开始加载</p>}
            {loadingState === 'loading' && (
              <div>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    border: '4px solid #e0e0e0',
                    borderTop: '4px solid #667eea',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                  }}
                />
                <style>
                  {`
                    @keyframes spin {
                      0% { transform: rotate(0deg); }
                      100% { transform: rotate(360deg); }
                    }
                  `}
                </style>
              </div>
            )}
            {loadingState === 'success' && (
              <div style={{ textAlign: 'center', color: '#4caf50' }}>
                <div style={{ fontSize: '3rem' }}>✅</div>
                <p>数据加载成功！</p>
              </div>
            )}
            {loadingState === 'error' && (
              <div style={{ textAlign: 'center', color: '#ff5252' }}>
                <div style={{ fontSize: '3rem' }}>❌</div>
                <p>加载失败，请重试</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="practice">
        <h2>✏️ 练习任务</h2>
        <div className="task-box">
          <h3>任务 6: 创建天气应用</h3>
          <p>1. 创建温度状态（可以用滑块调节）</p>
          <p>2. 根据温度显示不同的天气图标和建议：</p>
          <ul>
            <li>30°C 以上：☀️ 炎热，注意防晒</li>
            <li>20-30°C：🌤️ 温暖，适合外出</li>
            <li>10-20°C：⛅ 凉爽，带件外套</li>
            <li>10°C 以下：❄️ 寒冷，注意保暖</li>
          </ul>
          <p>3. 添加一个开关控制是否显示详细信息</p>
        </div>
      </section>

      <section className="key-points">
        <h2>🔑 关键知识点</h2>
        <ul>
          <li>✅ 三元运算符适合两个分支：condition ? A : B</li>
          <li>✅ && 运算符适合条件性显示：condition && &lt;Element /&gt;</li>
          <li>✅ 多个条件判断可以用多个三元运算符或 if-else</li>
          <li>✅ 避免在 JSX 中使用 || 运算符，可能显示 0 或空字符串</li>
          <li>✅ null、undefined、false、true 不会被渲染</li>
        </ul>
      </section>

      <section className="code-reference">
        <h2>📝 代码示例</h2>
        <div className="code-block">
          <pre>
{`// 1. 三元运算符
{isLoggedIn ? <Dashboard /> : <Login />}

// 2. && 运算符
{hasError && <ErrorMessage />}
{items.length > 0 && <ItemList items={items} />}

// 3. 多条件判断
{status === 'loading' && <Spinner />}
{status === 'success' && <Data />}
{status === 'error' && <Error />}

// 4. 嵌套三元运算符（谨慎使用）
{score >= 90 ? 'A' : score >= 80 ? 'B' : 'C'}

// 5. 提前返回
if (!data) return <Loading />
return <Content data={data} />`}
          </pre>
        </div>
      </section>
    </div>
  )
}

export default ConditionalRendering
