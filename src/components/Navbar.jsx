import { useState } from 'react'

// Cart item data
const cartItems = [
  { id: 1, img: '/assets/images/menu1.jpg', name: 'Saumon gravlax', price: 9 },
  { id: 2, img: '/assets/images/menu2.jpg', name: 'Chevrefried with honey', price: 14 },
  { id: 3, img: '/assets/images/menu3.jpg', name: 'Crispy fish', price: 4 },
  { id: 4, img: '/assets/images/menu4.jpg', name: 'Stracciatella', price: 11 },
  { id: 5, img: '/assets/images/menu5.jpg', name: 'Sea bream carpaccio', price: 19 },
]

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  const toggleNav = () => {
    if (cartOpen) setCartOpen(false)
    setNavOpen(prev => !prev)
  }

  const toggleCart = () => {
    if (navOpen) setNavOpen(false)
    setCartOpen(prev => !prev)
  }

  const closeNav = () => setNavOpen(false)

  return (
    <header>
      <nav className="navbar">
        <div className="navbar-wrapper">
          <a href="#">
            <img src="/assets/images/logo.svg" alt="logo" width="130" />
          </a>

          <ul className={`navbar-nav${navOpen ? ' active' : ''}`}>
            {['home', 'about', 'services', 'menu', 'testimonials'].map((section) => (
              <li key={section}>
                <a
                  href={`#${section}`}
                  className="nav-link"
                  onClick={closeNav}
                >
                  {section === 'menu' ? 'Our Menu' : section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-btn-group">
            <button className="shopping-cart-btn" onClick={toggleCart}>
              <img src="/assets/images/cart.svg" alt="shopping cart icon" width="18" />
              <span className="count">{cartItems.length}</span>
            </button>

            <button className={`menu-toggle-btn${navOpen ? ' active' : ''}`} onClick={toggleNav}>
              <span className="line one"></span>
              <span className="line two"></span>
              <span className="line three"></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Shopping Cart */}
      <div className={`cart-box${cartOpen ? ' active' : ''}`}>
        <ul className="cart-box-ul">
          <h4 className="cart-h4">Your order.</h4>
          {cartItems.map((item) => (
            <li key={item.id}>
              <a href="#" className="cart-item">
                <div className="img-box">
                  <img src={item.img} alt="product image" className="product-img" width="50" height="50" loading="lazy" />
                </div>
                <h5 className="product-name">{item.name}</h5>
                <p className="product-price">
                  <span className="small">$</span>{item.price}
                </p>
              </a>
            </li>
          ))}
        </ul>

        <div className="cart-btn-group">
          <button className="btn btn-secondary">View order</button>
          <button className="btn btn-primary">Checkout</button>
        </div>
      </div>
    </header>
  )
}
