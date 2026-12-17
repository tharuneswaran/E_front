import React, { useEffect, useState } from "react";
import axios from "axios";

import OrderTimeline from "./OrderTimeline";


const Order = () => {

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    axios
      .get("http://localhost:5000/ragu")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log("Error fetching data:", err);
      });

  }, []);

  const filteredValue = data.filter((item) =>
    item.orderId.toString().includes(search)
  );

  return (
    <>

      <h1 className="main-heading">
         SHOPPING
      </h1>

      <div className="search-section">

        <input
          type="text"
          placeholder="Enter Your Order ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <h3>Track Your Order</h3>

      </div>

      <div className="orders-list">

        {filteredValue.length > 0 ? (

          filteredValue.map((i) => (

            <div className="order-container" key={i.orderId}>

             

              <div className="order-details">

                <h2>Order Details</h2>

                <img
                  src={i.orderImage}
                  alt={i["order product"]}
                  className="product-image"
                />
                <p>
                  <strong>Product:</strong> {i["order product"]}
                </p>
                <p>
                  <strong>Order ID:</strong> {i.orderId}
                </p>
                <p>
                  <strong>Customer:</strong> {i.ordername}
                </p>
                <p>
                  <strong>Location:</strong> {i.orderLocation}
                </p>
                <p>
                  <strong>Price:</strong> ₹{i.orderPrice}
                </p>
                <p>
                  <strong>Payment:</strong> ₹{i.orderPayment}
                </p>
                <p>
                  <strong>Status:</strong> {i.orderStatus}
                </p>
              </div>
              <div className="tracking-details">
                <h2>Order Tracking</h2>
                <OrderTimeline order={i} />
              </div>
            </div>
          ))
        ) : (
          <h3 className="no-order">
            No Order Found
          </h3>
        )}
        
      </div>
    </>
  );
};
export default Order;