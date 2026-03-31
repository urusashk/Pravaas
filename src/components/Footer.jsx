import React from 'react'
import '../styles/footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-logo">
          <h2>PRAVAAS</h2>
          <p>Explore the unseen beauty of Maharashtra.<br />Premium tourism experiences crafted with love.</p>
        </div>
        <div className="footer-links">
          <div className="link-group">
            <h3>Links</h3>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Destinations</a></li>
              <li><a href="#">Packages</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="link-group">
            <h3>Social</h3>
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">X (Twitter)</a></li>
              <li><a href="#">Facebook</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container bottom-content">
          <p>&copy; {new Date().getFullYear()} Pravaas Tourism. All Rights Reserved.</p>
          <div className="bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
