import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './FloatingButton.css'

const FloatingButton = () => {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    position: '',
    contact: '',
    pmLevel: '',
    requirement: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setShowForm(false)
      setSubmitted(false)
      setFormData({
        name: '',
        company: '',
        position: '',
        contact: '',
        pmLevel: '',
        requirement: ''
      })
    }, 3000)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <>
      <motion.button
        className="floating-btn"
        onClick={() => setShowForm(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="floating-icon">💬</span>
        <span className="floating-text">预约免费诊断</span>
      </motion.button>

      {showForm && (
        <motion.div
          className="form-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowForm(false)}
        >
          <motion.div
            className="form-modal"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="form-close" onClick={() => setShowForm(false)}>
              ×
            </button>

            {!submitted ? (
              <>
                <h3 className="form-title">提交需求</h3>
                <p className="form-subtitle">填写信息，我们将在2小时内联系你</p>

                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>姓名 *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="请输入您的姓名"
                      />
                    </div>

                    <div className="form-group">
                      <label>公司</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="请输入公司名称"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>职位</label>
                      <input
                        type="text"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        placeholder="请输入您的职位"
                      />
                    </div>

                    <div className="form-group">
                      <label>微信号/手机号 *</label>
                      <input
                        type="text"
                        name="contact"
                        value={formData.contact}
                        onChange={handleChange}
                        required
                        placeholder="请输入联系方式"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>期望PM级别 *</label>
                    <select
                      name="pmLevel"
                      value={formData.pmLevel}
                      onChange={handleChange}
                      required
                    >
                      <option value="">请选择</option>
                      <option value="junior">初级产品经理</option>
                      <option value="mid">中级产品经理</option>
                      <option value="senior">高级产品经理</option>
                      <option value="director">产品总监</option>
                      <option value="unsure">不确定，需要咨询</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>需求简述 *</label>
                    <textarea
                      name="requirement"
                      value={formData.requirement}
                      onChange={handleChange}
                      required
                      rows="4"
                      placeholder="请简要描述您的项目需求和遇到的问题..."
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary btn-submit">
                    提交需求
                  </button>
                </form>
              </>
            ) : (
              <div className="form-success">
                <div className="success-icon">✓</div>
                <h3>提交成功！</h3>
                <p>感谢您的信任，我们的顾问将在2小时内添加您的微信</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </>
  )
}

export default FloatingButton
