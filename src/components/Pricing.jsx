import React from 'react'

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container">
        <h2>Pricing</h2>
        <p>Simple and transparent pricing.</p>
        <div className="grid">
          <div className="plan">
            <h3>Basic Subscription</h3>
            <p>$12/month</p>
            <ul>
              <li>Access to a curated list of influencers</li>
              <li>Launch up to 2 campaigns per month</li>
              <li>Email support</li>
            </ul>
          </div>
          <div className="plan">
            <h3>Full Subscription</h3>
            <p>$29/month</p>
            <ul>
              <li>Unlimited campaign launches</li>
              <li>Access to premium influencers</li>
              <li>Advanced analytics and reporting</li>
              <li>Priority email & chat support</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
} 