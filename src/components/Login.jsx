import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';







function Login() {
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
      

      
      
          

    

    


    <div className="login-container">

      

      {/* Right Side Form */}
      <div className="login-right">
        <form className="login-form">
          <h2> Login ARTROOTS</h2>

          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />

          <div className="login-options">
            <label>
              <input type="checkbox" /> Remember Me
            </label>
            <span className="forgot">Forgot Password?</span>
          </div>

          <Link
            to="/Sign"
            className="btn btn-primary fw-bold "
          >
            Sign up
          </Link>

          <p className="register-link">
            Don’t have an account? <span>Register</span>
          </p>
        </form>
      </div>

    </div>
  
  

      
          

      








  
      



      
            
          
    
  
 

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

export default Login;
