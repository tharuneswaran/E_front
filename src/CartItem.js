import React, { useState } from "react";
import "./CartItem.css";

function CartItem() {
  const [item, setItem] = useState({
    id: 1,
    title: "Wireless Mouse",
    price: 500,
    qty: 1
  });
  const [isMember, setIsMember] = useState(true);
  const { title, price, qty } = item;
  const increaseQty = () => {
    setItem({
      ...item,
      qty: qty + 1
    });
  };
  const decreaseQty = () => {
    if (qty > 1) {
      setItem({
        ...item,
        qty: qty - 1
      });
    }
  };
  const toggleMembership = () => {
    setIsMember(!isMember);
  };

  return (
    <div className="cart-container">
      <div className="cart-card">

        <h2>{title}</h2>
        <p>Price: ₹{price}</p>
        <div className="qty-controls">
          <button onClick={decreaseQty}>-</button>
          <span>{qty}</span>
          <button onClick={increaseQty}>+</button>
        </div>
        {qty > 5 && <p className="badge">Free Shipping!</p>}
        <p className="final-price">
          {isMember
            ? `Member Price: ₹${(price * 0.9).toFixed(2)}`
            : `Regular Price: ₹${price}`}
        </p>

        <button className="member-btn" onClick={toggleMembership}>
          Toggle Membership
        </button>

      </div>
    </div>
  );
}

export default CartItem;