import React, { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Heart, Share2, ChevronLeft, ChevronRight } from 'lucide-react'
import { getPropertyById } from '../data/properties'
import './PropertyDetailPage.css'

const PropertyDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const property = getPropertyById(id)
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  if (!property) {
    return (
      <div className="property-detail-page">
        <div className="container">
          <div className="error-message">
            <h2>Property not found</h2>
            <p>The property you're looking for doesn't exist.</p>
            <button onClick={() => navigate('/properties')} className="btn btn-primary">
              Back to Properties
            </button>
          </div>
        </div>
      </div>
    )
  }

  const images = [
    property.image,
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop"
  ]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const formatPrice = (price) => {
    return `₹${price.toLocaleString('en-IN')}`
  }

  return (
    <div className="property-detail-page">
      <div className="container">
        <header>
          <div className="header-left">
            <button className="back-button" onClick={() => navigate(-1)}>
              <ArrowLeft size={20} />
            </button>
            <div className="header-title">Property Details</div>
          </div>
          <div className="header-actions">
            <button 
              className={`favorite-btn ${isFavorite ? 'active' : ''}`}
              onClick={() => setIsFavorite(!isFavorite)}
              title="Add to Favorites"
            >
              <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
            <button className="share-btn" title="Share Property">
              <Share2 size={20} />
            </button>
          </div>
        </header>

        <div className="image-gallery">
          <div className="main-image-container">
            <img src={images[currentImageIndex]} alt={property.title} className="main-image" />
            <div className="gallery-nav">
              <button className="nav-arrow" onClick={prevImage}>
                <ChevronLeft size={24} />
              </button>
              <button className="nav-arrow" onClick={nextImage}>
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
          <div className="thumbnails-container">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
          <div className="pagination-dots">
            {images.map((_, index) => (
              <span
                key={index}
                className={`dot ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
        </div>

        <div className="main-content">
          <div className="property-details">
            <h1 className="property-heading">{property.title}</h1>
            <div className="price">{formatPrice(property.price)} / month</div>
            <div className="apartment-type">
              {property.bedrooms} Bedroom Apartment • {property.location}
            </div>
            
            {property.detailedAmenities && (
              <div className="amenities">
                {property.detailedAmenities.map((amenity, index) => (
                  <div key={index} className="amenity-item">
                    <span className="amenity-icon">{amenity.icon}</span>
                    <span>{amenity.name}</span>
                  </div>
                ))}
              </div>
            )}
            
            {property.fullDescription && (
              <div className="description">
                {property.fullDescription.map((paragraph, index) => (
                  <p key={index} className="description-text">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="contact-box">
            <Link to="/final-call" className="contact-button contact-landlord">
              Contact Landlord
            </Link>
            <Link to="/final-call" className="contact-button request-tour">
              Request a Tour
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyDetailPage
