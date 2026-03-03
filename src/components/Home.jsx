import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/i1.avif';
import image2 from '../assets/images/c1.avif';




function Home() {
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
      

      
      
          

    
<br></br>
     
<section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${image1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '90vh',
        }}
      >
        <div className="container">
          <h1 style={{ fontSize: "3rem", fontFamily: "'Palatino Linotype', serif" }}>Preserving Heritage Through Art</h1>
        <p style={{ fontSize: "1.3rem", margin: "20px 0" }}>Authentic indigenous crafts created by skilled artisans across generations.</p>
          <Link to="Products" className="btn btn-primary btn-lg mt-3">EXPLORE COLLECTIONS</Link>
        </div>
      </section>
  





  

      {/* INTRODUCTION */}
      <section className="home-intro py-5">
        <div className="container text-center">
          <h2 className="section-title">A Living Cultural Expression</h2>
          <p className="section-text">
            Indigenous art is more than decoration — it is storytelling.
            Each line, color, and symbol reflects identity, environment,
            rituals, and community wisdom passed down through centuries.
          </p>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="home-values py-5">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-4">
              <div className="value-box">
                <h4>Handcrafted</h4>
                <p>
                  Every piece is carefully made by hand using traditional
                  tools and natural materials.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="value-box">
                <h4>Sustainable</h4>
                <p>
                  Indigenous practices respect nature, using eco-friendly
                  dyes, fibers, and processes.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="value-box">
                <h4>Authentic</h4>
                <p>
                  These are not replicas — they are cultural expressions
                  created by real artisan communities.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      



      <section className="home-highlight">
  <div className="container text-center">

    {/* Decorative Icons Row */}
    <div className="highlight-icons">
      <i className="bi bi-palette"></i>
      <i className="bi bi-brush"></i>
      <i className="bi bi-flower1"></i>
    </div>

    <p className="highlight-text">
      When you support indigenous art, you help traditions breathe,
      stories survive, and cultures continue to inspire the future.
    </p>

    {/* Optional small motif image */}
    <img
      src={image2}
      alt="motif"
      className="highlight-motif"
    />

  </div>
</section>

      {/* CALL TO ACTION */}
      <section className="home-cta py-5 text-center">
        <div className="container">
          <h2 className="section-title">Preserve Culture. Support Artisans.</h2>
         <Link
            to="/login"
            
          >
            Begin Your Journey
          </Link>
        </div>
      </section>

    
  
 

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

export default Home;
