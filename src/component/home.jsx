import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleGoToAbout = () => {
    // This function will programmatically navigate to the /about route
    navigate('/about');
  };

  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to our website!</p>
      <button onClick={handleGoToAbout}>Go to About Page</button>
    </div>
  );
};

export default Home;