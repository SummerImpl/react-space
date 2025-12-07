function Phase4Main() {
  return (
    <div className="lesson">
      <div className="container">
        <h1>🏗️ 阶段四：大型项目实战</h1>
        <div className="explanation">
          <h2>完整的企业级项目</h2>
          <p>
            在这个阶段，你将构建一个完整的企业级应用，包含：
          </p>
          <ul>
            <li>✅ 项目架构设计 - 文件结构与模块划分</li>
            <li>✅ 用户认证系统 - 登录、注册、权限管理</li>
            <li>✅ 数据管理 - 全局状态管理方案</li>
            <li>✅ API 集成 - RESTful API 与 GraphQL</li>
            <li>✅ UI 组件库 - 设计系统实现</li>
            <li>✅ 国际化 (i18n)</li>
            <li>✅ 主题切换 - 深色模式</li>
            <li>✅ 数据可视化 - 图表与报表</li>
            <li>✅ 文件上传与处理</li>
            <li>✅ 实时通信 - WebSocket</li>
            <li>✅ 构建优化 - 生产环境配置</li>
            <li>✅ 部署上线 - CI/CD 流程</li>
          </ul>

          <h2 style={{ marginTop: '30px' }}>项目示例</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
            <div style={{
              padding: '20px',
              backgroundColor: '#e3f2fd',
              borderRadius: '10px',
              border: '2px solid #2196f3'
            }}>
              <h3>📊 数据分析平台</h3>
              <p>实时数据监控、图表可视化、报表导出</p>
            </div>
            <div style={{
              padding: '20px',
              backgroundColor: '#f3e5f5',
              borderRadius: '10px',
              border: '2px solid #9c27b0'
            }}>
              <h3>🛒 电商管理系统</h3>
              <p>商品管理、订单处理、用户管理</p>
            </div>
            <div style={{
              padding: '20px',
              backgroundColor: '#e8f5e9',
              borderRadius: '10px',
              border: '2px solid #4caf50'
            }}>
              <h3>💬 社交媒体平台</h3>
              <p>动态发布、实时聊天、用户互动</p>
            </div>
          </div>

          <p style={{ marginTop: '30px', fontSize: '1.1rem', fontWeight: 'bold', color: '#667eea' }}>
            🎯 完成这个阶段后，你将具备独立开发大型 React 应用的能力！
          </p>
        </div>
      </div>
    </div>
  )
}

export default Phase4Main
