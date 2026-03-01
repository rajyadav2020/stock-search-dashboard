import React, { useEffect } from 'react';
import useDebounce from '../hooks/useDebounce';

// Notice we are now receiving searchTerm and setSearchTerm as props
const SearchBar = ({ searchTerm, setSearchTerm, onSearch }) => {
  const debouncedSearchTerm = useDebounce(searchTerm, 600);

  useEffect(() => {
    onSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, onSearch]);

  return (
    <div className="search-container" style={{ marginBottom: '0.5rem' }}>
      <input
        type="text"
        className="search-input"
        placeholder="Enter US Stock Symbol (e.g., AAPL, TSLA)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <span className="search-hint">Search your US stock.</span>
    </div>
  );
};

export default SearchBar;