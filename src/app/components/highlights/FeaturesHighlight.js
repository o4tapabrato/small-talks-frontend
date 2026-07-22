"use client";

import { Rocket, ShieldCheck, Users, Zap } from "lucide-react";
import "./FeaturesHighlight.css";

export default function FeaturesHighlight() {
  const features = [
    {
      icon: <Rocket className="feature-icon" />,
      title: "Fast & Responsive",
      description:
        "Enjoy lightning-fast performance with optimized loading and smooth navigation across all devices.",
    },
    {
      icon: <ShieldCheck className="feature-icon" />,
      title: "Secure & Reliable",
      description:
        "Built with best security practices to ensure your data and activity remain private and safe.",
    },
    {
      icon: <Users className="feature-icon" />,
      title: "Community Driven",
      description:
        "Engage, share, and connect with a vibrant community that grows stronger with every interaction.",
    },
    {
      icon: <Zap className="feature-icon" />,
      title: "Smart Automation",
      description:
        "Leverage intelligent automation to make every process seamless, efficient, and effortless.",
    },
  ];

  return (
    <section className="features-section">
      <h2 className="features-heading">⚡ Powerful Features, Simplified</h2>
      <p className="features-subheading">
        Explore what makes our platform fast, secure, and easy to use.
      </p>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <div className="feature-icon-wrapper">{feature.icon}</div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
