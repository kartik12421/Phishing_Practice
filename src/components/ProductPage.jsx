import { useEffect, useRef, useState } from 'react'
import GhostLogo from './GhostLogo.jsx'
import frockImg from '../../frock.jpg'
import stockingsImg from '../../stockings.jpg'

const products = [
  {
    id: 'frock',
    tag: 'Dresses',
    name: 'Blossom Frock',
    price: '₹1,299',
    desc: 'A flared summer frock with a soft breathable fabric, fitted bodice and flowy hem — perfect for casual outings.',
    img: frockImg,
  },
  {
    id: 'stockings',
    tag: 'Accessories',
    name: 'Sheer Stockings',
    price: '₹399',
    desc: 'Ultra-sheer stockings with a comfortable lace top band. Smooth, durable and designed for all-day comfort.',
    img: stockingsImg,
  },
]

export default function ProductPage({ username, isLoggedIn, onLogout }) {
  const [cart, setCart] = useState(0)
  const [toast, setToast] = useState(null)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const addToCart = (product) => {
    setCart((c) => c + 1)
    setToast(`${product.name} added to cart ✓`)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setToast(null), 2200)
  }

  return (
    <div className="shop-page">
      <header className="shop-header">
        <div className="shop-brand">
          <GhostLogo size={26} />
          Snap Shop
        </div>
        <nav className="shop-nav">
          <a href="#frock">Frock</a>
          <a href="#stockings">Stockings</a>
        </nav>
        <div className="shop-actions">
          <span className="cart-pill">Cart · {cart}</span>
          {isLoggedIn && (
            <button type="button" className="logout-btn" onClick={onLogout}>
              Log out
            </button>
          )}
        </div>
      </header>

      <main className="shop-main">
        <section className="shop-hero">
          <h1>Frock &amp; Stockings</h1>
          <p>
            {username ? `Welcome, ${username}! ` : ''}
            A product page — pick your favourite below.
          </p>
        </section>

        <section className="product-grid">
          {products.map(({ id, tag, name, price, desc, img }) => (
            <article key={id} className="product-card" id={id}>
              <div className="product-art">
                <img src={img} alt={name} className="product-img" />
              </div>
              <div className="product-info">
                <span className="product-tag">{tag}</span>
                <h2 className="product-name">{name}</h2>
                <p className="product-desc">{desc}</p>
                <div className="product-row">
                  <span className="product-price">{price}</span>
                  <button type="button" className="add-btn" onClick={() => addToCart({ name })}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="shop-footer">
        product page · snapchat shop
      </footer>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
