import React, { useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import { PropertyProvider } from './context/PropertyContext'

// Simple Onboarding Page Component
const OnboardingPage = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    accommodationType: 'Hostel',
    budget: 25000,
    students: 1,
    rooms: 1
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'budget' || name === 'students' || name === 'rooms' 
        ? parseInt(value) || 0 
        : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Navigate to properties page after form submission
    navigate('/properties')
  }

  const formatPrice = (value) => {
    return `₹${value.toLocaleString('en-IN')}`
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #1e1f21 0%, #2c2f33 100%)',
      color: '#f1f1f1',
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{
        background: '#2c2f33',
        borderRadius: '12px',
        padding: '40px',
        width: '100%',
        maxWidth: '500px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
      }}>
        <div style={{
          width: '100%',
          height: '4px',
          background: '#3e3e42',
          borderRadius: '2px',
          marginBottom: '30px',
          overflow: 'hidden'
        }}>
          <div style={{
            height: '100%',
            background: 'linear-gradient(90deg, #00bcd4, #4CAF50)',
            width: '60%',
            borderRadius: '2px'
          }}></div>
        </div>
        
        <h1 style={{
          fontSize: '2rem',
          fontWeight: '700',
          color: '#f1f1f1',
          marginBottom: '10px',
          textAlign: 'center'
        }}>Let's find your perfect home!</h1>
        
        <p style={{
          fontSize: '1rem',
          color: '#aaa',
          textAlign: 'center',
          marginBottom: '30px'
        }}>Just a few quick questions to personalize your search</p>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              color: '#f1f1f1',
              fontWeight: '500',
              marginBottom: '8px',
              fontSize: '0.95rem'
            }}>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: '#3e3e42',
                border: '1px solid #555',
                borderRadius: '8px',
                color: '#f1f1f1',
                fontSize: '1rem'
              }}
              required
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              color: '#f1f1f1',
              fontWeight: '500',
              marginBottom: '8px',
              fontSize: '0.95rem'
            }}>Type of Accommodation</label>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              {['Hostel', 'PG', 'Flat'].map(type => (
                <label key={type} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#f1f1f1',
                  cursor: 'pointer'
                }}>
                  <input
                    type="radio"
                    name="accommodationType"
                    value={type}
                    checked={formData.accommodationType === type}
                    onChange={handleInputChange}
                    style={{ marginRight: '5px' }}
                  />
                  {type}
                </label>
              ))}
            </div>
          </div>
          
          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              color: '#f1f1f1',
              fontWeight: '500',
              marginBottom: '8px',
              fontSize: '0.95rem'
            }}>Monthly Budget</label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              marginBottom: '10px'
            }}>
              <span style={{ color: '#f1f1f1', fontWeight: '500' }}>₹</span>
              <input
                type="range"
                name="budget"
                min="10000"
                max="100000"
                value={formData.budget}
                onChange={handleInputChange}
                style={{ flex: 1, height: '6px' }}
              />
              <span style={{ color: '#00bcd4', fontWeight: '600', minWidth: '80px' }}>
                {formatPrice(formData.budget)}
              </span>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              color: '#aaa',
              fontSize: '0.85rem'
            }}>
              <span>₹10,000</span>
              <span>₹1,00,000</span>
            </div>
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              color: '#f1f1f1',
              fontWeight: '500',
              marginBottom: '8px',
              fontSize: '0.95rem'
            }}>Number of Students</label>
            <input
              type="number"
              name="students"
              placeholder="How many students will live here?"
              min="1"
              max="10"
              value={formData.students}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: '#3e3e42',
                border: '1px solid #555',
                borderRadius: '8px',
                color: '#f1f1f1',
                fontSize: '1rem'
              }}
              required
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              color: '#f1f1f1',
              fontWeight: '500',
              marginBottom: '8px',
              fontSize: '0.95rem'
            }}>Preferred Number of Rooms</label>
            <input
              type="number"
              name="rooms"
              placeholder="How many rooms do you need?"
              min="1"
              max="5"
              value={formData.rooms}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: '#3e3e42',
                border: '1px solid #555',
                borderRadius: '8px',
                color: '#f1f1f1',
                fontSize: '1rem'
              }}
              required
            />
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '15px',
              background: 'linear-gradient(90deg, #00bcd4, #4CAF50)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            Find My Home
          </button>
        </form>
      </div>
    </div>
  )
}

