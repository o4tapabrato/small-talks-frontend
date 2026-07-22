import React from "react";
import "./PollCard.css";

export default function PollCard({ activity }) {
  const { name, createdAt, tags = [], interactionCount } = activity;

  return (
    <div className="poll-card">
      <div className="poll-header">
        🗳️ <strong>{name}</strong>
      </div>

      <div className="poll-meta">
        <span>Votes: {interactionCount}</span>
        <span>{new Date(createdAt).toLocaleString()}</span>
      </div>

      <div className="poll-tags">
        {tags.map((tag, i) => (
          <span key={i}>#{tag}</span>
        ))}
      </div>
    </div>
  );
}
