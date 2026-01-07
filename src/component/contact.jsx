import React from 'react';
import { useNavigate } from 'react-router-dom';


const Contact = () => {
  return (
    <div className="contact-section" style={{ backgroundColor: '#78e816ff', padding: '20px' }}>
      <h1>Contact Us</h1>
      <p>Have questions or feedback? We'd love to hear from you!</p>
      <p>You can reach us at: <strong>info@example.com</strong></p>
      <p>Or call us at: <strong>+92 (123) 456-7890</strong></p>
      <p>Our office hours are Monday to Friday, 9 AM to 5 PM.</p>
    </div>
  );
};

export default Contact;