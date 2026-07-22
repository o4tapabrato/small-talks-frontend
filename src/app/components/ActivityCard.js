import "./ActivityCard.css";

export default function ActivityCard({ text, color }) {
  return (
    <div className="activity-card" style={{ background: color }}>
      {text}
    </div>
  );
}
