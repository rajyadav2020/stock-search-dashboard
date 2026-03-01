import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/Searchbar';
import StockDetails from './components/Stockdetails';
import SkeletonLoader from './components/SkeletonLoader';
import useStockData from './hooks/usestockdata';

function App() {
  const { data, loading, error, fetchStock } = useStockData();
  const [searchTerm, setSearchTerm] = useState('');

  // --- FEATURE 5: Dark Mode State ---
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check local storage for saved preference on initial load
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark';
  });

  // Apply the dark theme class to the body tag whenever the state changes
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // --- FEATURE 2: Recent Searches State ---
  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem('recentSearches');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (data && data.symbol) {
      setRecentSearches(prev => {
        const updated = [data.symbol, ...prev.filter(sym => sym !== data.symbol)].slice(0, 5);
        localStorage.setItem('recentSearches', JSON.stringify(updated));
        return updated;
      });
    }
  }, [data]);

  const handleRecentSearchClick = (symbol) => {
    setSearchTerm(symbol);
  };

  return (
    <div className="dashboard-container">
      {/* Header with Dark Mode Toggle */}
      <div className="header-container">
        <h1>Stock Search</h1>
        <button 
          className="theme-toggle" 
          onClick={() => setIsDarkMode(!isDarkMode)}
        >
          {isDarkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
      
      <SearchBar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        onSearch={fetchStock} 
      />

      {recentSearches.length > 0 && (
        <div className="recent-searches">
          <span className="recent-label">Recent:</span>
          {recentSearches.map(sym => (
            <button 
              key={sym} 
              className="recent-chip" 
              onClick={() => handleRecentSearchClick(sym)}
            >
              {sym}
            </button>
          ))}
        </div>
      )}

      {/* FEATURE 3: Skeleton Loader replaces plain text */}
      {loading && <SkeletonLoader />}
      
      {error && !loading && <div className="error-message">{error}</div>}
      
      {data && !loading && !error && <StockDetails stock={data} />}
    </div>
  );
}

export default App;