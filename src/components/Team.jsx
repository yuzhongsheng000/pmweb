import React from 'react'
import { motion } from 'framer-motion'
import './Team.css'

const Team = () => {
  const mentors = [
    {
      id: 1,
      name: '陈文',
      title: '联合创始人/产品总监',
      tags: ['前腾讯', '电商', '金融', '10年以上'],
      avatar: '👨‍💼',
      intro: '前腾讯社交平台高级产品经理，主导过日活千万级产品。擅长0-1破局、团队梯队搭建、复杂B端业务梳理。服务过平安、招商银行等企业。',
      quote: '帮你少走我在腾讯踩过的5年坑',
      color: 'primary'
    },
    {
      id: 2,
      name: '李思睿',
      title: '高级产品专家',
      tags: ['前字节跳动', '增长黑客', '数据驱动'],
      avatar: '👨‍💻',
      intro: '前字节跳动商业化产品经理，精通用户增长与数据分析。擅长利用数据洞察驱动产品迭代，操盘过千万级DAU产品的增长实验。',
      quote: '没有数据支撑的决策，都是拍脑袋',
      color: 'secondary'
    },
    {
      id: 3,
      name: '王敏',
      title: '资深执行PM',
      tags: ['前美团', '落地能力强', '原型狂魔'],
      avatar: '👩‍💼',
      intro: '前美团到店事业部产品经理，擅长复杂业务逻辑梳理与高保真原型输出。拥有丰富的敏捷开发经验，能从0到1完整跟进3款以上APP上线。',
      quote: '把模糊的需求，变成清晰的文档，是我的职责',
      color: 'accent'
    }
  ]

  return (
    <section id="team" className="team section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">导师天团</h2>
          <p className="section-subtitle">
            各级别都有，且背景真实可信。从总监到执行，为你匹配最合适的产品专家
          </p>
        </motion.div>

        <div className="team-grid">
          {mentors.map((mentor, index) => (
            <motion.div
              key={mentor.id}
              className={`mentor-card mentor-${mentor.color}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="mentor-avatar">
                <span style={{ fontSize: '80px' }}>{mentor.avatar}</span>
                <div className="avatar-ring"></div>
              </div>

              <div className="mentor-info">
                <h3 className="mentor-name">{mentor.name}</h3>
                <div className="mentor-title">{mentor.title}</div>

                <div className="mentor-tags">
                  {mentor.tags.map((tag, i) => (
                    <span key={i} className="mentor-tag">#{tag}</span>
                  ))}
                </div>

                <p className="mentor-intro">{mentor.intro}</p>

                <div className="mentor-quote">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M10 7L5 12L10 17M14 7L19 12L14 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>{mentor.quote}</span>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M10 7L5 12L10 17M14 7L19 12L14 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform="rotate(180 12 12)"/>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="team-stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="team-stat-card">
            <div className="stat-icon">🎓</div>
            <div className="stat-content">
              <div className="stat-number">50+</div>
              <div className="stat-label">签约各领域产品专家</div>
              <div className="stat-desc">覆盖专员到总监全级别</div>
            </div>
          </div>

          <div className="team-stat-card">
            <div className="stat-icon">🏢</div>
            <div className="stat-content">
              <div className="stat-number">100+</div>
              <div className="stat-label">服务过的企业客户</div>
              <div className="stat-desc">涵盖金融、电商、教育等行业</div>
            </div>
          </div>

          <div className="team-stat-card">
            <div className="stat-icon">🤝</div>
            <div className="stat-content">
              <div className="stat-number">90%</div>
              <div className="stat-label">客户续约/转介绍率</div>
              <div className="stat-desc">用口碑说话的服务质量</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Team
