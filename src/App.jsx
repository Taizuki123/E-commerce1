import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { fetchProducts } from "./api";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import Cart from "./components/Cart";
import ProductDetail from "./components/ProductDetails";
import BottomNav from "./components/BottomNav";
import FloatingCart from "./components/FloatingCart";
import "./style.css";

function App() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [categories, setCategories] = useState([]);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  useEffect(() => {
    const getProducts = async () => {
      const data = await fetchProducts();
      setProducts(data || []);
      const uniqueCategories = [...new Set((data || []).map((p) => p.category))];
      setCategories(uniqueCategories);
    };
    getProducts();
  }, []);

  // Reset Home: clear search, filters, sort and pagination
  const resetHome = () => {
    setSearchTerm("");
    setCategory("");
    setSort("");
    setCurrentPage(1);
  };

  // Add to cart - ensure unique by id
  const addToCart = (product) => {
    if (!product) return;
    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev; // keep unique
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  // Filter & search (searchTerm applied only when non-empty)
  const filteredProducts = products
    .filter((p) =>
      searchTerm ? p.title.toLowerCase().includes(searchTerm.toLowerCase()) : true
    )
    .filter((p) => (category ? p.category === category : true))
    .sort((a, b) => {
      if (sort === "asc") return a.price - b.price;
      if (sort === "desc") return b.price - a.price;
      return 0;
    });

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / productsPerPage));

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage((p) => p + 1);
  };
  const prevPage = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };

  return (
    <Router>
      {/* pass resetHome to Header so Home clears filters/search */}
      <Header
        cartItems={cartItems}
        removeFromCart={removeFromCart}
        onHomeClick={resetHome}
      />

      {/* FloatingCart (badge / panel) */}
      <FloatingCart cartItems={cartItems} removeFromCart={removeFromCart} />

      <Routes>
        <Route
          path="/"
          element={
            <div className="container">
              <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
              <Filters
                categories={categories}
                category={category}
                setCategory={setCategory}
                sort={sort}
                setSort={setSort}
              />
              <ProductList products={currentProducts} addToCart={addToCart} />
            </div>
          }
        />

        <Route
          path="/product/:id"
          element={<ProductDetail products={products} addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={<Cart cartItems={cartItems} removeFromCart={removeFromCart} />}
        />
      </Routes>

      {/* Bottom pagination nav */}
      <BottomNav
        currentPage={currentPage}
        totalPages={totalPages}
        nextPage={nextPage}
        prevPage={prevPage}
      />
    </Router>
  );
}

export default App;
