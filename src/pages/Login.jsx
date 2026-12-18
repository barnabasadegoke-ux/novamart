function Login() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("This is a demo login form. Real account login needs a backend.");
  }
  return <section className="login-container">
    <p className="eyebrow">WELCOME BACK</p><h1>Login to NovaMart</h1>
    <p className="login-description">Enter your details to continue shopping.</p>
    <form onSubmit={handleSubmit}>
      <label htmlFor="email">Email address</label>
      <input id="email" type="email" placeholder="Enter your email" required />
      <label htmlFor="password">Password</label>
      <input id="password" type="password" placeholder="Enter your password" required />
      <button type="submit">Login</button>
    </form>
  </section>;
}
export default Login;