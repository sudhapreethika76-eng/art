import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/c3.avif';

import image2 from '../assets/images/g1.jpg';

import image3 from '../assets/images/g2.jpg';

import image4 from '../assets/images/g3.jpg';

import image5 from '../assets/images/g4.jpg';




function About() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'green'}}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
        ARTROOTS
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Collections</Link>
              </li>


              <li className="nav-item mx-1">
                              <Link to="/gallery" className="nav-link text-white">Artist</Link>
                            </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">Info</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Get in touch</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      

      
      
    <div className="about-page">
      <section className="about-hero">
  {/* Image */}
  <img
    src={image1}
    alt="Indigenous Art"
    className="hero-img"
  />

  {/* Text Content */}
  <div className="hero-text">
    <h1>Crafted by Tradition</h1>
    <p>
      Every artwork carries the soul of culture, handcrafted by artisans
      preserving generations of indigenous heritage.
    </p>
  </div>
</section>

      {/* Story Section */}
      <section className="about-story">
        <div className="story-card">
          <h3>Our Mission</h3>
          <p>
            To empower local artisans by bringing their exquisite work to a global audience,
            while preserving traditional craftsmanship.
          </p>
        </div>
        <div className="story-card">
          <h3>Our Vision</h3>
          <p>
            To be the leading platform for authentic indigenous art, connecting culture,
            creativity, and conscious consumers.
          </p>
        </div>
        <div className="story-card">
          <h3>Our Journey</h3>
          <p>
            Started in 2023, our store has partnered with over 50 artisans across India,
            showcasing their work and supporting sustainable livelihoods.
          </p>
        </div>
      </section>




      {/* Philosophy Section */}
      <section className="about-philosophy">
        <div className="philosophy-card">
          <h3>Our Philosophy</h3>
          <p>Preserve culture. Empower artisans. Inspire appreciation for handmade artistry.</p>
        </div>
        <div className="philosophy-card">
          <h3>Sustainability</h3>
          <p>We use eco-friendly materials and fair practices for a sustainable creative ecosystem.</p>
        </div>
        <div className="philosophy-card">
          <h3>Authenticity</h3>
          <p>Every artwork is handcrafted, ensuring a unique piece with genuine cultural roots.</p>
        </div>
      </section>

      

      {/* How We Create Section */}
      <section className="about-process">
        <h2>How We Create</h2>
        <div className="process-grid">
          <div className="process-card">
            <h4>Inspiration</h4>
            <p>We gather ideas from nature, culture, and heritage patterns.</p>
          </div>
          <div className="process-card">
            <h4>Craftsmanship</h4>
            <p>Artisans transform raw materials into handcrafted masterpieces.</p>
          </div>
          <div className="process-card">
            <h4>Storytelling</h4>
            <p>Each piece carries a narrative, connecting art with culture.</p>
          </div>
          <div className="process-card">
            <h4>Collection</h4>
            <p>Curated works are showcased on our platform, ready for art lovers.</p>
          </div>
        </div>
      </section>



<div className="artist-reviews">
  <h4>What Customers Say</h4>
  <div className="reviews-grid">
    <div className="review-item">
      <p>“Ravi’s paintings brought life to our home. Truly unique!”</p>
      <span>– Priya S.</span>
    </div>
    <div className="review-item">
      <p>“Beautifully handcrafted scarves, great colors!”</p>
      <span>– Anil R.</span>
    </div>
    <div className="review-item">
      <p>“Excellent craftsmanship and attention to detail. Highly recommended!”</p>
      <span>– Kavya M.</span>
    </div>
  </div>
</div>




      {/* Visual Gallery Section */}
      <section className="about-gallery">
        <h2>Gallery of Stories</h2>
        <div className="gallery-grid">
          <img src={image2} alt="Art1"/>
          <img src={image3} alt="Art2"/>
          <img src={image4} alt="Art3"/>
          <img src={image5} alt="Art4"/>
        </div>
      </section>

      
    
  


      

      {/* Call to Action Section */}
      <section className="about-cta">
        <h2>Support Indigenous Art</h2>
        <p>
          Explore our collection and support traditional craftsmanship while owning
          timeless pieces.
        </p>
        <button>Shop Now</button>
      </section>
    </div>
  
    

      <br></br>
    

    
  
 

    <footer className="footer">
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-section">
          <h2 className="footer-logo">ARTROOTS</h2>
          <p className="footer-text">
            Preserving heritage through handmade traditions,
            storytelling, and timeless craftsmanship.
          </p>
        </div>

        {/* Navigation */}
        <div className="footer-section">
          <h3 className="footer-title">Explore</h3>
          <ul className="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/">Collections</a></li>
            <li><a href="/">Artists</a></li>
            <li><a href="/">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3 className="footer-title">Connect</h3>
          <p>Email:  artroots@.com</p>
          <p>Phone: +91 9445772088</p>
          <p>Crafted with respect for culture & community.</p>
        </div>

      </div>

      {/* Bottom Strip */}
      <div className="footer-bottom">
        © 2026 Artroots • All Rights Reserved
      </div>
    </footer>
  
      










</>

  );
}

export default About;
