import products from "../data/products";
function Home({ setCurrentPage, addToCart }) {
  return <>
    <section className="hero">
      <div><p className="eyebrow">WELCOME TO NOVAMART</p><h1>Find what you need.<br/>Love what you buy.</h1>
      <p>Discover everyday products at affordable prices.</p>
      <button onClick={() => setCurrentPage("products")}>Shop Now</button></div>
      <div className="hero-icon">🛍️</div>
    </section>
    <section className="section">
      <div className="section-heading"><h2>Featured products</h2><button className="light-button" onClick={() => setCurrentPage("products")}>View all</button></div>
      <div className="product-grid">{products.slice(0,3).map(product =>
        <article className="product-card" key={product.id}>
          <div className="product-image">{product.image}</div><p className="category">{product.category}</p>
          <h3>{product.name}</h3><div className="product-bottom"><strong>₦{product.price.toLocaleString()}</strong>
          <button onClick={() => addToCart(product)}>Add to cart</button></div>
        </article>)}</div>
    </section>
  </>;
}
export default Home;