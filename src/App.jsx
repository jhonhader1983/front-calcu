import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [prices, setPrices] = useState({});
  const [amount, setAmount] = useState("");
  const [selected, setSelected] = useState("bitcoin");
  const [result, setResult] = useState("");

  useEffect(() => {
    fetch("https://back-calcu.onrender.com/api/prices")
      .then((res) => res.json())
      .then((data) => setPrices(data.prices))
      .catch((err) => console.error("Error cargando precios:", err));
  }, []);

  const convert = () => {
    const price = prices[selected]?.usd;
    if (!price) return;

    const total = amount * price;
    setResult(`${amount} ${selected} = $${total.toLocaleString()}`);
  };

  return (
    <div className="container">
      <h1>Cripto Precios + Calculadora</h1>

      {/* CARDS DE PRECIOS */}
      <div className="crypto-list">
        {Object.entries(prices).map(([name, info]) => (
          <div className="crypto-card" key={name}>
            <div className="crypto-name">{name.toUpperCase()}</div>
            <div className="crypto-price">${info.usd.toLocaleString()}</div>
          </div>
        ))}
      </div>

      {/* CALCULADORA */}
      <div className="calculator">
        <h2>Calculadora Cripto → USD</h2>

        <input
          type="number"
          placeholder="Cantidad de cripto"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select value={selected} onChange={(e) => setSelected(e.target.value)}>
          {Object.keys(prices).map((c) => (
            <option key={c} value={c}>
              {c.toUpperCase()}
            </option>
          ))}
        </select>

        <button onClick={convert}>Convertir</button>

        {result && <div className="result">{result}</div>}
      </div>
    </div>
  );
}

export default App;
