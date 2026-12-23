import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config";

const formatOrderDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
};

const formatPrice = (value) =>
  Number(value).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  });

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchOrders = async () => {
      try {
        const { data } = await axios.get(`${API_BASE_URL}/allOrders`, {
          withCredentials: true,
        });

        if (!Array.isArray(data)) {
          throw new Error("The server returned an invalid orders response.");
        }

        if (isMounted) {
          setOrders(data);
          setErrorMessage("");
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(
            error?.response?.data?.message || "Unable to load your orders."
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchOrders();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="orders-page">
      <header className="orders-heading">
        <div>
          <p className="orders-eyebrow">Activity</p>
          <h1>Orders</h1>
          <p className="orders-description">
            Review your recent buy and sell orders.
          </p>
        </div>
        {!isLoading && !errorMessage && (
          <span className="orders-count">
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </span>
        )}
      </header>

      {isLoading ? (
        <div className="orders-state" role="status">
          Loading orders…
        </div>
      ) : errorMessage ? (
        <div className="orders-state orders-state-error" role="alert">
          {errorMessage}
        </div>
      ) : orders.length === 0 ? (
        <div className="orders-state orders-empty">
          <div className="orders-empty-icon" aria-hidden="true">
            ↗
          </div>
          <h2>No orders yet</h2>
          <p>Buy or sell an instrument from your watchlist to get started.</p>
          <Link to="/" className="btn">
            Explore watchlist
          </Link>
        </div>
      ) : (
        <div className="order-table orders-table">
          <table>
            <thead>
              <tr>
                <th scope="col">Instrument</th>
                <th scope="col">Side</th>
                <th scope="col">Quantity</th>
                <th scope="col">Order price</th>
                <th scope="col">Placed</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const mode = String(order.mode || "").toUpperCase();
                return (
                  <tr key={order._id}>
                    <td className="orders-instrument">{order.name}</td>
                    <td>
                      <span
                        className={`order-side order-side-${mode.toLowerCase()}`}
                      >
                        {mode}
                      </span>
                    </td>
                    <td>{Number(order.qty).toLocaleString("en-IN")}</td>
                    <td>{formatPrice(order.price)}</td>
                    <td>{formatOrderDate(order.createdAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default Orders;
