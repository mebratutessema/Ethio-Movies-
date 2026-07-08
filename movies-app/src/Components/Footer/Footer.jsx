import React from 'react'
import "./Footer.css"

const Footer = () => {
  return (
    <>
      <footer className="footer">
      <div className="footer-container">
        <p className="footer-title">EthioMovies</p>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/movies">Movies</a>
          <a href="/tv-shows">TV Shows</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-social">
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
          <a href="#">YouTube</a>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} Mebratu.T. All rights reserved.
        </p>
      </div>
    </footer>
    </>
  )
}

export default Footer
