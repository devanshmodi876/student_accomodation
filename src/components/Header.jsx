import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Grid, Filter } from 'lucide-react'
import './Header.css'

const Header = ({ 
  title = "AI Student Homes", 
  showSearch = true, 
  showBack = false,
  showFilter = true,
  onSearchChange,
  searchValue = ""
}) => {
  const navigate = useNavigate()

  const handleBackClick = () => {
    navigate(-1)
  }

  return (
    <header className="header">
      <div className="header-left">
        {showBack && (
          <button className="back-button" onClick={handleBackClick}>
            <i className="fas fa-arrow-left"></i>
          </button>
        )}
        <span className="header-title">{title}</span>
        {showSearch && (
          <div className="header-icons">
            <Search className="icon" size={16} />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search properties, locations..."
              value={searchValue}
              onChange={(e) => onSearchChange?.(e.target.value)}
            />
            <Link to="/search" title="Grid View">
              <Grid className="icon" size={16} />
            </Link>
          </div>
        )}
      </div>
      <div className="header-right">
        <span className="sort-label">Sort By</span>
        <button className="sort-button">AI Recommended</button>
        {showFilter && (
          <div className="header-icons filter-icon" title="Filter Options">
            <Filter className="icon" size={16} />
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
