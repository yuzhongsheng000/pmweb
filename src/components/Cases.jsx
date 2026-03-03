import React from 'react'
import { motion } from 'framer-motion'
import './Cases.css'

const Cases = () => {
  const cases = [
    {
      id: 1,
      title: '金融SaaS后台重构',
      client: '某头部券商',
      tags: ['B端复杂业务', '流程再造', '效率提升'],
      pain: '后台交互混乱，客户经理操作效率低，培训成本高',
      solution: [
        '派入高级产品专家（张老师）驻场2周，梳理43个核心业务流程',
        '重新设计信息架构，产出高保真原型',
        '协同开发团队完成系统重构'
      ],
      results: [
        { label: '工单处理效率提升', value: '65%' },
        { label: '新员工培训周期', value: '2周→3天' }
      ],
      level: '战略+高级PM',
      color: 'primary'
    },
    {
      id: 2,
      title: '社交电商APP冷启动',
      client: '某网红转型创业',
      tags: ['电商', '从0到1', '快速融资'],
      pain: '只有流量，不懂产品和运营，技术0基础',
      solution: [
        '中级PM（负责落地）驻场3个月，从0到1输出全套PRD',
        '联动开发团队，采用Flutter技术栈，双端同步上线',
        '建立运营数据看板，实时监控核心指标'
      ],
      results: [
        { label: '项目上线周期', value: '4个月' },
        { label: '首月注册用户', value: '8万+' }
      ],
      level: '外包+全流程',
      color: 'secondary'
    },
    {
      id: 3,
      title: '在线教育APP增长实验',
      client: '某K12素质教育平台',
      tags: ['用户增长', '数据分析', 'A/B测试'],
      pain: '用户注册后完课率低，留不住',
      solution: [
        '派遣增长产品经理（短期咨询），搭建用户行为漏斗分析',
        '设计"学习成就体系"+"Push召回机制"',
        '执行多轮A/B测试，优化用户体验'
      ],
      results: [
        { label: '次周留存率提升', value: '22%' },
        { label: '完课率提升', value: '35%' }
      ],
      level: '增长PM',
      color: 'accent'
    }
  ]

  return (
    <section id="cases" className="cases section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">成功案例库</h2>
          <p className="section-subtitle">
            覆盖不同行业、不同级别、不同流程的真实案例，用数据说话
          </p>
        </motion.div>

        <div className="cases-grid">
          {cases.map((caseItem, index) => (
            <motion.div
              key={caseItem.id}
              className={`case-card case-${caseItem.color}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="case-header">
                <div className="case-number">案例 {caseItem.id}</div>
                <div className="case-level">{caseItem.level}</div>
              </div>

              <h3 className="case-title">{caseItem.title}</h3>
              <div className="case-client">{caseItem.client}</div>

              <div className="case-tags">
                {caseItem.tags.map((tag, i) => (
                  <span key={i} className="case-tag">#{tag}</span>
                ))}
              </div>

              <div className="case-section">
                <div className="case-section-title">
                  <span className="section-icon">⚠️</span>
                  痛点
                </div>
                <p className="case-text">{caseItem.pain}</p>
              </div>

              <div className="case-section">
                <div className="case-section-title">
                  <span className="section-icon">💡</span>
                  我们做了什么
                </div>
                <ul className="case-list">
                  {caseItem.solution.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="case-results">
                <div className="case-section-title">
                  <span className="section-icon">🎯</span>
                  结果
                </div>
                <div className="results-grid">
                  {caseItem.results.map((result, i) => (
                    <div key={i} className="result-item">
                      <div className="result-value">{result.value}</div>
                      <div className="result-label">{result.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="cases-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p>想了解更多案例细节？</p>
          <button className="btn btn-primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            联系我们获取完整案例集
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Cases
