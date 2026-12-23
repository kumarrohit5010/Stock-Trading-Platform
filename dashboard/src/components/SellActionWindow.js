import React, { useContext, useState } from "react";

import axios from "axios";
import API_BASE_URL from "../config";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const SellActionWindow = ({ uid }) => {
  const { closeSellWindow } = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSellClick = async () => {
    const quantity = Number(stockQuantity);
    const price = Number(stockPrice);

    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      setSubmitError("Enter a quantity of at least 1 and a price greater than 0.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      await axios.post(
        `${API_BASE_URL}/newOrder`,
        { name: uid, qty: quantity, price, mode: "SELL" },
        { withCredentials: true }
      );
      closeSellWindow();
    } catch (error) {
      setSubmitError(
        error?.response?.data?.message || "Unable to place sell order."
      );
      setIsSubmitting(false);
    }
  };

  const handleCancelClick = () => {
    closeSellWindow();
  };

  return (
    <div className="container order-dialog-overlay">
      <section
        className="order-dialog order-dialog-sell"
        id="sell-window"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sell-window-title"
      >
        <header className="order-dialog-header">
          <div>
            <p className="order-dialog-eyebrow">Market order</p>
            <h2 id="sell-window-title">
              Sell <span>{uid}</span>
            </h2>
            <p className="order-dialog-description">
              Review your order details before placing it.
            </p>
          </div>
          <button
            type="button"
            className="order-dialog-close"
            onClick={handleCancelClick}
            aria-label="Close sell order dialog"
            disabled={isSubmitting}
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
                disabled={isSubmitting}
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
                disabled={isSubmitting}
                step="0.05"
                onChange={(e) => setStockPrice(e.target.value)}
                value={stockPrice}
              />
            </fieldset>
          </div>
          {submitError && (
            <p className="order-submit-error" role="alert">
              {submitError}
            </p>
          )}
          <p className="order-margin">
            <span>Estimated margin</span>
            <strong>₹140.65</strong>
          </p>
        </div>

        <footer className="buttons order-dialog-actions">
          <button
            type="button"
            className="btn btn-red"
            onClick={handleSellClick}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Placing..." : "Sell"}
          </button>
          <button
            type="button"
            className="btn btn-grey"
            onClick={handleCancelClick}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        </footer>
      </section>
    </div>
  );
};

export default SellActionWindow;