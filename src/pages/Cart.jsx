function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, product) => sum + product.price, 0);
  return <section className="section page-section"><h1>Shopping cart</h1>
    {cart.length === 0 ? <div className="empty-cart"><div>🛒</div><h2>Your cart is empty</h2><p>Add products to see them here.</p></div> :
      <><div className="cart-list">{cart.map((product,index) => <div className="cart-item" key={`${product.id}-${index}`}>
        <span>{product.image} {product.name}</span><strong>₦{product.price.toLocaleString()}</strong>
        <button className="remove-button" onClick={() => removeFromCart(index)}>Remove</button>
      </div>)}</div><div className="cart-total"><h2>Total</h2><strong>₦{total.toLocaleString()}</strong></div>
      <p className="demo-note">Demo only: online payment is not connected.</p></>}
  </section>;
}
export default Cart;