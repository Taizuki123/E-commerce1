import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

const FloatingCart = ({ cartItems }) => {
  return (
    <div className="fixed bottom-20 right-5 z-50">
      <Link to="/cart" className="relative">
        <FaShoppingCart size={36} color="#6a11cb" />
        {cartItems.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
            {cartItems.length}
          </span>
        )}
      </Link>
    </div>
  );
};

export default FloatingCart;
