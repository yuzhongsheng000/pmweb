import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Services.css'

const Services = () => {
  const [activeTab, setActiveTab] = useState(0)

  const tabs = [
    { id: 0, name: '产品战略与规划' },
    { id: 1, name: '需求与设计' },
    { id: 2, name: '研发与交付' },
    { id: 3, name: '增长与运营' }
  ]

  const servicesData = [
    {
      services: [
        {
          title: '商业模式梳理',
          desc: '从0到1构建产品商业模式，明确价值主张、目标用户、收入模型',
          level: '产品总监/高级专家',
          icon: '🎯'
        },
        {
          title: '产品路线图规划',
          desc: '制定3-12个月产品演进路线，平衡短期目标与长期愿景',
          level: '产品总监/高级专家',
          icon: '🗺️'
        },
        {
          title: 'KPI指标体系搭建',
          desc: '建立数据驱动的产品指标体系，从北极星指标到执行层KPI',
          level: '产品总监/高级专家',
          icon: '📊'
        }
      ]
    },
    {
      services: [
        {
          title: '用户访谈与调研',
          desc: '深入一线进行用户访谈，挖掘真实需求，输出用户画像与旅程地图',
          level: '高级/中级产品经理',
          icon: '👥'
        },
        {
          title: 'PRD撰写',
          desc: '输出高质量产品需求文档，包含业务流程、功能清单、交互细节',
          level: '高级/中级产品经理',
          icon: '📝'
        },
        {
          title: '交互原型设计',
          desc: '从低保真到高保真原型，Axure/Figma全流程设计与评审',
          level: '高级/中级产品经理',
          icon: '🎨'
        }
      ]
    },
    {
      services: [
        {
          title: '敏捷项目管理',
          desc: '采用Scrum/看板方法，管理迭代节奏，确保按时交付',
          level: '项目型产品经理',
          icon: '⚡'
        },
        {
          title: '研发进度把控',
          desc: '协调产品、设计、开发、测试，解决跨团队协作问题',
          level: '项目型产品经理',
          icon: '🔧'
        },
        {
          title: '验收测试',
          desc: '制定验收标准，组织UAT测试，确保产品质量符合预期',
          level: '项目型产品经理',
          icon: '✅'
        }
      ]
    },
    {
      services: [
        {
          title: '数据分析看板搭建',
          desc: '搭建用户行为分析体系，建立漏斗模型与留存分析',
          level: '增长产品经理',
          icon: '📈'
        },
        {
          title: 'A/B测试',
          desc: '设计并执行A/B测试实验，用数据验证产品假设',
          level: '增长产品经理',
          icon: '🧪'
        },
        {
          title: '用户留存策略',
          desc: '设计用户激励体系、召回机制，提升用户生命周期价值',
          level: '增长产品经理',
          icon: '🎁'
        }
      ]
    }
  ]

  return (
    <section id="services" className="services section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">全流程服务体系</h2>
          <p className="section-subtitle">
            打破"外包只会画原型"的刻板印象，我们覆盖产品全生命周期的每一个环节
          </p>
        </motion.div>

        <div className="services-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="services-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <div className="service-grid">
              {servicesData[activeTab].services.map((service, index) => (
                <motion.div
                  key={index}
                  className="service-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="service-icon">
                    <span style={{ fontSize: '30px' }}>{service.icon}</span>
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.desc}</p>
                  <span className="service-level">适用级别：{service.level}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="service-modes"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="section-title" style={{ fontSize: '2.5rem' }}>服务模式</h3>
          <div className="modes-grid">
            <div className="mode-card">
              <div className="mode-number">01</div>
              <h4 className="mode-title">单点专家咨询</h4>
              <p className="mode-scenario">
                <strong>场景：</strong>遇到具体难题（如：转化率上不去、团队没有流程）
              </p>
              <div className="mode-match">
                <strong>匹配方式：</strong>按需匹配对应级别的专家，2小时快速诊断或长期顾问模式。
                价格透明，按时计费，灵活高效。
              </div>
            </div>

            <div className="mode-card">
              <div className="mode-number">02</div>
              <h4 className="mode-title">整队外包托管</h4>
              <p className="mode-scenario">
                <strong>场景：</strong>从0到1做一个APP/小程序，缺完整产品+技术团队
              </p>
              <div className="mode-match">
                <strong>匹配方式：</strong>配置"1位总监级PM+1位执行PM+设计师+开发"的完整小队。
                全流程托管，从需求到上线一站式服务。
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="lego-visual"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="lego-piece">专员级</div>
          <div className="lego-piece">中级PM</div>
          <div className="lego-piece">高级PM</div>
          <div className="lego-piece">总监级</div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
