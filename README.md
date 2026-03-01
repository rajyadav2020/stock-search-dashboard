# Stock Search Dashboard 📈

A high-performance, responsive React application that allows users to search for U.S. stock symbols and view real-time company essentials, historical data, and pricing trends. Built as part of a Frontend Developer Internship Assessment.

**[🚀 View Live Demo Here] (Insert your Vercel link here)**

## ✨ Core Features
* **Real-time API Integration:** Fetches and displays stock data (Company Name, Current Price, Day High/Low, and Last Updated Time) using the Financial Modeling Prep (FMP) API.
* **Frontend Caching:** Implements `sessionStorage` to cache previously searched stocks, preventing redundant API calls and optimizing application speed.
* **Graceful Error Handling:** Catches invalid tickers, empty results, and API limit errors, displaying user-friendly feedback.
* **Loading States:** Provides immediate visual feedback while network requests are resolving.

## 🌟 Bonus & Advanced Features Implemented
* **Debounced Search Input (Official Bonus):** Custom `useDebounce` hook delays the API call by 600ms until the user stops typing, drastically reducing unnecessary network requests.
* **Advanced TTL Caching:** The caching system includes a 5-minute Time-To-Live (TTL) expiration. If a user searches for a cached stock after 5 minutes, it automatically fetches fresh data.
* **Recent Searches History:** Saves the last 5 successful searches to `localStorage` and displays them as quick-click chips below the search bar.
* **Historical Data Display:** Integrates a secondary API call to safely fetch and display the last 5 days of closing prices in a clean table, along with 52-Week Highs/Lows.
* **Skeleton Loading UI:** Replaces plain loading text with a modern, pulsating skeleton layout that mimics the data card for better perceived performance.
* **Dynamic Price Color Coding:** The current price text dynamically turns green (top 30% of day's range) or red (bottom 30% of day's range) based on daily performance.
* **Dark Mode Toggle:** A persistent light/dark theme toggle that saves user preferences via `localStorage` and utilizes CSS variables for seamless switching.
* **Fully Responsive:** Custom CSS media queries ensure the dashboard, stats grid, and history table look perfect on both desktop and mobile screens.

## 🛠️ Tech Stack
* **Frontend:** React (Hooks: `useState`, `useEffect`, `useCallback`)
* **Styling:** Vanilla CSS (CSS Variables, Flexbox, Grid, Media Queries)
* **API:** Financial Modeling Prep (FMP) API
* **Deployment:** Vercel

## ⚙️ Setup Instructions

Follow these steps to run the project locally without errors:

1. **Clone the repository:**
   \`\`\`bash
   git clone <your-github-repo-url>
   cd stock-search-dashboard
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Configure Environment Variables (API Key):**
   * Sign up at [Financial Modeling Prep](https://site.financialmodelingprep.com/) to get a free API key.
   * Create a file named `.env` in the root of the project folder.
   * Add your API key to the file like this (assuming Vite build tool):
     \`\`\`env
     VITE_FMP_API_KEY=your_actual_api_key_here
     \`\`\`
   *(Note: The free tier API key is limited to U.S. stocks and 250 calls per day).*

4. **Start the development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Open the app:**
   Visit `http://localhost:5173` in your browser.

## 📁 Project Structure
* `/src/components`: Contains reusable UI components (`SearchBar`, `StockDetails`, `SkeletonLoader`).
* `/src/hooks`: Contains custom React hooks (`useStockData` for API/caching, `useDebounce` for search input).
* `/src/App.jsx`: Main application container managing global state.
* `/src/App.css`: Vanilla CSS styling including dark mode logic and mobile responsiveness.