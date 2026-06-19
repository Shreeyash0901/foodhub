const services = [
  { num: '01', heading: 'We are located in the city center', text: 'Porro nemo veniam necessitatibus praesentium eligendi rem temporibus adipisci quo modi numquam.' },
  { num: '02', heading: 'Fresh ingredients from organic farms', text: 'Porro nemo veniam necessitatibus praesentium eligendi rem temporibus adipisci quo modi numquam.' },
  { num: '03', heading: 'Own fast delivery. 30 min Maximum', text: 'Porro nemo veniam necessitatibus praesentium eligendi rem temporibus adipisci quo modi numquam.' },
  { num: '04', heading: 'Professional, experienced chefs', text: 'Porro nemo veniam necessitatibus praesentium eligendi rem temporibus adipisci quo modi numquam.' },
  { num: '05', heading: 'The highest standards of service', text: 'Porro nemo veniam necessitatibus praesentium eligendi rem temporibus adipisci quo modi numquam.' },
]

export default function Services() {
  return (
    <section className="services" id="services">
      {services.map(({ num, heading, text }) => (
        <div className="service-card" key={num}>
          <p className="card-number">{num}</p>
          <h3 className="card-heading">{heading}</h3>
          <p className="card-text">{text}</p>
        </div>
      ))}
    </section>
  )
}
