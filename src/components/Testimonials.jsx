const testimonials = [
  {
    id: 1,
    title: 'Very tasty',
    text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis fugiat totam nobis quas unde excepturi inventore possimus laudantium provident, rem eligendi velit. Aut molestias, ipsa itaque laborum, natus tempora, ut soluta animi ducimus dignissimos deserunt doloribus in reprehenderit rem accusamus! Quibusdam labore, aliquam dolor harum!',
    img: '/assets/images/testimonials1.jpg',
    name: 'Emma Newman',
  },
  {
    id: 2,
    title: 'I have lunch here every day',
    text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis fugiat totam nobis quas unde excepturi inventore possimus laudantium provident, rem eligendi velit. Aut molestias, ipsa itaque laborum, natus tempora, ut soluta animi ducimus dignissimos deserunt doloribus in reprehenderit rem accusamus! Quibusdam labore, aliquam dolor harum!',
    img: '/assets/images/testimonials2.jpg',
    name: 'Paul Trueman',
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <h2 className="section-title">What our customers say?</h2>
      <p className="section-text">
        Consectetur numquam poro nemo veniam eligendi rem adipisci quo modi.
      </p>

      <div className="testimonials-grid">
        {testimonials.map(({ id, title, text, img, name }) => (
          <div className="testimonials-card" key={id}>
            <h4 className="card-title">{title}</h4>

            <div className="testimonials-rating">
              {[...Array(5)].map((_, i) => (
                <ion-icon key={i} name="star"></ion-icon>
              ))}
            </div>

            <p className="testimonials-text">{text}</p>

            <div className="customer-info">
              <div className="customer-img-box">
                <img src={img} alt="customer image" className="customer-img" width="100" loading="lazy" />
              </div>
              <h5 className="customer-name">{name}</h5>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
