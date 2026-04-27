import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleContactChange = (e) => {
    const { name, value } = e.target
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleContactSubmit = (e) => {
    e.preventDefault()
    console.log('Contact form submitted:', contactForm)
    alert('Thank you for your inquiry! We will contact you soon.')
    setContactForm({ name: '', email: '', phone: '', message: '' })
  }

  const featuredVehicles = [
    {
      id: 1,
      name: '2024 Tesla Model 3',
      price: '$45,999',
      image: '🚗',
      specs: 'Electric | 300 mi range | 0-60 in 5.8s'
    },
    {
      id: 2,
      name: '2023 Honda Accord',
      price: '$28,500',
      image: '🚙',
      specs: 'Hybrid | 48 MPG | Premium Interior'
    },
    {
      id: 3,
      name: '2024 Ford Mustang',
      price: '$42,800',
      image: '🏎️',
      specs: 'V8 Engine | 460 HP | Sports Performance'
    },
    {
      id: 4,
      name: '2023 Toyota Camry',
      price: '$32,200',
      image: '🚗',
      specs: 'Reliable | 32 MPG | Family-Friendly'
    }
  ]

  const services = [
    { icon: '🔧', title: 'Vehicle Maintenance', description: 'Professional maintenance and repairs' },
    { icon: '🔍', title: 'Pre-Purchase Inspection', description: 'Thorough vehicle inspection reports' },
    { icon: '💰', title: 'Financing Options', description: 'Flexible financing for all budgets' },
    { icon: '📋', title: 'Trade-In Program', description: 'Get the best value for your trade-in' }
  ]

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">🚗 Premier Auto Dealers</div>
          <nav className="nav">
            <a href="#home">Home</a>
            <a href="#vehicles">Vehicles</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Welcome to Premier Auto Dealers</h1>
          <p>Find Your Perfect Vehicle Today</p>
          <button className="cta-button">Browse Inventory</button>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section id="vehicles" className="vehicles">
        <div className="container">
          <h2>Featured Vehicles</h2>
          <div className="vehicles-grid">
            {featuredVehicles.map(vehicle => (
              <div key={vehicle.id} className="vehicle-card">
                <div className="vehicle-image">{vehicle.image}</div>
                <h3>{vehicle.name}</h3>
                <p className="specs">{vehicle.specs}</p>
                <p className="price">{vehicle.price}</p>
                <button className="view-details-btn">View Details</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2>About Premier Auto Dealers</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                With over 20 years of experience in the automotive industry, Premier Auto Dealers 
                has become the trusted choice for thousands of customers. We're committed to providing 
                quality vehicles and exceptional customer service.
              </p>
              <p>
                Our mission is to help you find the perfect vehicle that fits your lifestyle and budget. 
                Whether you're looking for a luxury sedan, a family SUV, or an electric vehicle, we have 
                something for everyone.
              </p>
              <ul className="about-list">
                <li>✓ Certified pre-owned vehicles</li>
                <li>✓ Wide selection of makes and models</li>
                <li>✓ Flexible financing options</li>
                <li>✓ Extended warranties available</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Get In Touch</h2>
          <div className="contact-wrapper">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p><strong>Phone:</strong> (555) 123-4567</p>
              <p><strong>Email:</strong> info@premierauto.com</p>
              <p><strong>Hours:</strong> Mon-Sat 9AM-6PM, Sun 10AM-5PM</p>
              <p><strong>Address:</strong> 123 Auto Boulevard, Car City, CC 12345</p>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={contactForm.name}
                onChange={handleContactChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={contactForm.email}
                onChange={handleContactChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                value={contactForm.phone}
                onChange={handleContactChange}
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={contactForm.message}
                onChange={handleContactChange}
                required
              ></textarea>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Premier Auto Dealers. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#sitemap">Sitemap</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App