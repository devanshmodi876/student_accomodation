import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, Home, MapPin, Rupee, ArrowLeft } from 'lucide-react'
import './FinalCallPage.css'

const FinalCallPage = () => {
  return (
    <div className="final-call-page">
      <div className="shape-blob top-left"></div>
      <div className="shape-blob bottom-right"></div>
      <div className="star"></div>

      <main className="content">
        <div className="success-icon">
          <CheckCircle size={64} />
        </div>
        <h1>Great! We've found your perfect match</h1>
        <p className="subtitle">The Urban Refuge is ready for you. Let's schedule a visit!</p>
        
        <div className="property-summary">
          <div className="summary-item">
            <Home size={20} />
            <span>3 Bedroom Apartment</span>
          </div>
          <div className="summary-item">
            <MapPin size={20} />
            <span>Near University Campus</span>
          </div>
          <div className="summary-item">
            <Rupee size={20} />
            <span>₹28,500/month</span>
          </div>
        </div>
        
        <div className="action-buttons">
          <button className="cta-button primary">Request a Tour</button>
          <button className="cta-button secondary">Contact Landlord</button>
        </div>
        
        <div className="back-link">
          <Link to="/property/1">
            <ArrowLeft size={16} />
            Back to Property Details
          </Link>
        </div>
      </main>
    </div>
  )
}

export default FinalCallPage
