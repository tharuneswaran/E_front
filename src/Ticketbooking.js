import React, { useState } from "react";
import "./Ticketbooking.css";

function Ticketbooking() {
  const [ticket, setTicket] = useState({
    event: "React Developer Conference",
    row: "A",
    seatNumber: "",
    isVIP: false
  });
  const { event, row, seatNumber, isVIP } = ticket;
  const handleSeatChange = (e) => {
    setTicket({
      ...ticket,         
      seatNumber: e.target.value
    });
  };
  const handleVIPToggle = () => {
    setTicket({
      ...ticket,
      isVIP: !isVIP
    });
  };

  return (
    <div className="booking-container">
      <div className="form-section">
        <h2>Book Your Ticket</h2>

        <input
          type="text"
          value={seatNumber}
          onChange={handleSeatChange}
          placeholder="Enter Seat Number"
        />

        <div className="vip-section">
          <input
            type="checkbox"
            checked={isVIP}
            onChange={handleVIPToggle}
            id="vipCheck"
          />
          <label htmlFor="vipCheck">
            Make it a VIP Ticket
          </label>
        </div>
      </div>
      <div className={isVIP ? "ticket-summary golden-border" : "ticket-summary regular-border"}>
        <h3>{event}</h3>
        <p>
          Row: {row} | Seat: {seatNumber || "Not Selected"}
        </p>

        {isVIP && <p className="vip-badge">🌟 VIP ACCESS 🌟</p>}
      </div>

    </div>
  );
}

export default Ticketbooking;