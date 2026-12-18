import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Login from "./pages/Login";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [cart, setCart] = useState([]);

  function addToCart(product) { setCart([...cart, product]); }
  function removeFromCart(indexToRemove) {
    setCart(cart.filter((product, index) => index !== indexToRemove));
  }

  function showPage() {
    if (currentPage === "home") return <Home setCurrentPage={setCurrentPage} addToCart={addToCart} />;
    if (currentPage === "products") return <Products addToCart={addToCart} />;
    if (currentPage === "cart") return <Cart cart={cart} removeFromCart={removeFromCart} />;
    if (currentPage === "about") return <About />;
    if (currentPage === "login") return <Login />;
    return <Home setCurrentPage={setCurrentPage} addToCart={addToCart} />;
  }

  return <div className="app">
    <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} cartCount={cart.length} />
    <main>{showPage()}</main>
    <footer>© 2026 NovaMart. Beginner React e-commerce project.</footer>
  </div>;
}
export default App;