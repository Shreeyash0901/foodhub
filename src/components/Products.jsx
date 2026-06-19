import { Link } from "react-router-dom";
import React from "react";



const products = [
  { id: 1, img: '/assets/images/menu1.jpg', name: 'Stracciatella', price: 11, text: 'tomatoes, nori, feta cheese, mushrooms, rice noodles, corn, shrimp.', badge: null },
  { id: 2, img: '/assets/images/menu2.jpg', name: 'Chevrefrit au miel', price: 14, text: 'tomatoes, nori, feta cheese, mushrooms, rice noodles, corn, shrimp.', badge: null },
  { id: 3, img: '/assets/images/menu3.jpg', name: 'Saumon Gravlax', price: 9, text: 'tomatoes, nori, feta cheese, mushrooms, rice noodles, corn, shrimp.', badge: { type: 'green', icon: 'leaf', label: 'Vegan' } },
  { id: 4, img: '/assets/images/menu4.jpg', name: 'Croustillant de poisson', price: 4, text: 'tomatoes, nori, feta cheese, mushrooms, rice noodles, corn, shrimp.', badge: { type: 'red', icon: 'flame', label: 'Hot' } },
  { id: 5, img: '/assets/images/menu5.jpg', name: 'Carpaccio de daurade', price: 6, text: 'tomatoes, nori, feta cheese, mushrooms, rice noodles, corn, shrimp.', badge: { type: 'green', icon: 'leaf', label: 'Vegan' } },
  { id: 6, img: '/assets/images/menu2.jpg', name: 'Chevrefrit au miel', price: 14, text: 'tomatoes, nori, feta cheese, mushrooms, rice noodles, corn, shrimp.', badge: null },
]

function StarRating() {
  return (
    <div className="product-rating">
      {[...Array(5)].map((_, i) => (
        <ion-icon key={i} name="star"></ion-icon>
      ))}
    </div>
  )
}

export default function Products() {
  return (
    <section className="product" id="menu">
      <h2 className="section-title">Most popular dishes</h2>
      <p className="section-text">
        Consectetur numquam poro nemo veniam eligendi rem adipisci quo modi.
      </p>

      <div className="products-grid">
        {products.map((product) => (
          <a href="#" key={product.id}>
            <div className="product-card">
              <div className="img-box">
                <img src={product.img} alt="product image" className="product-img" width="200" loading="lazy" />
                {product.badge && (
                  <div className={`card-badge ${product.badge.type}`}>
                    <ion-icon name={product.badge.icon}></ion-icon>
                    <p>{product.badge.label}</p>
                  </div>
                )}
              </div>

              <div className="product-content">
                <div className="wrapper">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">
                    <span className="small">$</span>{product.price}
                  </p>
                </div>
                <p className="product-text">{product.text}</p>
                <StarRating />
              </div>
            </div>
          </a>
        ))}
     </div>

      <Link to="/menu" className="btn btn-primary btn-icon">
        <img src="/assets/images/menu.svg" alt="menu icon" />
        Full Menu
      </Link>

    </section>
    
  )
}
