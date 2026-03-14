import React from 'react'
import { FaHeart } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Victory Life Centre</h3>
            <p>
              A community of believers dedicated to knowing Christ and making Him known.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#ministries">Ministries</a></li>
              <li><a href="#events">Events</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Service Times</h4>
            <ul className="footer-links">
              <li>Sunday: 10:00 AM</li>
              <li>Wednesday: 6:30 PM</li>
              <li>Friday (Youth): 4:00 PM</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <ul className="footer-links">
              <li>123 Faith Street</li>
              <li>Victory City, VC 12345</li>
              <li>+1 (555) 123-4567</li>
              <li>info@victorylifecentre.org</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Victory Life Centre. All rights reserved. Made with <FaHeart className="heart-icon" /> for the Kingdom
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