// Simple Properties Page Component
const PropertiesPage = () => {
  const navigate = useNavigate()
  
  const properties = [
    {
      id: 1,
      title: "The Urban Refuge",
      location: "Near University Campus",
      price: 28500,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Campus View Residency",
      location: "5 min from University",
      price: 22000,
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Student Hub Apartments",
      location: "Downtown Area",
      price: 35000,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop"
    }
  ]

  const formatPrice = (price) => {
    return `₹${price.toLocaleString('en-IN')}`
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#2c2f33',
      color: '#f1f1f1',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        background: '#1e1f21',
        padding: '20px 30px',
        borderBottom: '1px solid #333',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{ margin: 0, fontSize: '1.5em' }}>AI Student Homes</h1>
        <button 
          onClick={() => navigate('/')}
          style={{
            background: '#3e3e42',
            color: '#f1f1f1',
            border: 'none',
            padding: '8px 15px',
            borderRadius: '20px',
            cursor: 'pointer'
          }}
        >
          Back to Onboarding
        </button>
      </div>

      {/* Properties Grid */}
      <div style={{
        padding: '20px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {properties.map(property => (
          <div 
            key={property.id}
            onClick={() => navigate(`/property/${property.id}`)}
            style={{
              background: '#2c2f33',
              borderRadius: '10px',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'transform 0.2s ease',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            <div style={{
              width: '100%',
              height: '200px',
              backgroundImage: `url(${property.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}></div>
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 5px', fontSize: '1.1em' }}>{property.title}</h3>
              <p style={{ margin: '0 0 10px', color: '#aaa', fontSize: '0.9em' }}>{property.location}</p>
              <p style={{ margin: 0, fontSize: '1.2em', fontWeight: '700', color: '#4CAF50' }}>
                {formatPrice(property.price)} <span style={{ fontSize: '0.8em', color: '#aaa' }}>/month</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Simple Property Detail Page
const PropertyDetailPage = () => {
  const navigate = useNavigate()
  
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#1a1a2e',
      color: '#d8d8e0',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        background: '#21213f',
        borderRadius: '10px',
        padding: '20px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          paddingBottom: '10px',
          borderBottom: '1px solid #3c3c6f'
        }}>
          <h1 style={{ margin: 0 }}>Property Details</h1>
          <button 
            onClick={() => navigate('/properties')}
            style={{
              background: 'none',
              border: 'none',
              color: '#b0b0c0',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '50%'
            }}
          >
            ← Back
          </button>
        </div>
        
        <div style={{
          background: '#2e2e50',
          borderRadius: '10px',
          padding: '20px',
          textAlign: 'center'
        }}>
          <h2>The Urban Refuge</h2>
          <p>3 Bedroom Apartment • Near University Campus</p>
          <p style={{ fontSize: '2rem', fontWeight: '700', color: '#4CAF50' }}>
            ₹28,500 / month
          </p>
          <div style={{ marginTop: '20px' }}>
            <button 
              onClick={() => navigate('/final-call')}
              style={{
                background: 'linear-gradient(90deg, #007bff, #00bfff)',
                color: 'white',
                border: 'none',
                padding: '15px 30px',
                borderRadius: '5px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                margin: '0 10px'
              }}
            >
              Contact Landlord
            </button>
            <button 
              onClick={() => navigate('/final-call')}
              style={{
                background: 'linear-gradient(90deg, #8a2be2, #ff1493)',
                color: 'white',
                border: 'none',
                padding: '15px 30px',
                borderRadius: '5px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                margin: '0 10px'
              }}
            >
              Request Tour
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Simple Final Call Page
const FinalCallPage = () => {
  const navigate = useNavigate()
  
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0D0C14',
      color: '#EAEAEA',
      fontFamily: 'Arial, sans-serif',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: '600px', padding: '40px 20px' }}>
        <div style={{ fontSize: '4rem', color: '#4CAF50', marginBottom: '1.5rem' }}>✓</div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Great! We've found your perfect match</h1>
        <p style={{ fontSize: '1.1rem', color: '#B0B0B0', marginBottom: '2rem' }}>
          The Urban Refuge is ready for you. Let's schedule a visit!
        </p>
        
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
          <button 
            onClick={() => alert('Tour requested!')}
            style={{
              background: '#6A32FF',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              padding: '1rem 2.5rem',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Request a Tour
          </button>
          <button 
            onClick={() => alert('Landlord contacted!')}
            style={{
              background: 'transparent',
              border: '2px solid #6A32FF',
              color: '#6A32FF',
              borderRadius: '50px',
              padding: '1rem 2.5rem',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Contact Landlord
          </button>
        </div>
        
        <button 
          onClick={() => navigate('/property/1')}
          style={{
            background: 'none',
            border: 'none',
            color: '#B0B0B0',
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
        >
          ← Back to Property Details
        </button>
      </div>
    </div>
  )
}

function App() {
  return (
    <PropertyProvider>
      <div className="app">
        <Routes>
          <Route path="/" element={<OnboardingPage />} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/search" element={<PropertiesPage />} />
          <Route path="/property/:id" element={<PropertyDetailPage />} />
          <Route path="/final-call" element={<FinalCallPage />} />
        </Routes>
      </div>
    </PropertyProvider>
  )
}

export default App