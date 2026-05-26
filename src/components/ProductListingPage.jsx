import { useState, useEffect, useContext } from 'react'
import { ProductCard } from './ProductCard'
import { Cart } from './Cart'
import { CartContext } from '../context/CartContext'
import { CartItem } from './CartItem'
import '../styles/ProductListingPage.css'

const API_URL = 'https://equalexperts.github.io/frontend-take-home-test-data/products.json'

const CATEGORY_GROUPS = [
  { key: 'men', label: 'Men', categories: ["men's clothing"] },
  { key: 'women', label: 'Women', categories: ["women's clothing"] },
  { key: 'accessories', label: 'Accessories', categories: ['jewelery', 'electronics'] },
]

export function ProductListingPage() {
  const { cartItems, getTotalPrice, getTotalItems, clearCart } = useContext(CartContext)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showCart, setShowCart] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch(API_URL)
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
        const data = await response.json()
        setProducts(data.products || data)
        setError(null)
      } catch (err) {
        console.error('Error fetching products:', err)
        setError(err.message || 'Failed to load products')
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const filteredProducts = (groupCategories) => {
    const query = searchQuery.toLowerCase().trim()
    return products.filter((p) => {
      const inCategory = groupCategories.includes(p.category)
      const matchesSearch = query
        ? p.title.toLowerCase().includes(query) || p.description?.toLowerCase().includes(query)
        : true
      return inCategory && matchesSearch
    })
  }

  const totalResults = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
          p.description?.toLowerCase().includes(searchQuery.toLowerCase().trim()),
      ).length
    : null

  if (loading) return <div className="loading">Loading products...</div>
  if (error) return <div className="error">Error: {error}</div>

  return (
    <div className="plp-container">
      <header className="plp-header">
        <h1>Product Listing</h1>
        <button
          className="cart-icon-btn"
          onClick={() => setShowCart(!showCart)}
          aria-label={showCart ? 'Hide cart' : 'Show cart'}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          &nbsp;&nbsp;<span className="count-badge">{cartItems.length}</span>
        </button>
      </header>

      <div className="search-bar-wrapper">
        <div className="search-bar">
          <svg
            className="search-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            className="search-input"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search products"
          />
          {searchQuery && (
            <button
              className="search-clear-btn"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>
        {searchQuery.trim() && (
          <p className="search-results-count">
            {totalResults === 0
              ? 'No results found'
              : `${totalResults} result${totalResults !== 1 ? 's' : ''} for "${searchQuery.trim()}"`}
          </p>
        )}
      </div>

      <div className="plp-content">
        {showCart && (
          <aside className="cart-sidebar">
            <Cart />
          </aside>
        )}

        <main className="products-section">
          {CATEGORY_GROUPS.map((group) => {
            const groupProducts = filteredProducts(group.categories)
            if (groupProducts.length === 0) return null

            return (
              <section key={group.key} className="category-section">
                <h2 className="category-heading">
                  {group.label}
                  <span className="category-count">{groupProducts.length}</span>
                </h2>
                <div className="products-grid">
                  {groupProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            )
          })}

          {searchQuery.trim() && totalResults === 0 && (
            <div className="search-empty-state">
              <p>
                No products match <strong>"{searchQuery.trim()}"</strong>
              </p>
              <button className="search-clear-link" onClick={() => setSearchQuery('')}>
                Clear search
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
