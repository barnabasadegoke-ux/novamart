import products from "../data/products";
function Products({ addToCart }) {
  return <section className="section page-section"><p className="eyebrow">OUR COLLECTION</p><h1>All products</h1>
    <div className="product-grid">{products.map(product =>
      <article className="product-card" key={product.id}><div className="product-image">{product.image}</div>
        <p className="category">{product.category}</p><h3>{product.name}</h3>
        <div className="product-bottom"><strong>₦{product.price.toLocaleString()}</strong>
        <button onClick={() => addToCart(product)}>Add to cart</button></div>
      </article>)}</div>
  </section>;
}
export default Products;