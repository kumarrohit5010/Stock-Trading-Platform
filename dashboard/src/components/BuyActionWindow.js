import React, { useContext, useState } from "react";

import axios from "axios";
import API_BASE_URL from "../config";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {
  const { closeBuyWindow } = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);

  const handleBuyClick = () => {
    axios.post(`${API_BASE_URL}/newOrder`, {
      name: uid,
      qty: Number(stockQuantity),
      price: Number(stockPrice),
      mode: "BUY",
    });

    closeBuyWindow();
  };

  const handleCancelClick = () => {
    closeBuyWindow();
  };

  return (
    <div className="container order-dialog-overlay">
      <section
        className="order-dialog order-dialog-buy"
        id="buy-window"
        role="dialog"
        aria-modal="true"
        aria-labelledby="buy-window-title"
      >
        <header className="order-dialog-header">
          <div>
            <p className="order-dialog-eyebrow">Market order</p>
            <h2 id="buy-window-title">
              Buy <span>{uid}</span>
            </h2>
            <p className="order-dialog-description">
              Review your order details before placing it.
            </p>
          </div>
          <button
            type="button"
            className="order-dialog-close"
            onClick={handleCancelClick}
            aria-label="Close buy order dialog"
          >
            &times;
          </button>
        </header>

        <div className="regular-order">
          <div className="inputs">
            <fieldset>
              <legend>Quantity</legend>
              <input
                type="number"
                name="qty"
                id="qty"
                min="1"
                onChange={(e) => setStockQuantity(e.target.value)}
                value={stockQuantity}
              />
            </fieldset>
            <fieldset>
              <legend>Price per share</legend>
              <input
                type="number"
                name="price"
                id="price"
                min="0"
                step="0.05"
                onChange={(e) => setStockPrice(e.target.value)}
                value={stockPrice}
              />
            </fieldset>
          </div>
          <p className="order-margin">
            <span>Estimated margin</span>
            <strong>₹140.65</strong>
          </p>
        </div>

        <footer className="buttons order-dialog-actions">
          <button
            type="button"
            className="btn btn-blue"
            onClick={handleBuyClick}
          >
            Buy
          </button>
          <button
            type="button"
            className="btn btn-grey"
            onClick={handleCancelClick}
          >
            Cancel
          </button>
        </footer>
      </section>
    </div>
  );
};

export default BuyActionWindow;
