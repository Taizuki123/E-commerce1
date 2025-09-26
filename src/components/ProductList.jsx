import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products = [], addToCart }) => {
  return (
    <div className="product-grid">
      {products.length ? (
        products.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))
      ) : (
        <p style={{ textAlign: "center", width: "100%" }}>No products found.</p>
      )}
    </div>
  );
};

export default ProductList;
