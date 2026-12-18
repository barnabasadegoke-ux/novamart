function Navbar({ currentPage, setCurrentPage, cartCount }) {
  return (
    <nav className="navbar">
      <h2 className="logo" onClick={() => setCurrentPage("home")}>NovaMart</h2>
      <div className="nav-links">
        <button onClick={() => setCurrentPage("home")}>Home</button>
        <button onClick={() => setCurrentPage("products")}>Products</button>
        <button onClick={() => setCurrentPage("about")}>About</button>
        <button onClick={() => setCurrentPage("cart")}>Cart ({cartCount})</button>
        <button className="login-nav-button" onClick={() => setCurrentPage("login")}>Login</button>
      </div>
    </nav>
  );
}
export default Navbar;