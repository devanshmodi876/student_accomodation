import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProperty } from '../context/PropertyContext'
import './OnboardingPage.css'

const OnboardingPage = () => {
  const navigate = useNavigate()
  const { setUserPreferences } = useProperty()
  
  const [formData, setFormData] = useState({
    name: '',
    accommodationType: 'Hostel',
    budget: 25000,
    students: 1,
    rooms: 1
  })

  const [errors, setErrors] = useState({})

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'budget' || name === 'students' || name === 'rooms' 
        ? parseInt(value) || 0 
        : value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (formData.students < 1) {
      newErrors.students = 'Number of students must be at least 1'
    }
    
    if (formData.rooms < 1) {
      newErrors.rooms = 'Number of rooms must be at least 1'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      setUserPreferences(formData)
      navigate('/properties')
    }
  }

  const formatBudget = (value) => {
    return `₹${value.toLocaleString('en-IN')}`
  }

  return (
    <div className="onboarding-container">
      <div className="form-container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '60%' }}></div>
        </div>
        
        <h1 className="form-title">Let's find your perfect home!</h1>
        <p className="form-subtitle">Just a few quick questions to personalize your search</p>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="name" className="input-label">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleInputChange}
              className={errors.name ? 'error' : ''}
              required
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="input-group">
            <label className="input-label">Type of Accommodation</label>
            <div className="radio-group">
              {['Hostel', 'PG', 'Flat'].map(type => (
                <label key={type} className="radio-label">
                  <input
                    type="radio"
                    name="accommodationType"
                    value={type}
                    checked={formData.accommodationType === type}
                    onChange={handleInputChange}
                  />
                  <span className="custom-radio"></span>
                  {type}
                </label>
              ))}
            </div>
          </div>
          
          <div className="input-group">
            <label className="input-label">Monthly Budget</label>
            <div className="slider-group">
              <span className="currency">₹</span>
              <input
                type="range"
                name="budget"
                min="10000"
                max="100000"
                value={formData.budget}
                onChange={handleInputChange}
                className="budget-slider"
              />
              <span className="budget-value">{formatBudget(formData.budget)}</span>
            </div>
            <div className="budget-range">
              <span>₹10,000</span>
              <span>₹1,00,000</span>
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="students" className="input-label">Number of Students</label>
            <input
              type="number"
              id="students"
              name="students"
              placeholder="How many students will live here?"
              min="1"
              max="10"
              value={formData.students}
              onChange={handleInputChange}
              className={errors.students ? 'error' : ''}
              required
            />
            {errors.students && <span className="error-message">{errors.students}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="rooms" className="input-label">Preferred Number of Rooms</label>
            <input
              type="number"
              id="rooms"
              name="rooms"
              placeholder="How many rooms do you need?"
              min="1"
              max="5"
              value={formData.rooms}
              onChange={handleInputChange}
              className={errors.rooms ? 'error' : ''}
              required
            />
            {errors.rooms && <span className="error-message">{errors.rooms}</span>}
          </div>

          <button type="submit" className="continue-button">
            Find My Home
          </button>
        </form>
      </div>
    </div>
  )
}

export default OnboardingPage
