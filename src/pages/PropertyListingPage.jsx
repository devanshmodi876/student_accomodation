import React, { useState, useEffect } from 'react'
import { useProperty } from '../context/PropertyContext'
import Header from '../components/Header'
import PropertyCard from '../components/PropertyCard'
import FilterMenu from '../components/FilterMenu'
import { testAPI } from '../utils/testAPI'
import './PropertyListingPage.css'

const PropertyListingPage = () => {
  const { 
    filteredProperties, 
    searchTerm, 
    setSearchTerm, 
    priceRange, 
    setPriceRange,
    sortBy,
    setSortBy,
    loading,
    error,
    refreshProperties
  } = useProperty()
  
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  useEffect(() => {
    // Refresh properties when component mounts
    refreshProperties()
  }, [])

  const handleSearchChange = (value) => {
    setSearchTerm(value)
  }

  const handleTestAPI = async () => {
    console.log('Testing API connection...')
    const result = await testAPI()
    console.log('API Test Result:', result)
  }

  const handleSort = () => {
    const sortOptions = ['recommended', 'price-low', 'price-high']
    const currentIndex = sortOptions.indexOf(sortBy)
    const nextIndex = (currentIndex + 1) % sortOptions.length
    setSortBy(sortOptions[nextIndex])
  }

  const getSortButtonText = () => {
    switch (sortBy) {
      case 'price-low': return 'Price: Low to High'
      case 'price-high': return 'Price: High to Low'
      default: return 'AI Recommended'
    }
  }

  return (
    <div className="property-listing-page">
      <div className="app-container">
        <Header 
          title="AI Student Homes"
          showSearch={true}
          showBack={false}
          showFilter={true}
          onSearchChange={handleSearchChange}
          searchValue={searchTerm}
        />
        
        {/* Debug Test Button */}
        <div style={{ padding: '10px', textAlign: 'center' }}>
          <button 
            onClick={handleTestAPI} 
            style={{
              background: '#667eea',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '4px',
              cursor: 'pointer',
              marginRight: '10px'
            }}
          >
            Test API Connection
          </button>
          <button 
            onClick={refreshProperties} 
            style={{
              background: '#28a745',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Refresh Properties
          </button>
        </div>
        
        <main className="main-content">
          <div className="results-container">
            {loading ? (
              // Loading skeleton
              Array.from({ length: 6 }).map((_, index) => (
                <PropertyCard key={index} loading={true} />
              ))
            ) : (
              filteredProperties.map((property, index) => (
                <PropertyCard 
                  key={property._id || property.id} 
                  property={property}
                  style={{ 
                    animationDelay: `${index * 100}ms`,
                    opacity: 0,
                    transform: 'translateY(20px)',
                    animation: 'fadeInUp 0.5s ease forwards'
                  }}
                />
              ))
            )}
            
            {!loading && error && (
              <div className="error-state">
                <h3>Unable to load properties</h3>
                <p>{error}</p>
                <button onClick={refreshProperties} className="retry-button">
                  Try Again
                </button>
                <button onClick={handleTestAPI} className="retry-button" style={{ marginLeft: '10px' }}>
                  Test API
                </button>
              </div>
            )}
            
            {!loading && !error && filteredProperties.length === 0 && (
              <div className="no-results">
                <h3>No properties found</h3>
                <p>Try adjusting your search criteria or filters</p>
              </div>
            )}
          </div>
          
          <div className="map-container">
            <img 
              src="https://storage.googleapis.com/support-forums-api/attachment/thread-14375376-1383617846373138535.png" 
              alt="Map showing property locations" 
            />
          </div>
          
          <FilterMenu 
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
          />
        </main>
        
        <div className="floating-controls">
          <button 
            className="sort-button-floating"
            onClick={handleSort}
          >
            {getSortButtonText()}
          </button>
          <button 
            className="filter-button-floating"
            onClick={() => setIsFilterOpen(true)}
          >
            <i className="fas fa-filter"></i>
            Filters
          </button>
        </div>
      </div>
    </div>
  )
}

export default PropertyListingPage
