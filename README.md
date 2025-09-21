# Student Accommodation Platform - React App

A modern, responsive React application for finding student accommodation with AI-powered recommendations.

## 🚀 Features

- **Modern React Architecture**: Built with React 18, Vite, and React Router
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **State Management**: Context API for managing property data and user preferences
- **Interactive Components**: 
  - Property search and filtering
  - Price range sliders
  - Image galleries with navigation
  - Form validation
- **Smooth Animations**: Loading states, transitions, and micro-interactions
- **Accessibility**: Keyboard navigation, ARIA labels, and screen reader support

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation header
│   ├── PropertyCard.jsx # Property listing card
│   └── FilterMenu.jsx  # Property filtering menu
├── pages/              # Page components
│   ├── OnboardingPage.jsx
│   ├── PropertyListingPage.jsx
│   ├── SearchResultsPage.jsx
│   ├── PropertyDetailPage.jsx
│   └── FinalCallPage.jsx
├── context/            # React Context for state management
│   └── PropertyContext.jsx
├── data/               # Static data
│   └── properties.js
├── styles/             # Global styles
│   └── index.css
└── App.jsx             # Main app component
```

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Router DOM** - Client-side routing
- **Lucide React** - Modern icon library
- **CSS3** - Custom styling with animations
- **Context API** - State management

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd student-accommodation-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Key Features

### 1. Onboarding Flow
- User preference collection
- Budget slider with real-time updates
- Form validation
- Progress indicators

### 2. Property Listing
- Grid layout with responsive design
- Real-time search functionality
- Price range filtering
- Sort options (AI Recommended, Price)
- Loading skeleton screens

### 3. Property Details
- Image gallery with navigation
- Detailed property information
- Amenity listings
- Contact actions
- Favorite functionality

### 4. Search Results
- Alternative grid view
- Filter controls
- Map integration ready
- Notification system

### 5. Final Call-to-Action
- Success animations
- Property summary
- Action buttons
- Navigation back to details

## 🎨 Design Features

- **Dark Theme**: Modern dark UI with accent colors
- **Smooth Animations**: CSS transitions and keyframe animations
- **Loading States**: Skeleton screens and loading indicators
- **Hover Effects**: Interactive elements with visual feedback
- **Responsive Grid**: Adaptive layouts for all screen sizes

## 🔧 Customization

### Adding New Properties

Edit `src/data/properties.js` to add new property listings:

```javascript
{
  id: 7,
  title: "New Property",
  location: "Location",
  price: 30000,
  bedrooms: 2,
  image: "image-url",
  amenities: ["WiFi", "Gym"],
  // ... other properties
}
```

### Styling

- Global styles: `src/styles/index.css`
- Component styles: Individual `.css` files
- CSS variables for consistent theming
- Responsive breakpoints: 768px, 480px

### State Management

The app uses React Context for state management. Key features:
- Property data and filtering
- User preferences
- Search functionality
- Price range management

## 📱 Responsive Design

- **Desktop**: Full grid layout with sidebar
- **Tablet**: Adjusted grid columns
- **Mobile**: Single column layout with touch-friendly controls

## 🚀 Performance Optimizations

- **Code Splitting**: Route-based code splitting
- **Lazy Loading**: Images and components
- **Memoization**: React.memo for expensive components
- **Efficient Re-renders**: Optimized state updates

## 🔮 Future Enhancements

- [ ] Backend integration
- [ ] User authentication
- [ ] Real-time chat
- [ ] Payment integration
- [ ] Advanced filtering
- [ ] Map integration
- [ ] PWA features
- [ ] Dark/light theme toggle

## 📄 License

This project is for educational purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

Built with ❤️ using React and modern web technologies.
