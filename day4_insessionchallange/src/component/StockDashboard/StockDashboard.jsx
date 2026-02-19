import { useState, useEffect } from 'react';
import StockList from '../StockList/StockList';
import Card from '../Card/Card';
import './StockDashboard.css';

export default function StockDashboard() {
  const [watchlist, setWatchlist] = useState([]);
  const [isMarketOpen, setIsMarketOpen] = useState(true);
  function addStock(symbol) {
    const newStock = {
      id: crypto.randomUUID(),
      symbol : symbol.toUpperCase(),
      price: 100 + Math.random() * 50 // random initial price
    };
    setWatchlist(prev => [...prev, newStock]);
    }

    function removeStock(id) {
      setWatchlist(prev => prev.filter(stock => stock.id !== id));
    }

    const totalValue = watchlist.reduce((sum, stock) => sum + stock.price, 0);

    return (
      <div className="stock-dashboard">
        <h2>Stock Dashboard</h2>
        <div className="dashboard-controls">
          <button onClick={() => setIsMarketOpen(!isMarketOpen)}>
            {isMarketOpen ? "Close Market" : "Open Market"}
          </button>
        </div>
        <Card>
          <h3>Watchlist</h3>
          <StockList stocks={watchlist} onRemove={removeStock} />
          <p>Total Value: ${totalValue.toFixed(2)}</p>
        </Card>
      </div>
    );  
}
