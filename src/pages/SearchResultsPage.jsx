import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Bell } from 'lucide-react'
import { useProperty } from '../context/PropertyContext'
import PropertyCard from '../components/PropertyCard'
import './SearchResultsPage.css'

const SearchResultsPage = () => {
  const { filteredProperties } = useProperty()

  return (
    <div className="search-results-page">
      <header className="header">
        <div className="header-left">
          <Link to="/properties" className="back-button">
            <ArrowLeft size={20} />
          </Link>
          <h1>Student Accommodation</h1>
        </div>
        <div className="header-actions">
          <span className="user-name">Welcome, Student</span>
          <div className="notification-icon">
            <Bell size={16} />
            <span className="notification-badge">1</span>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="controls">
          <div className="search-bar">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search" />
          </div>
          <button className="sort-filter-btn">Sort & Filter</button>
          <button className="map-view-btn">
            <i className="fas fa-map-marked-alt"></i>
            <span>Map View</span>
          </button>
        </div>

        <section className="accommodation-grid">
          {filteredProperties.map((property, index) => (
            <div key={property.id} className="card">
              <div 
                className="image-placeholder" 
                style={{ backgroundImage: `url(${property.image})` }}
              ></div>
              <div className="card-content">
                {index === 0 && (
                  <button className="remove-btn" title="Remove from favorites">
                    &times;
                  </button>
                )}
                <h3>{property.title}</h3>
                <p className="details">
                  {property.bedrooms} Bedroom{property.bedrooms > 1 ? 's' : ''} • {property.location}
                </p>
                <div className="price-row">
                  <span className="price">₹{property.price.toLocaleString('en-IN')}/month</span>
                  <Link to={`/property/${property.id}`} className="row-btn">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}

export default SearchResultsPage
