import React from "react";

const Cart = ({ cartItems, removeFromCart }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert(`✅ Checkout successful! You bought ${cartItems.length} items for $${total.toFixed(2)}.`);
    window.location.reload();
  };

  return (
    <div className="cart-page">
      <h2 className="cart-title">🛒 Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty. Start shopping!</p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item, index) => (
            <div key={index} className="cart-item">
              <img src={item.thumbnail} alt={item.title} />
              <div className="cart-info">
                <h4>{item.title}</h4>
                <p className="cart-price">${item.price}</p>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {cartItems.length > 0 && (
        <div className="cart-summary">
          <h3>Total: <span>${total.toFixed(2)}</span></h3>
          <button className="checkout-btn" onClick={handleCheckout}>
            ✅ Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
