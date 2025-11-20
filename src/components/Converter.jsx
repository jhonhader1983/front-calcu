import { useState, useEffect } from "react";

export default function Converter() {
  const [prices, setPrices] = useState({});
  const [crypto, setCrypto] = useState("bitcoin");
  const [amount, setAmount] = useState(1);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/prices")
      .then((r) => r.json())
      .then((d) => {
        if (d.success) setPrices(d.prices);
      });
  }, []);

  useEffect(() => {
    if (prices[crypto]) {
      const dollars = prices[crypto].usd * amount;
      setResult(dollars);
    }
  }, [crypto, amount, prices]);

  return (
    <div className="card">
      <h2>Calculadora Cripto → USD</h2>

      <div className="row">
        <label>
          Seleccionar moneda:
          <select value={crypto} onChange={(e) => setCrypto(e.target.value)}>
            {Object.keys(prices).map((c) => (
              <option key={c} value={c}>
                {c.toUpperCase()}
              </option>
            ))}
          </select>
        </label>

        <label>
          Cantidad:
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </label>
      </div>

      {result !== null && (
        <p>
          <strong>{amount}</strong> {crypto.toUpperCase()} ={" "}
          <strong>${result.toLocaleString()}</strong>
        </p>
      )}
    </div>
  );
}
