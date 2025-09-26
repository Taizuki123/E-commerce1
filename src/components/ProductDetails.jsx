import React from "react";
import { useParams } from "react-router-dom";

const ProductDetail = ({ products, addToCart }) => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="product-detail">
      <img src={product.thumbnail} alt={product.title} className="detail-img" />
      <div className="detail-info">
        <h2>{product.title}</h2>
        <p className="detail-desc">{product.description}</p>
        <p className="detail-price">${product.price}</p>
        <p className="detail-rating">⭐ {product.rating} / 5</p>
        <button onClick={() => addToCart(product)} className="detail-btn">
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
