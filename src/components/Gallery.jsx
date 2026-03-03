import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/a1.avif';
import image2 from '../assets/images/a2.jpg';
import image3 from '../assets/images/a3.jpg';






function Artist() {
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
      

      
      
          

    

    
    <div className="artist-page">
      <h2 className="mt-2">Our Artists</h2>
      <p>Meet the talented artisans behind our handcrafted collections</p>

      <div className="container py-5">
            
            <div className="row">
      
              <div className="col-lg-3 col-md-4 col-sm-4 mb-4">
                <Link to="/products/1" className="text-decoration-none">
                  <div className="card h-100 shadow-sm">
                    <img src={image1} className="card-img-top" alt="Tribal Paintings" />
                    <h3>Ravi Kumar</h3>
          <p>Expert in tribal paintings and traditional motifs from Madhya Pradesh.</p>
                  </div>
                </Link>
              </div>
      
              
                
      
      
              <div className="col-lg-3 col-md-4 col-sm-4 mb-4">
                <Link to="/products/4" className="text-decoration-none">
                  <div className="card h-100 shadow-sm">
                    <img src={image2} className="card-img-top" alt="Sculptures" />
                    <h3>Meera Sharma</h3>
          <p>Specializes in handwoven textiles using natural dyes and eco-friendly fabrics.</p>
          
                  </div>
                </Link>
              </div>
      
              <div className="col-lg-3 col-md-4 col-sm-4 mb-4">
                <Link to="/products/4" className="text-decoration-none">
                  <div className="card h-100 shadow-sm">
                    <img src={image3} className="card-img-top" alt="Sculptures" />
                    <h3>Vikram Singh</h3>
          <p>Wood and pottery crafts with traditional tribal designs, handmade with care.</p>
                  </div>
                </Link>
              </div>
      
            </div>
    </div>
  </div>
  







          

         <div className="artist-awards">
  <h4 className="mt-3">Awards & Recognition</h4>
  <div className="awards-grid">
    <div className="award-item">
      <span>🏆</span>
      <p>Best Tribal Artist Award 2022</p>
    </div>
    <div className="award-item">
      <span>🎨</span>
      <p>Featured in “Artisans of India” Exhibition</p>
    </div>
    <div className="award-item">
      <span>🌟</span>
      <p>Recognized by Cultural Heritage Society</p>
    </div>
  </div>
</div>
          

          {/* Contact Form */}
          <div className="artist-contact">
            <h4>Contact Artist</h4>
            <form>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Message / Commission Details" rows="4"></textarea>
              <button type="submit">Send</button>
            </form>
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

export default Artist;
