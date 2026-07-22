import React from "react";
import "./FeedCard.css";

const FeedCard = ({ activity }) => {
  return (
    <div className="feed-card">
      <div className="feed-card-type">
        {activity.activityType === "POLL" ? "📊 Poll" : "💬 Confession"}
      </div>

      <h3 className="feed-card-title">{activity.name || "Untitled"}</h3>

      {activity.options && (
        <ul className="feed-card-options">
          {activity.options.slice(0, 3).map((opt, i) => (
            <li key={i}>{opt.text}</li>
          ))}
        </ul>
      )}

      <a href={`/activity/${activity.id}`} className="feed-card-action">
        View & Vote →
      </a>
    </div>
  );
};

export default FeedCard;
