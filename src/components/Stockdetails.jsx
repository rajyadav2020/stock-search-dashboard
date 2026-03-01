import React from 'react';

const StockDetails = ({ stock }) => {
  if (!stock) return null;

  const getPriceColorClass = () => {
    if (!stock.price || !stock.dayHigh || !stock.dayLow || stock.dayHigh === stock.dayLow) return '';
    const percentage = (stock.price - stock.dayLow) / (stock.dayHigh - stock.dayLow);
    if (percentage >= 0.7) return 'price-high';
    if (percentage <= 0.3) return 'price-low';
    return ''; 
  };

  return (
    <div className="stock-card">
      <div className="stock-header">
        <h2>{stock.name} ({stock.symbol})</h2>
        <p className={`current-price ${getPriceColorClass()}`}>
          ${stock.price?.toFixed(2)}
        </p>
      </div>
      
      {/* Updated Stats Grid including 52-Week Data */}
      <div className="stock-stats">
        <div className="stat-box">
          <span className="stat-label">Today's High</span>
          <span className="stat-value">${stock.dayHigh?.toFixed(2)}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Today's Low</span>
          <span className="stat-value">${stock.dayLow?.toFixed(2)}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">52 Week High</span>
          <span className="stat-value">${stock.yearHigh?.toFixed(2)}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">52 Week Low</span>
          <span className="stat-value">${stock.yearLow?.toFixed(2)}</span>
        </div>
      </div>

      {/* New Past 5 Days Table */}
      {stock.past5Days && stock.past5Days.length > 0 && (
        <div className="history-section">
          <h3 className="history-title">Past 5 Days History</h3>
          <table className="history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Closing Price</th>
              </tr>
            </thead>
            <tbody>
              {stock.past5Days.map(day => (
                <tr key={day.date}>
                  <td>{day.date}</td>
                  <td>${day.close?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      <p className="last-updated" style={{marginTop: '1.5rem'}}>Last Updated: {stock.lastUpdated}</p>
    </div>
  );
};

export default StockDetails;