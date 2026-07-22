"use client"

import React, { useState } from "react";
import "./Navbar.css";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleSignUp = (e) => (router.push("/auth"))

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">SmallTalks</div>

        <ul className="nav-links desktop-only">
          <li><a href="/">Home</a></li>
          <li><a href="/feed">Feed</a></li>
          <li><a href="/about">About</a></li>
        </ul>

        <div className="nav-auth desktop-only">
          <button className="login-btn">Login</button>
          <button className="signup-btn" onClick={handleSignUp}>Sign Up</button>
        </div>

        <div className="hamburger" onClick={() => setOpen(true)}>
          <div></div><div></div><div></div>
        </div>
      </nav>

      {/* Mobile side overlay */}
      <div className={`side-overlay ${open ? "open" : ""}`} onClick={() => setOpen(false)}></div>

      {/* Slide-in Menu */}
      <div className={`side-menu ${open ? "open" : ""}`}>
        <span className="close-btn" onClick={() => setOpen(false)}>×</span>
        <ul>
          <li><a href="/" onClick={() => setOpen(false)}>Home</a></li>
          <li><a href="/feed" onClick={() => setOpen(false)}>Feed</a></li>
          <li><a href="/about" onClick={() => setOpen(false)}>About</a></li>
        </ul>
        <div className="side-auth">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div>
      </div>
    </>
  );
}
