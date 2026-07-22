"use client"

import React from "react";
import "./HeroSection.css";

const activities = [
  { title: "Polls", color: "#00A9FF" },
  { title: "Debates", color: "#FF6B6B" },
  { title: "Q&A", color: "#845EC2" },
  { title: "Confessions", color: "#F9D371" },
  { title: "Opinions", color: "#4ECDC4" },
];

export default function HeroSection() {
  const duplicated = [...activities, ...activities];

  return (
    <div className="hero-container">
      <div className="scrolling-wrapper">
        {duplicated.map((item, i) => (
          <div
            className="activity-card"
            key={i}
            style={{ backgroundColor: item.color }}
          >
            {item.title}
          </div>
        ))}
      </div>

      <div className="hero-overlay">
        <h1>Where Small Talks Become Big Connections</h1>
        <p>Join the conversations, share your gossips, and vote in fun polls!</p>
        <div className="hero-buttons">
          <button className="btn-primary">Start Exploring</button>
          <button className="btn-secondary">Login</button>
        </div>
      </div>
    </div>
  );
}
