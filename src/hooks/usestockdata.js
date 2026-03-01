import { useState, useCallback } from 'react';

// Replace with your actual FMP API key
const API_KEY = import.meta.env.VITE_FMP_API_KEY; 

// Set cache expiration time (5 minutes in milliseconds)
const CACHE_TTL = 5 * 60 * 1000; 

export default function useStockData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStock = useCallback(async (ticker) => {
    if (!ticker) {
      setData(null);
      setError(null);
      return;
    }

    const symbol = ticker.toUpperCase();

    // 1. Check Cache and Timestamp safely
    const cachedItem = sessionStorage.getItem(`stock_${symbol}`);
    if (cachedItem) {
      try {
        const parsedCache = JSON.parse(cachedItem);
        
        // Make sure it has the new structure (data AND timestamp)
        if (parsedCache && parsedCache.timestamp && parsedCache.data) {
          const isExpired = Date.now() - parsedCache.timestamp > CACHE_TTL;

          if (!isExpired) {
            setData(parsedCache.data);
            setError(null);
            return; // Cache is valid and fresh, exit early!
          }
        }
      } catch (e) {
        // If there's an error reading the cache, just ignore it and fetch fresh data
        console.warn("Invalid cache format, fetching new data...");
      }
    }

    // 2. Fetch fresh data
    setLoading(true);
    setError(null);

   try {
      // Fetch Live Quote
      const response = await fetch(
        `https://financialmodelingprep.com/stable/quote?symbol=${symbol}&apikey=${API_KEY}`
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.["Error Message"] || `API Error: ${response.status}`);
      }

      const result = await response.json();

      if (!result || result.length === 0) {
        throw new Error(`Stock symbol "${symbol}" not found.`);
      }

      const stockData = result[0];

      // Fetch Past 5 Days History (Fails silently if free API blocks it)
      let past5Days = [];
      try {
        const historyResponse = await fetch(
          `https://financialmodelingprep.com/api/v3/historical-price-full/${symbol}?timeseries=5&apikey=${API_KEY}`
        );
        if (historyResponse.ok) {
          const historyData = await historyResponse.json();
          if (historyData.historical) {
            past5Days = historyData.historical.map(day => ({
              date: day.date,
              close: day.close
            }));
          }
        }
      } catch (historyErr) {
        console.warn("Could not fetch historical data. Free API limit may apply.");
      }
      
      const formattedData = {
        symbol: stockData.symbol,
        name: stockData.name,
        price: stockData.price,
        dayHigh: stockData.dayHigh,
        dayLow: stockData.dayLow,
        yearHigh: stockData.yearHigh, // 52 Week High
        yearLow: stockData.yearLow,   // 52 Week Low
        lastUpdated: new Date(stockData.timestamp * 1000).toLocaleTimeString(),
        past5Days: past5Days          // Array of last 5 days
      };

      // Save to cache WITH the current timestamp
      sessionStorage.setItem(
        `stock_${symbol}`, 
        JSON.stringify({ data: formattedData, timestamp: Date.now() })
      );
      
      setData(formattedData);
      
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchStock };
}