import React from 'react'
import { useNavigate } from 'react-router-dom';

function services() {
  return (
    <div className="services-section" style={{ backgroundColor: '#15d367ff', padding: '20px' }}>
        <h1>Our Services</h1>
        <p>We offer a wide range of services to meet your needs, including:</p>
        <ul>
          <li>Web Development</li>
          <li>Mobile App Development</li>
          <li>UI/UX Design</li>
          <li>Digital Marketing</li>
        </ul>
    </div>
  )
}

export default services
