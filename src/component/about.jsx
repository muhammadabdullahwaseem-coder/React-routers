import React from 'react';

const About = () => {
  return (
    <div className="about-section" style={{ backgroundColor: '#2b1be1ff', padding: '20px' }}>
      <h1>About Us</h1>
      <h2>Our Mission</h2>
      <p>We are dedicated to providing excellent services.</p>
      <h3>Our Team</h3>
      <p>Meet our talented team members.</p>

      <h2>Our History</h2>
      <ul>
        <li>Founded in 2020</li>
        <li>Grew to serve thousands of customers</li>
        <li>Expanded globally in 2022</li>
      </ul>

      <h2>Our Values</h2>
      <ul>
        <li>Innovation</li>
        <li>Integrity</li>
        <li>Customer Focus</li>
        <li>Teamwork</li>
      </ul>
    </div>
  );
};

export default About;
