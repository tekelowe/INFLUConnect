import React from 'react'
import Button from './ui/Button.jsx'

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="home" className="section hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <div className="eyebrow">Grow your business with known creators and reach your audience</div>
          <h1 className="hero-title">Connect small businesses with the right influencers</h1>
          <p className="hero-subtitle">Match with vetted creators, launch campaigns in days, and track results.</p>
          <div className="hero-ctas">
            <Button variant="primary" onClick={() => alert('Create your campaign...')}>Start a campaign</Button>
            <Button onClick={() => scrollTo('pricing')}>See pricing</Button>
          </div>
          <div className="hero-stats">
            <div className="stat"><strong>5k+</strong><span>influencers</span></div>
            <div className="stat"><strong>1.2k</strong><span>SMBs</span></div>
            <div className="stat"><strong>3.4x</strong><span>avg ROI</span></div>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="blob" />
          <div className="card-shadow" />
          <div className="influencer-card">
            <div className="influencer-header">
              <div className="avatar-circle">
                <div className="avatar-initial">S</div>
              </div>
              <div className="influencer-info">
                <div className="influencer-name">Chatismoris Rikistrikis</div>
                <div className="influencer-handle">@Chatismoris</div>
              </div>
            </div>
            <div className="influencer-stats">
              <div className="stat-item">
                <div className="stat-number">127k</div>
                <div className="stat-label">Followers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">4.2%</div>
                <div className="stat-label">Engagement</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">$150</div>
                <div className="stat-label">Avg. Rate</div>
              </div>
            </div>
            <div className="influencer-tags">
              <span className="tag">Fashion</span>
              <span className="tag">Lifestyle</span>
              <span className="tag">Beauty</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
