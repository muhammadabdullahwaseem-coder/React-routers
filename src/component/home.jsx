import React from 'react';
import { useNavigate } from 'react-router-dom';
import myImage from '../abc.jpg';

const Home = () => {
  const navigate = useNavigate();

  const handleGoToAbout = () => {
    // This function will programmatically navigate to the /about route
    navigate('/about');
  };

  return (
    <div className="home-section" style={{backgroundColor:'cyan' }}>
      <h1>Home Page</h1>
      <p>Welcome to our website!</p>
      <button onClick={handleGoToAbout} style={{ backgroundcolor: '#0f1411ff', color: '#2b1be1ff', padding: '10px 20px', border: 'none', borderRadius: '5px' }}>Go to About Page</button>
    </div>
  );
};

export default Home;