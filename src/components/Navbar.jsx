import React, { useState } from 'react'
import Button from './ui/Button.jsx'

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleScroll = (targetId) => {
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <div className="navbar__brand">INFLUConnect</div>
        <div className="navbar__actions">
          <Button onClick={() => handleScroll('about')}>About</Button>
          <Button onClick={() => handleScroll('pricing')}>Pricing</Button>
          <Button onClick={() => handleScroll('testimonials')}>Testimonials</Button>
        </div>
        <div className="navbar__spacer" />
        <div className="navbar__actions">
          <Button variant="primary" onClick={() => setIsLoggedIn((v) => !v)} aria-pressed={isLoggedIn}>
            {isLoggedIn ? 'Log off' : 'Log in'}
          </Button>
          <Button onClick={() => alert('Register...')}>Register</Button>
        </div>
      </div>
    </nav>
  )
} 