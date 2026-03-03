import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import './Header.css'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  return (
    <motion.header 
      className={`header ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="header-content">
          <div className="logo" onClick={() => scrollToSection('hero')}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF6B35" />
                  <stop offset="100%" stopColor="#F7B801" />
                </linearGradient>
              </defs>
              <circle cx="20" cy="20" r="3" fill="url(#logoGradient)" />
              <circle cx="10" cy="15" r="2.5" fill="url(#logoGradient)" />
              <circle cx="30" cy="15" r="2.5" fill="url(#logoGradient)" />
              <circle cx="10" cy="25" r="2.5" fill="url(#logoGradient)" />
              <circle cx="30" cy="25" r="2.5" fill="url(#logoGradient)" />
              <line x1="20" y1="20" x2="10" y2="15" stroke="url(#logoGradient)" strokeWidth="1.5" />
              <line x1="20" y1="20" x2="30" y2="15" stroke="url(#logoGradient)" strokeWidth="1.5" />
              <line x1="20" y1="20" x2="10" y2="25" stroke="url(#logoGradient)" strokeWidth="1.5" />
              <line x1="20" y1="20" x2="30" y2="25" stroke="url(#logoGradient)" strokeWidth="1.5" />
            </svg>
            <span className="logo-text">极客产品工作室</span>
          </div>

          <nav className={`nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <a onClick={() => scrollToSection('hero')} className="nav-link">首页</a>
            <a onClick={() => scrollToSection('services')} className="nav-link">全流程服务</a>
            <a onClick={() => scrollToSection('cases')} className="nav-link">案例库</a>
            <a onClick={() => scrollToSection('team')} className="nav-link">导师天团</a>
            <button className="btn btn-primary" onClick={() => scrollToSection('contact')}>
              提交需求
            </button>
          </nav>

          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </motion.header>
  )
}

export default Header
