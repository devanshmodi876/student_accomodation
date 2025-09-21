export const properties = [
  {
    id: 1,
    title: "The Urban Refuge",
    location: "Near University Campus",
    price: 28500,
    bedrooms: 3,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
    amenities: ["WiFi", "Gym", "Kitchen", "Bathroom", "Parking", "Bedroom"],
    ribbon: "Best Match",
    description: "Welcome to The Urban Refuge, a modern student accommodation designed for comfort and convenience. This beautifully furnished 3-bedroom apartment offers the perfect blend of style and functionality for university students.",
    fullDescription: [
      "Welcome to The Urban Refuge, a modern student accommodation designed for comfort and convenience. This beautifully furnished 3-bedroom apartment offers the perfect blend of style and functionality for university students.",
      "Located just 5 minutes from the university campus, this property provides easy access to academic buildings, libraries, and student facilities. The apartment features spacious bedrooms, a fully equipped kitchen, and a comfortable living area perfect for studying and relaxation.",
      "Our modern amenities include high-speed internet, on-site fitness center, laundry facilities, and 24/7 security to ensure your safety and peace of mind. The building also features a rooftop garden where you can unwind after a long day of classes.",
      "The Urban Refuge is more than just accommodation - it's a community where students can thrive academically and socially. Join our vibrant student community and make this your home away from home."
    ],
    detailedAmenities: [
      { icon: "📶", name: "High-Speed Wi-Fi" },
      { icon: "🏋️", name: "Fitness Center" },
      { icon: "🍳", name: "Fully Equipped Kitchen" },
      { icon: "🧺", name: "Laundry Facilities" },
      { icon: "🅿️", name: "Parking Available" },
      { icon: "🔒", name: "24/7 Security" }
    ]
  },
  {
    id: 2,
    title: "Campus View Residency",
    location: "5 min from University",
    price: 22000,
    bedrooms: 3,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    amenities: ["WiFi", "Study Room", "Laundry", "Security", "Parking", "Bedroom"],
    description: "A cozy student residence with excellent campus connectivity and modern amenities."
  },
  {
    id: 3,
    title: "Student Hub Apartments",
    location: "Downtown Area",
    price: 35000,
    bedrooms: 4,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    amenities: ["WiFi", "Gym", "Pool", "Cafeteria", "Parking", "Bedroom"],
    ribbon: "New",
    description: "Premium student accommodation in the heart of the city with luxury amenities."
  },
  {
    id: 4,
    title: "Budget Student Hostel",
    location: "Near Metro Station",
    price: 18000,
    bedrooms: 1,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    amenities: ["WiFi", "Common Room", "Laundry", "Security", "Bedroom"],
    description: "Affordable accommodation perfect for budget-conscious students."
  },
  {
    id: 5,
    title: "Elite Student Suites",
    location: "City Center",
    price: 45000,
    bedrooms: 2,
    image: "https://images.unsplash.com/photo-1555854877-bab0e828d46f?w=400&h=300&fit=crop",
    amenities: ["WiFi", "Gym", "Pool", "Spa", "Parking", "Bedroom"],
    ribbon: "Premium",
    description: "Luxury student accommodation with premium amenities and services."
  },
  {
    id: 6,
    title: "Shared Living Space",
    location: "Residential Area",
    price: 25000,
    bedrooms: 2,
    image: "https://images.unsplash.com/photo-1560185127-6c4a3a4a0b8a?w=400&h=300&fit=crop",
    amenities: ["WiFi", "Kitchen", "Laundry", "Garden", "Parking", "Bedroom"],
    description: "Perfect for students who prefer shared living with a community feel."
  }
]

export const getPropertyById = (id) => {
  return properties.find(property => property.id === parseInt(id))
}
