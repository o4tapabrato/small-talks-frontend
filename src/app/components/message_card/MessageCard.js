import React, { useState } from "react";
import "./MessageCard.css";
import PopupMessage from "../notification_box/PopupMessage";

export default function MessageCard({ activity, onStatus }) {
  const { id, name, createdAt, interactionCount, user } = activity;
  const [message, setMessage] = useState("");
  const [interactions, setInteractions] = useState(interactionCount);


  const handleSubmit = async (e) => {
    console.log("Inside function")
    e.preventDefault();
    if (message.trim() === "") return;
    console.log("Message sent:", message);
    setMessage("");
    const payload = {
      message : message
    }
    try{
      const res = await fetch(`http://localhost:8080/public/message-anonymous/${id}`, {
      method: 'POST',
      headers: {
        "Content-Type" : "application/json"
      },
      body: JSON.stringify(payload)
    })

    if(!res.ok) {
      onStatus("An error occured during sending the message !!!", "error");
    }

    // const data = await res.json();
    // console.log("Server response: ", data)
    setInteractions(interactions + 1);
    onStatus("Message sent successfully !!!", "success");
    }
    catch(e) {
      console.log(e);
    }
  };

  return (
    <div className="message-card">
      {/* Header with Profile */}
      <div className="message-header">
        <img
          src={user?.pfpUrl || "/default-avatar.png"}
          alt={user?.username || "Anonymous"}
          className="user-avatar"
        />
        <div className="user-info">
          <h4 className="username">{user?.username || "Anonymous"}</h4>
          <span className="time">
            {new Date(createdAt).toLocaleString([], {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </span>
        </div>
      </div>

      {/* Message Body */}
      <div className="message-body">
        <p className="message-content">{name}</p>
      </div>

      {/* Interactions */}
      <div className="message-meta">
        <span className="interaction">💬 {interactions} interactions</span>
      </div>

      {/* Reply Box */}
      <form className="message-input" onSubmit={handleSubmit}>
        <textarea
          placeholder="Write a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
