import React, { useState } from "react";
import "./Userprofile.css";

function Userprofile() {
  const [user, setUser] = useState({
    name: "Tharun",
    email: "tharun@gmail.com",
    settings: { theme: "light", isPublic: true }
  });
  const { name, settings } = user;
  const { theme, isPublic } = settings;
  const handleNameChange = (e) => {
    setUser({
      ...user,
      name: e.target.value
    });
  };
  const switchTheme = () => {
    setUser({
      ...user,
      settings: {
        ...user.settings,
        theme: theme === "light" ? "dark" : "light"
      }
    });
  };

  return (
    <div className={`main-container ${theme}`}>
      <div className="card">
        <h1>Welcome, {name}!</h1>
        {isPublic && <p className="badge">Public Profile</p>}

        <input
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Enter new name"
        />

        <button onClick={switchTheme}>Switch Theme</button>
      </div>
    </div>
  );
}

export default Userprofile;