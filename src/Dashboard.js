import React, { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [character, setCharacter] = useState({
    name: "Hero",
    stats: { health: 100, mana: 50 }
  });
  const { name, stats } = character;
  const { health, mana } = stats;
  const handleNameChange = (e) => {
    setCharacter({
      ...character,          
      name: e.target.value
    });
  };
  const takeDamage = () => {
    setCharacter({
      ...character,
      stats: {
        ...character.stats,  
        health: health - 15
      }
    });
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">

        <h2>{name}</h2>
        <div className="status-bar">
          <p
            style={{
              color: health < 20 ? "red" : "green"
            }}
          >
            Health: {health}
          </p>

          <p>Mana: {mana}</p>
        </div>
        <input
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Rename your character"
        />

        <button onClick={takeDamage}>
          Take Damage
        </button>

      </div>
    </div>
  );
}

export default Dashboard;