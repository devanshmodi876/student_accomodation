import React from 'react'
import { Link } from 'react-router-dom'
import { Wifi, Dumbbell, Utensils, Bath, Car, Bed, Book, Users, Shield, Tshirt, SwimmingPool, Spa, Seedling } from 'lucide-react'
import './PropertyCard.css'

const amenityIcons = {
  'WiFi': Wifi,
  'Gym': Dumbbell,
  'Kitchen': Utensils,
  'Bathroom': Bath,
  'Parking': Car,
  'Bedroom': Bed,
  'Study Room': Book,
  'Common Room': Users,
  'Security': Shield,
  'Laundry': Tshirt,
  'Pool': SwimmingPool,
  'Spa': Spa,
  'Garden': Seedling,
  'Cafeteria': Utensils
}

const PropertyCard = ({ property, loading = false }) => {
  if (loading) {
    return (
      <div className="property-card loading">
        <div className="image-container loading-skeleton"></div>
        <div className="card-content">
          <div className="card-title loading-skeleton"></div>
          <div className="card-location loading-skeleton"></div>
          <div className="card-price loading-skeleton"></div>
          <div className="amenities">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="amenity-skeleton loading-skeleton"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const formatPrice = (price) => {
    return `₹${price.toLocaleString('en-IN')}`
  }

  // Get primary image or first image
  const getImageUrl = (property) => {
    if (property.images && property.images.length > 0) {
      const primaryImage = property.images.find(img => img.isPrimary)
      return primaryImage ? primaryImage.url : property.images[0].url
    }
    return property.image || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop'
  }

  // Get location string
  const getLocation = (property) => {
    if (property.location && typeof property.location === 'object') {
      return property.location.address || property.location.city || 'Location not specified'
    }
    return property.location || 'Location not specified'
  }

  // Get amenities array
  const getAmenities = (property) => {
    if (property.amenities && Array.isArray(property.amenities)) {
      return property.amenities.map(amenity => 
        typeof amenity === 'string' ? amenity : amenity.name
      )
    }
    return []
  }

  return (
    <Link to={`/property/${property._id || property.id}`} className="property-link">
      <div className="property-card">
        <div className="image-container">
          <img src={getImageUrl(property)} alt={property.title} />
          {property.ribbon && (
            <div className={`ribbon ${property.ribbon.toLowerCase().replace(' ', '-')}`}>
              {property.ribbon}
            </div>
          )}
        </div>
        <div className="card-content">
          <h3 className="card-title">{property.title}</h3>
          <p className="card-location">{getLocation(property)}</p>
          <p className="card-price">
            {formatPrice(property.price)} <span className="per-month">/month</span>
          </p>
          <div className="amenities">
            {getAmenities(property).slice(0, 6).map((amenity, index) => {
              const IconComponent = amenityIcons[amenity] || Bed
              return (
                <span key={index} title={amenity} className="amenity-icon">
                  <IconComponent size={14} />
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </Link>
  )
}

export default PropertyCard
