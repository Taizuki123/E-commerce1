import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

const Header = ({ cartItems = [], removeFromCart = () => {}, onHomeClick = () => {} }) => {
  const navigate = useNavigate();

  const goHome = () => {
    onHomeClick();
    navigate("/");
  };

  return (
    <header className="app-header">
      <div className="header-left">
        <button className="home-btn" onClick={goHome} aria-label="Home">
          Home
        </button>
      </div>

      <div className="header-right cart-wrapper">
        <div className="cart-icon">
          <FaShoppingCart size={22} className="cart-icon-svg" />
          {cartItems.length > 0 && (
            <span className="cart-badge">{cartItems.length}</span>
          )}
        </div>

        <div className="cart-dropdown">
          {cartItems.length === 0 ? (
            <p className="empty-cart">Your cart is empty.</p>
          ) : (
            <ul className="cart-list">
              {cartItems.map((item) => (
                <li key={item.id} className="cart-list-item">
                  <span className="cart-item-title">{item.title}</span>
                  <button
                    className="cart-remove-btn"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.title}`}
                  >
                    ❌
                  </button>
                </li>
              ))}
            </ul>
          )}

          <Link to="/cart" className="go-cart-link">
            <button className="go-cart-btn">Go to Cart ({cartItems.length})</button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
