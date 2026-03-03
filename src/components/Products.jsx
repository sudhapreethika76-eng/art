import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/p1.jpg';
import image2 from '../assets/images/p2.avif';
import image3 from '../assets/images/p3.avif';
import image4 from '../assets/images/p4.avif';

import image5 from '../assets/images/p5.avif';
import image6 from '../assets/images/p6.jpg';
import image7 from '../assets/images/p7.avif';
import image8 from '../assets/images/p8.jpg';


import image9 from '../assets/images/p10.jpg';
import image10 from '../assets/images/p11.avif';
import image11 from '../assets/images/p12.avif';
import image12 from '../assets/images/p13.jpg';
import image13 from '../assets/images/p14.avif';
import image14 from '../assets/images/p15.jpg';


function Products() {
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
      

      
      
          

  
    <div className="container py-5">
      <h1 className="text-center mb-4"> Our Categories</h1>
      <div className="row">

        <div className="col-lg-3 col-md-4 col-sm-4 mb-4">
          <Link to="/products/1" className="text-decoration-none">
            <div className="card h-100 shadow-sm">
              <img src={image1} className="card-img-top" alt="Tribal Paintings" />
              <div className="card-body text-center">
                <h5 className="card-title text-dark">Tribal Paintings</h5>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-lg-3 col-md-4 col-sm-4 mb-4">
          <Link to="/products/2" className="text-decoration-none">
            <div className="card h-100 shadow-sm">
              <img src={image2} className="card-img-top" alt="Handwoven Textiles" />
              <div className="card-body text-center">
                <h5 className="card-title text-dark">Handwoven Textiles</h5>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-lg-3 col-md-4 col-sm-4 mb-4">
          <Link to="/products/3" className="text-decoration-none">
            <div className="card h-100 shadow-sm">
              <img src={image3} className="card-img-top" alt="Crafted Decor" />
              <div className="card-body text-center">
                <h5 className="card-title text-dark">Crafted Decor</h5>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-lg-3 col-md-4 col-sm-4 mb-4">
          <Link to="/products/4" className="text-decoration-none">
            <div className="card h-100 shadow-sm">
              <img src={image4} className="card-img-top" alt="Sculptures" />
              <div className="card-body text-center">
                <h5 className="card-title text-dark">Sculptures</h5>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-lg-3 col-md-4 col-sm-4 mb-4">
          <Link to="/products/4" className="text-decoration-none">
            <div className="card h-100 shadow-sm">
              <img src={image5} className="card-img-top" alt="Sculptures" />
              <div className="card-body text-center">
                <h5 className="card-title text-dark">Pottery</h5>
              </div>
            </div>
          </Link>
        </div>
        <div className="col-lg-3 col-md-4 col-sm-4 mb-4">
          <Link to="/products/4" className="text-decoration-none">
            <div className="card h-100 shadow-sm">
              <img src={image6} className="card-img-top" alt="Sculptures" />
              <div className="card-body text-center">
                <h5 className="card-title text-dark">Bags</h5>
              </div>
            </div>
          </Link>
        </div>


        <div className="col-lg-3 col-md-4 col-sm-4 mb-4">
          <Link to="/products/4" className="text-decoration-none">
            <div className="card h-100 shadow-sm">
              <img src={image7} className="card-img-top" alt="Sculptures" />
              <div className="card-body text-center">
                <h5 className="card-title text-dark">Jewllery</h5>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-lg-3 col-md-4 col-sm-4 mb-4">
          <Link to="/products/4" className="text-decoration-none">
            <div className="card h-100 shadow-sm">
              <img src={image8} className="card-img-top" alt="Sculptures" />
              <div className="card-body text-center">
                <h5 className="card-title text-dark">Basket</h5>
              </div>
            </div>
          </Link>
        </div>

      </div>
    </div>
  
    





    
    
  


<div>
   <h2>Our Products</h2>
      <p>Explore handcrafted art from skilled indigenous artisans</p>

  <div class="products-container">
    
    <div class="product-card">
      <img src={image9} alt="Handwoven Bag"/>
      <div class="product-info">
        <h3>Tribal Canvas</h3>
          <p>Beautiful hand-painted tribal canvas made by skilled artisans.</p>
          <p className="price">₹2500</p>
        <button>Add to Cart</button>
      </div>
    </div>


    <div class="product-card">
      <img src={image10} alt="Clay Pot"/>
      <div class="product-info">
        <h3>Handwoven Scarf</h3>
          <p>Soft and colorful handwoven scarf using natural dyes.</p>
          <p className="price">₹1200</p>
        <button>Add to Cart</button>
      </div>
    </div>


    <div class="product-card">
      <img src={image11} alt="Beaded Necklace"/>
      <div class="product-info">
        <h3>Wood Carved Mask</h3>
          <p>Exquisite wooden mask carved with traditional tribal patterns.</p>
          <p className="price">₹3400</p>
        <button>Add to Cart</button>
      </div>
    </div>



    <div class="product-card">
      <img src={image12} alt="Clay Pot"/>
      <div class="product-info">
        <h3>Pottery Vase</h3>
          <p>Handcrafted pottery vase with natural clay and glaze finish.</p>
          <p className="price">₹900</p>
        <button>Add to Cart</button>
      </div>
    </div>


    <div class="product-card">
      <img src={image13} alt="Beaded Necklace"/>
      <div class="product-info">
        <h3>Traditional Painting</h3>
          <p>Authentic traditional painting inspired by indigenous culture.</p>
          <p className="price">₹2800</p>
        <button>Add to Cart</button>
      </div>
    </div>

    <div class="product-card">
      <img src={image14} alt="Clay Pot"/>
      <div class="product-info">
        
        <h3>Eco Bag</h3>
          <p>Authentic traditional painting inspired by indigenous culture.</p>
          <p className="price">₹2800</p>
        <button>Add to Cart</button>
      </div>
    </div>



    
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

export default Products;
