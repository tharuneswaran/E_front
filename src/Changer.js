import React, { useState } from "react";
import "./Changer.css";

const Changer = () => {
  // 1. State to store the background color value
  const [color, setColor] = useState("lightblue");

  // 2. Function to update color whenever the user types in the input box
  const handleChange = (e) => {
    setColor(e.target.value);
  };

  return (
    // 3. Dynamic background color applied using inline styling
    <div className="changer-container" style={{ backgroundColor: color }}>
      <div className="changer-card">
        <h2>Background Color Changer</h2>
        <p>Type any color name (e.g. <b>red</b>, <b>coral</b>, <b>skyblue</b>) or hex code (e.g. <b>#ffcc00</b>):</p>

        {/* 4. Controlled input box */}
        <input
          type="text"
          value={color}
          onChange={handleChange}
          placeholder="Type a color..."
          className="color-input"
        />

        {/* Display the current color */}
        <p className="color-display">
          Current Color: <span>{color || "none"}</span>
        </p>

        {/* Preset buttons for quick testing */}
        <div className="preset-buttons">
          <button onClick={() => setColor("lightpink")}>Pink</button>
          <button onClick={() => setColor("lightgreen")}>Green</button>
          <button onClick={() => setColor("gold")}>Gold</button>
          <button onClick={() => setColor("#ffffff")}>Reset</button>
        </div>
      </div>
    </div>
  );
};

export default Changer;