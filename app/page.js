"use client";

import Image from "next/image";
import styles from "./page.module.css";

import { useState, useEffect } from "react";

function CelsiusInput({ value, onChange }) {
  return (
    <input 
      value={value} 
      onChange={(e) => onChange(e.target.value)} 
      placeholder="Celsius"
    />
  );
}

function FahrenheitInput({ value, onChange }) {
  return (
    <input 
      value={value} 
      onChange={(e) => onChange(e.target.value)} 
      placeholder="Fahrenheit"
    />
  );
}

function Details({ visible }) {
  return visible ? <p>Here are some details...</p> : null;
}

export default function Home() {

  const [count, setCount] = useState(0);

  function reset() {
    setCount(count => count+1);
    setCount(count => count+1);
  }

  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={reset}>Reset</button>
    </>
  );

  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval); // cleanup
  }, []); // empty array = run only once on mount

  return <h2>⏱️ Timer: {seconds} sec</h2>;

  const [showDetails, setShowDetails] = useState(false);

  return (
    <div>
      <label>
        <input 
          type="checkbox" 
          checked={showDetails} 
          onChange={(e) => setShowDetails(e.target.checked)} 
        />
        Show Details
      </label>

      {/* Both children now depend on the same source */}
      <Details visible={showDetails} />
      <Details visible={showDetails} />
    </div>
  );


  const [temperature, setTemperature] = useState("");

  const handleCelsiusChange = (celsius) => {
    setTemperature(celsius);
  };

  const handleFahrenheitChange = (fahrenheit) => {
    setTemperature(((fahrenheit - 32) * 5) / 9);
  };

  const celsius = temperature;
  const fahrenheit = (temperature * 9) / 5 + 32;

  return (
    <div>
      <CelsiusInput value={celsius} onChange={handleCelsiusChange} />
      <FahrenheitInput value={fahrenheit} onChange={handleFahrenheitChange} />
    </div>
  );
}