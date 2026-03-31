import React from 'react'
import '../styles/navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <div className="logo">
          <a href="/">PRAVAAS</a>
        </div>
        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#lonavala">Lonavala</a></li>
          <li><a href="#mahabaleshwar">Mahabaleshwar</a></li>
          <li><a href="#ajanta">Ajanta</a></li>
          <li><a href="#mumbai">Mumbai</a></li>
        </ul>
        <button className="btn-primary desktop-only">Plan Your Trip</button>
      </div>
    </nav>
  )
}

export default Navbar
