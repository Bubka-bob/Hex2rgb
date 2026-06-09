
import React, { useState } from "react";
import "./index.css";

const App = () => {
  const [inputValue, setInputValue] = useState<string>("");
  const [rgb, setRgb] = useState<string | null>(null);
  const [error, setError] = useState<boolean>(false);
  const [bgColor, setBgColor] = useState<string>("#9921ff"); // Состояние для цвета фона

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (value.length !== 7) {
      setError(false);
      setRgb(null);
      return;
    }

    const hexRegex = /^#[0-9a-fA-F]{6}$/;
    if (!hexRegex.test(value)) {
      setError(true);
      setRgb(null);
      return;
    }

    const r = parseInt(value.slice(1, 3), 16);
    const g = parseInt(value.slice(3, 5), 16);
    const b = parseInt(value.slice(5, 7), 16);

    setRgb(`rgb(${r}, ${g}, ${b})`);
    setError(false);
    setBgColor(value); 
  };

  return (
    <div className="app-root" style={{ backgroundColor: bgColor }}>
      {/* Передаем цвет фону нашего рутового элемента */}
      <div className="container">
        <input
          className="input-field"
          type="text"
          value={inputValue}
          onChange={handleChange}
          maxLength={7}
          placeholder="#ffffff"
        />
        <div className={`result ${error ? "error" : ""}`}>
          {error ? "Ошибкa!" : rgb || ""}
        </div>
      </div>
    </div>
  );
};

export default App;