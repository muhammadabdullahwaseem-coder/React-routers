import React from 'react';
import {BrowserRouter as Router,Routes,Route,Link}from 'react-router-dom';

import Home from './component/home';
import About from './component/about';
import Contact from './component/contact';
import Services from './component/services';
import './App.css';

function App() {
  return (
    // Set up the router for the entire application
    <Router>
      <div>
        {/* Navigation bar */}
        <nav className='abc'>
          <ul>
            <li>
              <Link to="/">Home</Link>
              {/* Link to the Home page */}
            </li>
            <li>
              <Link to="/about">About</Link>
              {/* Link to the About page */}
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
               {/* Link to the Contact page */}
            <li>
              <Link to="/services">Services</Link>
            </li>
                {/* Link to the Services page */}
          </ul>
        </nav>

        {/* Horizontal line for separation */}
        <hr />

        {/* Define routes for different components */}
        <Routes>
          {/* Route for the About page */}
          <Route path="/about" element={<About />} />
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
