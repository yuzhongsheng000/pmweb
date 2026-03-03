import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

const Hero = () => {
  const [currentText, setCurrentText] = useState(0)
  const rotatingTexts = [
    '用户调研',
    '竞品分析',
    '原型设计',
    '需求管理',
    '数据增长',
    'A/B测试',
    '产品战略'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % rotatingTexts.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="hero-grid"></div>
        <div className="hero-gradient"></div>
      </div>

      <div className="container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div 
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <span className="badge-dot"></span>
            大厂正规军基因 · 全流程专业服务
          </motion.div>

          <h1 className="hero-title">
            覆盖产品经理全流程
            <br />
            <span className="gradient-text">匹配每个级别的人才缺口</span>
          </h1>

          <p className="hero-subtitle">
            无论是资深专家掌舵，还是执行层落地
            <br />
            我们提供从专员到总监级别的1对1咨询与整包服务
          </p>

          <div className="hero-rotating">
            <span className="rotating-label">你需要的是？</span>
            <motion.span 
              key={currentText}
              className="rotating-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {rotatingTexts[currentText]}
            </motion.span>
          </div>

          <div className="hero-cta">
            <button className="btn btn-primary btn-large" onClick={scrollToContact}>
              <span>免费匹配你的专属PM</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="btn btn-secondary btn-large" onClick={() => document.getElementById('cases')?.scrollIntoView({ behavior: 'smooth' })}>
              查看成功案例
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">签约产品专家</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">100+</div>
              <div className="stat-label">服务企业客户</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">90%</div>
              <div className="stat-label">客户续约率</div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="visual-circle circle-1"></div>
          <div className="visual-circle circle-2"></div>
          <div className="visual-circle circle-3"></div>
          <div className="visual-center">
            <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="8" fill="url(#heroGradient)" />
              <circle cx="25" cy="30" r="6" fill="url(#heroGradient)" opacity="0.8" />
              <circle cx="75" cy="30" r="6" fill="url(#heroGradient)" opacity="0.8" />
              <circle cx="25" cy="70" r="6" fill="url(#heroGradient)" opacity="0.8" />
              <circle cx="75" cy="70" r="6" fill="url(#heroGradient)" opacity="0.8" />
              <line x1="50" y1="50" x2="25" y2="30" stroke="url(#heroGradient)" strokeWidth="2" opacity="0.6" />
              <line x1="50" y1="50" x2="75" y2="30" stroke="url(#heroGradient)" strokeWidth="2" opacity="0.6" />
              <line x1="50" y1="50" x2="25" y2="70" stroke="url(#heroGradient)" strokeWidth="2" opacity="0.6" />
              <line x1="50" y1="50" x2="75" y2="70" stroke="url(#heroGradient)" strokeWidth="2" opacity="0.6" />
              <defs>
                <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF6B35" />
                  <stop offset="100%" stopColor="#F7B801" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
