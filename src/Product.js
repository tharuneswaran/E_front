
import React from 'react';
import adidasShoe from './Asset/adidas.jpeg';
import pumaShoe from './Asset/puma.jpeg';
import nikeShoe from './Asset/nike.jpeg';
import './Product.css';

const Product = ({ productObj }) => {
  const shoeImages = {
    Adidas: adidasShoe,
    Puma: pumaShoe,
    Nike: nikeShoe
  };

  return (
    <div className="productList">
      {productObj.map((item, index) => (
        <div className="containerCard" key={index}>
          <img
            src={shoeImages[item.name] || nikeShoe}
            className="imageShoe"
            alt={item.name}
          />

          <h3 className="headingShoe">{item.name}</h3>

          <div className="priceContainer">
            <h4 className="priceShoe">₹{item.price}</h4>
            &nbsp;
            <strike className="strikeShoe">
              ₹{item.strikePrice}
            </strike>
          </div>

          <button className="buttonShoe">
            BUY NOW
          </button>
        </div>
      ))}
    </div>
  );
};

export default Product;
