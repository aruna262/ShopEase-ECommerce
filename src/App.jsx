
import { useState } from 'react';
import './App.css'

const defaultProducts = [
  {
    id: 1,
    productName: 'Smart Watch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
    price: 1999,
    description: 'Stylish smartwatch with modern features.',
    category: 'Electronics'
  },
  {
    id: 2,
    productName: 'Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    price: 1499,
    description: 'Wireless headphones with clear sound.',
    category: 'Electronics'
  },
  {
    id: 3,
    productName: 'Backpack',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
    price: 999,
    description: 'Spacious backpack for everyday use.',
    category: 'Fashion'
  },
  {
    id: 4,
    productName: 'Sunglasses',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600',
    price: 799,
    description: 'Trendy sunglasses for everyday wear.',
    category: 'Fashion'
  }
]

function App() {

  // LOAD PRODUCTS
  const [products] = useState(() => {
    try {
      const saved = localStorage.getItem('shopease_products')
      return saved ? JSON.parse(saved) : defaultProducts
    } catch {
      return defaultProducts
    }
  })

  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState('shop')

  const [loggedInName, setLoggedInName] = useState(
    () => localStorage.getItem('shopease_user') || ''
  )

  const [showLogin, setShowLogin] = useState(false)
  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // NAVIGATION
  const navigateTo = (destination, sectionId = null) => {
    setPage(destination)

    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }, 150)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // ADD TO CART
  const addToCart = (product) => {
    setCart(previous => {
      const existing = previous.find(
        item => item.id === product.id
      )

      if (existing) {
        return previous.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previous, { ...product, quantity: 1 }]
    })

    alert('Product added to cart!')
  }

  // UPDATE QUANTITY
  const updateQuantity = (id, amount) => {
    setCart(previous =>
      previous.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + amount }
          : item
      ).filter(item => item.quantity > 0)
    )
  }

  // REMOVE FROM CART
  const removeFromCart = (id) => {
    setCart(previous =>
      previous.filter(item => item.id !== id)
    )
  }

  // CART TOTAL
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  // SEARCH AND FILTER
  const filteredProducts = products.filter(product =>
    product.productName.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || product.category === category)
  )

  // LOGIN
  const handleLogin = (e) => {
    e.preventDefault()

    if (!userName.trim() || !email.trim() || !password.trim()) {
      alert('Please fill all details')
      return
    }

    setLoggedInName(userName.trim())

    localStorage.setItem(
      'shopease_user',
      userName.trim()
    )

    setShowLogin(false)
    setUserName('')
    setEmail('')
    setPassword('')

    alert('Welcome to ShopEase!')
  }

  // LOGOUT
  const handleLogout = () => {
    setLoggedInName('')
    localStorage.removeItem('shopease_user')
  }

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">

        <h2>ShopEase</h2>

        <div className="nav-links">

          <button onClick={() => navigateTo('shop', 'home')}>
            Home
          </button>

          <button onClick={() => navigateTo('shop', 'products')}>
            Products
          </button>

          <button onClick={() => navigateTo('cart')}>
            Cart ({cartCount})
          </button>

        </div>

        <div className="nav-actions">

          {loggedInName ? (
            <>
              <span>Hi, {loggedInName} 👋</span>

              <button className="login-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button
              className="login-btn"
              onClick={() => setShowLogin(true)}
            >
              Login
            </button>
          )}

        </div>

      </nav>

      {/* SHOP PAGE */}
      {page === 'shop' && (
        <>

          {/* HERO SECTION */}
          <section className="hero" id="home">

            <div className="hero-content">

              <span className="hero-tag">
                ✨ YOUR ONE-STOP SHOPPING DESTINATION
              </span>

              <h1>
                Discover Your
                <span> Perfect Style.</span>
              </h1>

              <p>
                Explore amazing products and enjoy shopping
                at unbeatable prices.
              </p>

              <button
                className="hero-shop-btn"
                onClick={() => navigateTo('shop', 'products')}
              >
                Shop Now →
              </button>

              <div className="hero-features">
                <span>✓ Quality Products</span>
                <span>✓ Great Prices</span>
                <span>✓ Easy Shopping</span>
              </div>

            </div>

            <div className="hero-visual">

              <img
                className="hero-main-image"
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
                alt="Shopping collection"
              />

              <div className="hero-offer">
                <span>Special Collection</span>
                <h3>Shop Your Favourite!</h3>
                <p>Find something you love.</p>
              </div>

            </div>

          </section>

          {/* PRODUCTS */}
          <section className="products" id="products">

            <h2>Our Products</h2>

            <p className="section-description">
              Explore our latest products and find your favourites.
            </p>

            <input
              className="search-box"
              placeholder="🔍 Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            {/* CATEGORY FILTER */}
            <div className="categories">

              {[
                'All',
                'Electronics',
                'Fashion',
                'Home',
                'Beauty',
                'Sports'
              ].map(item => (
                <button
                  key={item}
                  className={category === item ? 'active' : ''}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}

            </div>

            {/* PRODUCT CARDS */}
            <div className="product-grid">

              {filteredProducts.map(product => (
                <div className="product-card" key={product.id}>

                  <div className="product-image">
                    <img
                      src={product.image}
                      alt={product.productName}
                    />
                  </div>

                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>{product.productName}</h3>

                  <p>{product.description}</p>

                  <h4>
                    ₹{Number(product.price).toLocaleString('en-IN')}
                  </h4>

                  <button onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>

                </div>
              ))}

            </div>

            {filteredProducts.length === 0 && (
              <p className="no-products">
                No products found.
              </p>
            )}

          </section>

        </>
      )}

      {/* CART PAGE */}
      {page === 'cart' && (
        <section className="cart-section">

          <h2>Shopping Cart 🛒</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>

              {cart.map(item => (
                <div className="cart-item" key={item.id}>

                  <div className="cart-product">
                    <img src={item.image} alt={item.productName} />
                    <span>{item.productName}</span>
                  </div>

                  <div className="quantity-controls">

                    <button onClick={() => updateQuantity(item.id, -1)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => updateQuantity(item.id, 1)}>
                      +
                    </button>

                  </div>

                  <strong>
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </strong>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                </div>
              ))}

              <h3>Total: ₹{total.toLocaleString('en-IN')}</h3>

              <button
                className="checkout-btn"
                onClick={() => alert('Checkout feature will be added soon!')}
              >
                Proceed to Checkout
              </button>

            </>
          )}

        </section>
      )}

      {/* LOGIN MODAL */}
      {showLogin && (

        <div
          className="auth-overlay"
          onClick={() => setShowLogin(false)}
        >

          <div
            className="auth-box"
            onClick={e => e.stopPropagation()}
          >

            <button
              className="close-btn"
              onClick={() => setShowLogin(false)}
            >
              ✕
            </button>

            <h2>Welcome to ShopEase!</h2>

            <form onSubmit={handleLogin}>

              <input
                placeholder="Enter your name"
                value={userName}
                onChange={e => setUserName(e.target.value)}
                required
              />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />

              <button type="submit" className="auth-submit">
                Login
              </button>

            </form>

          </div>

        </div>

      )}

      {/* FOOTER */}
      <footer>

        <h2>ShopEase</h2>

        <p>Your favourite shopping destination.</p>

        <p>© 2026 ShopEase. All Rights Reserved.</p>

      </footer>

    </div>
  )
}

export default App
