import React from 'react'
import { motion } from 'framer-motion'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">关于我们</h2>
          <p className="section-subtitle">
            我们不做"人贩子"，我们做"产品合伙人"
          </p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-card about-main"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-icon">🚀</div>
            <h3 className="about-title">极客产品咨询有限公司</h3>
            <p className="about-text">
              我们根据你的项目阶段，像乐高一样为你匹配不同级别、不同专长的产品经理，
              无论是线上指导，还是驻场作战。我们提供的不仅是人力，更是大厂正规军的
              产品方法论和实战经验。
            </p>
          </motion.div>

          <div className="about-grid">
            <motion.div
              className="about-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="about-number">50+</div>
              <div className="about-label">签约各领域产品专家</div>
              <div className="about-desc">覆盖专员到总监</div>
            </motion.div>

            <motion.div
              className="about-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="about-number">100+</div>
              <div className="about-label">服务过的企业客户</div>
              <div className="about-desc">涵盖多个行业</div>
            </motion.div>

            <motion.div
              className="about-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="about-number">90%</div>
              <div className="about-label">客户续约/转介绍率</div>
              <div className="about-desc">用口碑说话</div>
            </motion.div>
          </div>

          <motion.div
            className="about-features"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="feature-item">
              <div className="feature-icon">🎯</div>
              <h4 className="feature-title">精准匹配</h4>
              <p className="feature-text">
                根据项目需求和预算，智能匹配最合适级别的产品经理
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">⚡</div>
              <h4 className="feature-title">快速响应</h4>
              <p className="feature-text">
                48小时内完成匹配，前期磨合阶段不计费
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">🔄</div>
              <h4 className="feature-title">灵活调整</h4>
              <p className="feature-text">
                不满意可无理由更换，直到找到最合适的人选
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">💎</div>
              <h4 className="feature-title">品质保证</h4>
              <p className="feature-text">
                所有专家均来自大厂，拥有丰富的实战经验
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
