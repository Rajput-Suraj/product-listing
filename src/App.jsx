import { useEffect, useState } from 'react'
import './App.css'

const API_ENDPOINT = 'https://api.freeapi.app/api/v1/public/randomproducts'

function formatCurrency(price) {
  const numericPrice = Number(price)
  if (Number.isNaN(numericPrice)) return '$0'
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
    numericPrice,
  )
}

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true)
        setError('')
        const response = await fetch(API_ENDPOINT)
        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }
        const result = await response.json()
        setProducts(result?.data?.data ?? [])
      } catch (fetchError) {
        setError(fetchError.message || 'Unable to load products')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  return (
    <main className="app-shell">
      <header className="top-bar">
        <h1>Product Listing</h1>
        <p>Browse the latest product cards with pricing, ratings, stock, and category details.</p>
      </header>

      {loading && <p className="state-message">Loading products...</p>}
      {error && <p className="state-message error">{error}</p>}

      {!loading && !error && (
        <section className="product-grid" aria-label="Product list">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="thumbnail-wrap">
                <img
                  src={product.thumbnail || product.images?.[0]}
                  alt={product.title}
                  className="thumbnail"
                />
                <span className="discount-badge">
                  -{Number(product.discountPercentage || 0).toFixed(0)}%
                </span>
              </div>
              <div className="card-body">
                <h2>{product.title}</h2>
                <p className="meta description">{product.description}</p>
                <p className="meta">
                  {product.brand} • {product.category}
                </p>
                <div className="card-footer">
                  <p className="price">{formatCurrency(product.price)}</p>
                  <p className="meta">Rating: {product.rating}/5</p>
                </div>
                <p className={`stock ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
                  {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </p>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export default App
