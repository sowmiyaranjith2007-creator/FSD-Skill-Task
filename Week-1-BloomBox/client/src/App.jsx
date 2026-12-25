import { useEffect, useState } from 'react'
import './App.css'

const products = [
  {
    id: 1,
    name: 'Classic Floral Bouquet',
    price: 499,
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700&q=85'
  },
  {
    id: 2,
    name: 'Sunshine Bouquet',
    price: 399,
    image: 'https://images.unsplash.com/photo-1470509037663-253afd7f0f51?w=700&q=85'
  },
  {
    id: 3,
    name: 'Pink Floral Bouquet',
    price: 599,
    image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=700&q=85'
  },
  {
    id: 4,
    name: 'Spring Flower Bouquet',
    price: 799,
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=700&q=85'
  },
  {
    id: 5,
    name: 'Tulip Collection',
    price: 699,
    image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?w=700&q=85'
  },
  {
    id: 6,
    name: 'White Floral Bouquet',
    price: 549,
    image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=700&q=85'
  },
  {
    id: 7,
    name: 'Purple Floral Bouquet',
    price: 649,
    image: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=700&q=85'
  },
  {
    id: 8,
    name: 'Mixed Flower Bouquet',
    price: 899,
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=700&q=85'
  },
  {
    id: 9,
    name: 'Garden Flower Bunch',
    price: 449,
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700&q=85'
  },
  {
    id: 10,
    name: 'Golden Flower Bunch',
    price: 499,
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=700&q=85'
  },
  {
    id: 11,
    name: 'Celebration Flowers',
    price: 999,
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=700&q=85'
  },
  {
    id: 12,
    name: 'Premium Floral Gift',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=700&q=85'
  }
]

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...')
  const [page, setPage] = useState('Home')
  const [cart, setCart] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then(response => response.json())
      .then(data => setApiStatus(data.message))
      .catch(() => setApiStatus('API Disconnected'))
  }, [])

  function addToCart(product) {
    setCart(previous => [...previous, product])
  }

  function removeFromCart(index) {
    setCart(previous => previous.filter((_, i) => i !== index))
  }

  function navigateTo(nextPage) {
    setPage(nextPage)
    window.scrollTo(0, 0)
  }

  function renderProducts() {
    return (
      <div className="product-grid">
        {products.map(product => (
          <article className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} loading="lazy" />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p className="price">₹{product.price}</p>
              <button
                className="shop-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    )
  }

  return (
    <div className="app">
      <nav>
        <h2>🌸 BloomBox</h2>

        <div className="links">
          {['Home', 'Products', 'Cart'].map(item => (
            <button
              key={item}
              className={page === item ? 'active' : ''}
              onClick={() => navigateTo(item)}
            >
              {item === 'Cart' ? `Cart (${cart.length})` : item}
            </button>
          ))}
        </div>

        <span className="api-status">{apiStatus}</span>
      </nav>

      <main>
        {page === 'Home' && (
          <>
            <section className="hero-banner">
              <div className="hero-content">
                <p className="eyebrow">BLOOMBOX FLOWER STUDIO</p>
                <h1>Fresh Flowers, Beautiful Moments</h1>
                <p>Find the perfect bouquet for every special occasion.</p>
                <button
                  className="shop-btn"
                  onClick={() => {
                    document.getElementById('collection')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Shop Flowers
                </button>
              </div>
            </section>

            <section id="collection">
              <h2 className="collection-title">Shop Our Flowers</h2>
              {renderProducts()}
            </section>
          </>
        )}

        {page === 'Products' && (
          <>
            <h1>Our Flower Collection</h1>
            <p>Explore our flowers for every occasion.</p>
            {renderProducts()}
          </>
        )}

        {page === 'Cart' && (
          <>
            <h1>Shopping Cart</h1>
            {cart.length === 0 ? (
              <>
                <p>Your cart is currently empty.</p>
                <button
                  className="shop-btn"
                  onClick={() => navigateTo('Products')}
                >
                  Browse Flowers
                </button>
              </>
            ) : (
              <>
                <div className="product-grid">
                  {cart.map((product, index) => (
                    <article className="product-card" key={index}>
                      <img src={product.image} alt={product.name} />
                      <div className="product-info">
                        <h3>{product.name}</h3>
                        <p className="price">₹{product.price}</p>
                        <button
                          className="shop-btn"
                          onClick={() => removeFromCart(index)}
                        >
                          Remove
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
                <h2>
                  Total: ₹{cart.reduce((sum, item) => sum + item.price, 0)}
                </h2>
              </>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default App