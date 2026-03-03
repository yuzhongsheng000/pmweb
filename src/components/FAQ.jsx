import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './FAQ.css'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: '我可以指定要"总监级"还是"执行级"的PM吗？',
      answer: '当然可以。我们就像产品界的"滴滴"，你可以在需求中勾选"专车"（总监）或"快车"（执行），我们会为你智能匹配，价格透明。'
    },
    {
      question: '如果派来的PM不合适怎么办？',
      answer: '我们承诺48小时无理由更换，直到你满意为止。且前期磨合阶段不计费，确保你找到最合适的产品经理。'
    },
    {
      question: '你们只做互联网项目吗？硬件/传统行业做吗？',
      answer: '我们团队有专门的产业互联网专家，服务过制造、医疗、金融等多个领域。无论是互联网还是传统行业的数字化转型，我们都有丰富经验。'
    },
    {
      question: '服务费用如何计算？',
      answer: '我们提供灵活的计费方式：按小时计费（咨询模式）、按项目计费（整包模式）、按月计费（驻场模式）。具体价格根据PM级别和项目复杂度而定，提交需求后我们会给出详细报价。'
    },
    {
      question: '多久可以开始服务？',
      answer: '提交需求后，我们会在2小时内联系你进行初步沟通。确认需求后，48小时内完成PM匹配，最快3天内可以正式开始服务。'
    },
    {
      question: '你们和普通外包公司有什么区别？',
      answer: '我们不是简单的人力外包，而是提供完整的产品方法论和大厂实战经验。我们的PM都来自腾讯、字节、美团等一线互联网公司，能够真正理解产品思维，而不只是画原型。'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="faq section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">常见问题</h2>
          <p className="section-subtitle">
            关于服务的一切疑问，这里都有答案
          </p>
        </motion.div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span className="question-text">{faq.question}</span>
                <span className="question-icon">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="faq-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3>还有其他问题？</h3>
          <p>我们的顾问团队随时为你解答</p>
          <button className="btn btn-primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            立即咨询
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQ
