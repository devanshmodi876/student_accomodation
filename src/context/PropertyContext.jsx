import React, { createContext, useContext, useReducer, useEffect } from 'react'

const PropertyContext = createContext()

const initialState = {
  properties: [],
  filteredProperties: [],
  searchTerm: '',
  priceRange: [10000, 100000],
  selectedAmenities: [],
  sortBy: 'recommended',
  loading: false,
  error: null,
  userPreferences: {
    name: '',
    accommodationType: 'Hostel',
    budget: 25000,
    students: 1,
    rooms: 1
  }
}

const propertyReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      }
    
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      }
    
    case 'SET_PROPERTIES':
      return {
        ...state,
        properties: action.payload,
        filteredProperties: action.payload,
        loading: false,
        error: null
      }
    
    case 'SET_SEARCH_TERM':
      return {
        ...state,
        searchTerm: action.payload,
        filteredProperties: filterProperties({
          ...state,
          searchTerm: action.payload
        })
      }
    
    case 'SET_PRICE_RANGE':
      return {
        ...state,
        priceRange: action.payload,
        filteredProperties: filterProperties({
          ...state,
          priceRange: action.payload
        })
      }
    
    case 'SET_AMENITIES':
      return {
        ...state,
        selectedAmenities: action.payload,
        filteredProperties: filterProperties({
          ...state,
          selectedAmenities: action.payload
        })
      }
    
    case 'SET_SORT_BY':
      return {
        ...state,
        sortBy: action.payload,
        filteredProperties: sortProperties({
          ...state,
          sortBy: action.payload
        })
      }
    
    case 'SET_USER_PREFERENCES':
      return {
        ...state,
        userPreferences: { ...state.userPreferences, ...action.payload }
      }
    
    case 'RESET_FILTERS':
      return {
        ...state,
        searchTerm: '',
        priceRange: [10000, 100000],
        selectedAmenities: [],
        sortBy: 'recommended',
        filteredProperties: state.properties
      }
    
    default:
      return state
  }
}

const filterProperties = (state) => {
  let filtered = [...state.properties]
  
  // Filter by search term
  if (state.searchTerm) {
    const searchLower = state.searchTerm.toLowerCase()
    filtered = filtered.filter(property =>
      property.title.toLowerCase().includes(searchLower) ||
      property.location.toLowerCase().includes(searchLower)
    )
  }
  
  // Filter by price range
  filtered = filtered.filter(property =>
    property.price >= state.priceRange[0] && property.price <= state.priceRange[1]
  )
  
  // Filter by amenities
  if (state.selectedAmenities.length > 0) {
    filtered = filtered.filter(property =>
      state.selectedAmenities.every(amenity =>
        property.amenities.some(a => a.name === amenity)
      )
    )
  }
  
  return sortProperties({ ...state, filteredProperties: filtered })
}

const sortProperties = (state) => {
  const propertiesToSort = state.filteredProperties || state.properties
  
  switch (state.sortBy) {
    case 'price-low':
      return [...propertiesToSort].sort((a, b) => a.price - b.price)
    case 'price-high':
      return [...propertiesToSort].sort((a, b) => b.price - a.price)
    case 'recommended':
    default:
      return [...propertiesToSort]
  }
}

// API functions
const fetchProperties = async () => {
  try {
    console.log('Fetching properties from API...')
    const response = await fetch('http://localhost:5000/api/properties', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      mode: 'cors'
    })
    
    console.log('API Response status:', response.status)
    console.log('API Response headers:', response.headers)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('API Error response:', errorText)
      throw new Error(`Failed to fetch properties: ${response.status} ${errorText}`)
    }
    
    const data = await response.json()
    console.log('API Response data:', data)
    return data.data || []
  } catch (error) {
    console.error('Error fetching properties:', error)
    throw error
  }
}

export const PropertyProvider = ({ children }) => {
  const [state, dispatch] = useReducer(propertyReducer, initialState)
  
  // Fetch properties on component mount
  useEffect(() => {
    const loadProperties = async () => {
      dispatch({ type: 'SET_LOADING', payload: true })
      try {
        const properties = await fetchProperties()
        dispatch({ type: 'SET_PROPERTIES', payload: properties })
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message })
        // Fallback to local data if API fails
        const { properties } = await import('../data/properties')
        dispatch({ type: 'SET_PROPERTIES', payload: properties })
      }
    }
    
    loadProperties()
  }, [])
  
  const value = {
    ...state,
    dispatch,
    setSearchTerm: (term) => dispatch({ type: 'SET_SEARCH_TERM', payload: term }),
    setPriceRange: (range) => dispatch({ type: 'SET_PRICE_RANGE', payload: range }),
    setAmenities: (amenities) => dispatch({ type: 'SET_AMENITIES', payload: amenities }),
    setSortBy: (sortBy) => dispatch({ type: 'SET_SORT_BY', payload: sortBy }),
    setUserPreferences: (preferences) => dispatch({ type: 'SET_USER_PREFERENCES', payload: preferences }),
    resetFilters: () => dispatch({ type: 'RESET_FILTERS' }),
    refreshProperties: async () => {
      dispatch({ type: 'SET_LOADING', payload: true })
      try {
        const properties = await fetchProperties()
        dispatch({ type: 'SET_PROPERTIES', payload: properties })
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message })
      }
    }
  }
  
  return (
    <PropertyContext.Provider value={value}>
      {children}
    </PropertyContext.Provider>
  )
}

export const useProperty = () => {
  const context = useContext(PropertyContext)
  if (!context) {
    throw new Error('useProperty must be used within a PropertyProvider')
  }
  return context
}