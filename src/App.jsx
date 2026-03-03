import React from 'react';
import './App.css';
import Home from './components/Home';
import Products from './components/Products';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Login from './components/Login';
import Sign from './components/Sign';





import { HashRouter,Routes,Route } from 'react-router-dom';

function App() {

  return (
    <>
      
       <HashRouter> <Routes>
        <Route path="/" element={<Home/>}/>
      <Route path="/Products" element={<Products/>}/>
      <Route path="/Gallery" element={<Gallery/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/Contact" element={<Contact/>}/>
      <Route path="/Login" element={<Login/>}/>
      
      <Route path="/Sign" element={<Sign/>}/>
      
       
        
        </Routes></HashRouter>
    </>
  );
}

export default App;
