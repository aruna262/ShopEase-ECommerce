
import { useEffect, useState } from 'react'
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

  // LOAD PRODUCTS AND MAKE IDS SEQUENTIAL
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('shopease_products')

      const loadedProducts = saved
        ? JSON.parse(saved)
        : defaultProducts

      return loadedProducts.map((product, index) => ({
        ...product,
        id: index + 1
      }))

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

  const [editingId, setEditingId] = useState(null)

  const emptyForm = {
    productName: '',
    image: '',
    price: '',
    description: '',
    category: 'Electronics'
  }

  const [form, setForm] = useState(emptyForm)

  // SAVE PRODUCTS
  useEffect(() => {
    localStorage.setItem(
      'shopease_products',
      JSON.stringify(products)
    )
  }, [products])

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

  // FORM INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  // ADD OR UPDATE PRODUCT
  const handleSubmit = (e) => {
    e.preventDefault()

    const nextId = products.length > 0
      ? Math.max(...products.map(product => Number(product.id))) + 1
      : 1

    const productData = {
      ...form,
      price: Number(form.price),
      id: editingId || nextId
    }

    if (editingId) {
      setProducts(previous =>
        previous.map(product =>
          product.id === editingId ? productData : product
        )
      )

      alert('Product updated successfully!')

    } else {
      setProducts(previous => [...previous, productData])

      alert(`Product added successfully! Product ID: ${nextId}`)
    }

    setForm(emptyForm)
    setEditingId(null)
  }

  // EDIT PRODUCT
  const editProduct = (product) => {
    setForm({
      productName: product.productName,
      image: product.image,
      price: String(product.price),
      description: product.description,
      category: product.category
    })

    setEditingId(product.id)
    navigateTo('admin')
  }

  // DELETE PRODUCT
  const deleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {

      setProducts(previous =>
        previous
          .filter(product => product.id !== id)
          .map((product, index) => ({
            ...product,
            id: index + 1
          }))
      )

      setCart(previous =>
        previous.filter(item => item.id !== id)
      )

      setEditingId(null)
      setForm(emptyForm)

      alert('Product deleted successfully!')
    }
  }

  // CANCEL EDIT
  const cancelEdit = () => {
    setForm(emptyForm)
    setEditingId(null)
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

          <button onClick={() => navigateTo('admin')}>
            Admin Panel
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
                    ₹{product.price.toLocaleString('en-IN')}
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

      {/* ADMIN PAGE */}
      {page === 'admin' && (
        <section className="admin-section">

          <h1>Admin Dashboard</h1>
          <p>Manage your ShopEase products here.</p>

          {/* PRODUCT FORM */}
          <div className="admin-form-box">

            <h2>
              {editingId ? 'Edit Product' : 'Add New Product'}
            </h2>

            <form onSubmit={handleSubmit} className="admin-form">

              <label>Product Name</label>

              <input
                name="productName"
                placeholder="Enter product name"
                value={form.productName}
                onChange={handleChange}
                required
              />

              <label>Product Image URL</label>

              <input
                name="image"
                type="url"
                placeholder="Paste image URL"
                value={form.image}
                onChange={handleChange}
                required
              />

              <label>Price (₹)</label>

              <input
                name="price"
                type="number"
                min="1"
                placeholder="Enter price"
                value={form.price}
                onChange={handleChange}
                required
              />

              <label>Description</label>

              <textarea
                name="description"
                placeholder="Enter product description"
                value={form.description}
                onChange={handleChange}
                required
              />

              <label>Category</label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Home">Home</option>
                <option value="Beauty">Beauty</option>
                <option value="Sports">Sports</option>
              </select>

              <button type="submit" className="admin-submit">
                {editingId ? 'Update Product' : 'Submit Product'}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}

            </form>

          </div>

          {/* PRODUCT TABLE */}
          <div className="admin-table-box">

            <h2>Product Management Table</h2>

            <div className="table-wrapper">

              <table>

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Image</th>
                    <th>Product Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {products.map(product => (
                    <tr key={product.id}>

                      <td>{product.id}</td>

                      <td>
                        <img
                          className="table-image"
                          src={product.image}
                          alt={product.productName}
                        />
                      </td>

                      <td>{product.productName}</td>

                      <td>
                        ₹{product.price.toLocaleString('en-IN')}
                      </td>

                      <td>{product.category}</td>

                      <td>{product.description}</td>

                      <td>
                        <div className="table-actions">

                          <button
                            className="edit-btn"
                            onClick={() => editProduct(product)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => deleteProduct(product.id)}
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

            {products.length === 0 && (
              <p>No products available. Add a product above.</p>
            )}

          </div>

        </section>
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
