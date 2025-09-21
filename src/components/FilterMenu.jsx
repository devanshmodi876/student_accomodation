import React from 'react'
import { X, Home, Plus, Star } from 'lucide-react'
import './FilterMenu.css'

const FilterMenu = ({ isOpen, onClose, priceRange, onPriceRangeChange }) => {
  if (!isOpen) return null

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value)
    onPriceRangeChange([10000, value])
  }

  const formatPrice = (price) => {
    if (price >= 100000) return '₹1L+'
    return `₹${(price / 1000).toFixed(0)}k`
  }

  return (
    <div className="filter-overlay" onClick={onClose}>
      <div className="menu-container" onClick={(e) => e.stopPropagation()}>
        <div className="menu-header">
          <span className="ai-text">AI</span> <span className="student-text">Student Homes</span>
          <Home className="home-icon" size={20} />
        </div>
        
        <div className="menu-body">
          <div className="location-row">
            <span className="location-text">Location</span>
            <Plus className="plus-icon" size={16} />
          </div>
          
          <div className="filter-group">
            <span className="filter-label">Price Range</span>
            <div className="slider-row">
              <span className="min-price">{formatPrice(priceRange[0])}</span>
              <div className="slider-container">
                <input
                  type="range"
                  className="custom-slider"
                  min="10000"
                  max="100000"
                  value={priceRange[1]}
                  onChange={handlePriceChange}
                />
              </div>
              <span className="max-price">{formatPrice(priceRange[1])}</span>
            </div>
          </div>

          <div className="filter-group">
            <div className="slider-row">
              <span className="price-value">₹10k</span>
              <span className="price-value">₹1L</span>
            </div>
            <div className="slider-container">
              <input
                type="range"
                className="custom-slider"
                min="10000"
                max="100000"
                value={priceRange[1]}
                onChange={handlePriceChange}
              />
            </div>
          </div>
          
          <div className="toggle-row">
            <div className="toggle-label">
              <Star className="star-icon" size={16} />
              <span>Best Match</span>
            </div>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider round"></span>
            </label>
          </div>

          <div className="checkbox-row">
            <input type="checkbox" id="property-type" />
            <label htmlFor="property-type">Property Type</label>
          </div>

          <div className="checkbox-row">
            <input type="checkbox" id="amenities" />
            <label htmlFor="amenities">Amenities</label>
          </div>
          
          <div className="checkbox-row">
            <input type="checkbox" id="recent-first" />
            <label htmlFor="recent-first">Sort By Recent First</label>
          </div>
        </div>
        
        <button className="close-button" onClick={onClose}>
          <X size={20} />
        </button>
      </div>
    </div>
  )
}

export default FilterMenu
