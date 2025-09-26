import React from "react";
import { Link } from "react-router-dom";
import { FaCartPlus } from "react-icons/fa";

const ProductCard = ({ product, addToCart }) => {
  // use product.rating if available, otherwise fallback to rounded value
  const ratingValue = product.rating ? Math.round(product.rating) : Math.floor(Math.random() * 5) + 1;

  return (
    <div className="product-card" role="group">
      {/* link only wraps the image and title - NOT the whole card so the button is clickable */}
      <Link to={`/product/${product.id}`} className="product-link">
        <img src={product.thumbnail} alt={product.title} />
        <h3>{product.title}</h3>
      </Link>

      <div>
        <p className="price">${Number(product.price).toFixed(2)}</p>

        <div className="product-rating" aria-hidden>
          {[...Array(5)].map((_, i) => (
            <span key={i} className="star">
              {i < ratingValue ? "★" : "☆"}
            </span>
          ))}
        </div>
      </div>

      {}
      <button
        type="button"
        className="add-cart-btn"
        onClick={(e) => {
          e.preventDefault(); 
          if (typeof addToCart === "function") addToCart(product);
        }}
      >
        <FaCartPlus /> <span>Add to Cart</span>
      </button>
    </div>
  );
};

export default ProductCard;
