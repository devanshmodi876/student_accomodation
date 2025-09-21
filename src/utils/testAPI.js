// Test API connection
export const testAPI = async () => {
  try {
    console.log('Testing API connection...')
    
    // Test health endpoint
    const healthResponse = await fetch('http://localhost:5000/api/health')
    console.log('Health check status:', healthResponse.status)
    const healthData = await healthResponse.json()
    console.log('Health check data:', healthData)
    
    // Test properties endpoint
    const propertiesResponse = await fetch('http://localhost:5000/api/properties')
    console.log('Properties check status:', propertiesResponse.status)
    const propertiesData = await propertiesResponse.json()
    console.log('Properties check data:', propertiesData)
    
    return {
      health: { status: healthResponse.status, data: healthData },
      properties: { status: propertiesResponse.status, data: propertiesData }
    }
  } catch (error) {
    console.error('API test failed:', error)
    return { error: error.message }
  }
}

// Test CORS
export const testCORS = async () => {
  try {
    console.log('Testing CORS...')
    const response = await fetch('http://localhost:5000/api/properties', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      mode: 'cors'
    })
    console.log('CORS test response:', response)
    return response
  } catch (error) {
    console.error('CORS test failed:', error)
    return { error: error.message }
  }
}
