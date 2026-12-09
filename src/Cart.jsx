
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "./redux/cartSlice";

import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h1>My Shopping Cart 🛒</h1>
      <p className="cart-subtitle">Your selected products</p>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>🛍️</h2>
          <h2>Your cart is empty!</h2>
          <p>Add some products to start shopping.</p>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-products">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>{item.weight}</p>
                  <p className="cart-item-price">₹{item.price}</p>

                  <div className="quantity-controls">
                    <button onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }>
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <h3>₹{item.price * item.quantity}</h3>

                  <button
                    className="remove-btn"
                    onClick={() => {
  dispatch(removeFromCart(item.id));
  toast.info(`${item.name} removed from cart`);
}}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Bill Details</h2>

            <p>
              Total Items: <strong>{totalItems}</strong>
            </p>

            <p>
              Subtotal: <strong>₹{totalPrice}</strong>
            </p>

            <hr />

            <h3>
              Total Amount:
              <span>₹{totalPrice}</span>
            </h3>

            <button
              className="checkout-btn"
              onClick={() => alert("Order placed successfully!")}
            >
              Proceed to Checkout
            </button>

            <button
              className="clear-btn"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
