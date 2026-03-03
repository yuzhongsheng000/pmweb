import React from 'react'
import './Footer.css'

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-logo">
              <svg width="50" height="50" viewBox="0 0 40 40" fill="none">
                <defs>
                  <linearGradient id="footerLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF6B35" />
                    <stop offset="100%" stopColor="#F7B801" />
                  </linearGradient>
                </defs>
                <circle cx="20" cy="20" r="3" fill="url(#footerLogoGradient)" />
                <circle cx="10" cy="15" r="2.5" fill="url(#footerLogoGradient)" />
                <circle cx="30" cy="15" r="2.5" fill="url(#footerLogoGradient)" />
                <circle cx="10" cy="25" r="2.5" fill="url(#footerLogoGradient)" />
                <circle cx="30" cy="25" r="2.5" fill="url(#footerLogoGradient)" />
                <line x1="20" y1="20" x2="10" y2="15" stroke="url(#footerLogoGradient)" strokeWidth="1.5" />
                <line x1="20" y1="20" x2="30" y2="15" stroke="url(#footerLogoGradient)" strokeWidth="1.5" />
                <line x1="20" y1="20" x2="10" y2="25" stroke="url(#footerLogoGradient)" strokeWidth="1.5" />
                <line x1="20" y1="20" x2="30" y2="25" stroke="url(#footerLogoGradient)" strokeWidth="1.5" />
              </svg>
              <div>
                <h3 className="footer-brand">极客产品工作室</h3>
                <p className="footer-tagline">覆盖产品经理全流程，匹配每个级别的人才缺口</p>
              </div>
            </div>

            <p className="footer-desc">
              我们不做"人贩子"，我们做"产品合伙人"。提供从专员到总监级别的产品经理服务，
              覆盖产品战略、需求设计、研发交付、增长运营全流程。
            </p>

            <div className="footer-contact">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>contact@geekpm.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <span>400-888-9999</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>北京市朝阳区望京SOHO</span>
              </div>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-title">快速导航</h4>
              <ul className="footer-list">
                <li><a onClick={() => scrollToSection('hero')}>首页</a></li>
                <li><a onClick={() => scrollToSection('services')}>全流程服务</a></li>
                <li><a onClick={() => scrollToSection('cases')}>案例库</a></li>
                <li><a onClick={() => scrollToSection('team')}>导师天团</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-title">服务模式</h4>
              <ul className="footer-list">
                <li><a>单点专家咨询</a></li>
                <li><a>整队外包托管</a></li>
                <li><a>驻场产品经理</a></li>
                <li><a>产品培训</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-title">关注我们</h4>
              <div className="social-links">
                <a className="social-link">
                  <span>微信公众号</span>
                </a>
                <a className="social-link">
                  <span>知乎</span>
                </a>
                <a className="social-link">
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-copyright">
            <p>© 2026 极客产品咨询有限公司. All rights reserved.</p>
            <div className="footer-legal">
              <a>隐私政策</a>
              <span>·</span>
              <a>服务条款</a>
              <span>·</span>
              <a>ICP备案号</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
