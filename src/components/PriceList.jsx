import { useState, useEffect } from "react";

export default function PriceList() {
  const [prices, setPrices] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadPrices() {
    try {
      const res = await fetch("http://localhost:4000/api/prices");
      const data = await res.json();
      if (data.success) setPrices(data.prices);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadPrices();
  }, []);

  if (loading) return <p>Cargando precios...</p>;
  if (!prices) return <p>Error cargando precios</p>;

  return (
    <div className="card">
      <h2>Precios de Cripto (USD)</h2>
      <ul>
        {Object.entries(prices).map(([coin, data]) => (
          <li key={coin}>
            <strong>{coin.toUpperCase()}</strong>: $
            {data.usd.toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}
