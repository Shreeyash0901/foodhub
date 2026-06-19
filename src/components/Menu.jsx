import React from "react";

const menuItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    price: "$12",
    image: "/assets/images/menu1.jpg",
    category: "Pizza",
  },
  {
    id: 2,
    name: "Veg Burger",
    price: "$8",
    image: "/assets/images/menu2.jpg",
    category: "Burger",
  },
  {
    id: 3,
    name: "Pasta Alfredo",
    price: "$10",
    image: "/assets/images/menu3.jpg",
    category: "Pasta",
  },
  {
    id: 4,
    name: "French Fries",
    price: "$5",
    image: "/assets/images/menu4.jpg",
    category: "Snacks",
  },
  {
    id: 5,
    name: "Paneer Tikka",
    price: "$9",
    image: "/assets/images/menu5.jpg",
    category: "Starter",
  },
  {
    id: 6,
    name: "Cold Coffee",
    price: "$4",
    image: "/assets/images/menu2.jpg",
    category: "Beverage",
  },
];

export default function Menu() {
  return (
    <section className="menu-page">
      <div className="menu-header">
        <h1 className="menu-title">Our Full Menu</h1>
        <p className="menu-subtitle">
          Freshly prepared dishes made with premium ingredients.
        </p>
      </div>

      <div className="menu-grid">
        {menuItems.map((item) => (
          <div className="menu-card" key={item.id}>
            <img
              src={item.image}
              alt={item.name}
              className="menu-card-img"
            />

            <div className="menu-card-content">
              <span className="menu-category">
                {item.category}
              </span>

              <h3>{item.name}</h3>

              <div className="menu-price">
                {item.price}
              </div>

              <button className="btn btn-primary">
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}