import { useState, useContext } from "react";
import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";
import ProductDetails from "../components/ProductDetails";
import CartSidebar from "../components/CartSidebar";
import { CartContext } from "../context/CartContext";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const { addToCart } = useContext(CartContext);

  return (
    <div>
      <Navbar onCartClick={() => setCartOpen(true)} />
      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <ProductDetails
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p) => { addToCart(p); setSelectedProduct(null); }}
      />
      <div className="p-6">
        <ProductList onProductClick={setSelectedProduct} />
      </div>
    </div>
  );
}
