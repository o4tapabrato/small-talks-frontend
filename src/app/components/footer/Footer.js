import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left section */}
        <div className="footer-about">
          <h2 className="footer-logo">SmallTalks</h2>
          <p>
            Connect, share, and engage with people around the world.
            SmallTalks helps you build meaningful interactions through simple,
            secure, and smart communication.
          </p>
        </div>

        {/* Middle section */}
        <div className="footer-links">
          <h3>Explore</h3>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#community">Community</a></li>
            <li><a href="#privacy">Privacy</a></li>
            <li><a href="#support">Support</a></li>
          </ul>
        </div>

        {/* Right section */}
        <div className="footer-social">
          <h3>Stay Connected</h3>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaGithub /></a>
          </div>
          <form className="newsletter">
            <input type="email" placeholder="Subscribe for updates" />
            <button type="submit">Join</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} SmallTalks. All rights reserved.</p>
      </div>
    </footer>
  );
}
