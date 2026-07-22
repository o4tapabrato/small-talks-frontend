"use client";
import React, { useState } from "react";
import "./AnonymousPollCard.css";

export default function AnonymousPollCard({ poll, onStatus }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [options, setOptions] = useState(poll.options);
  const [IsVoting, setIsVoting] = useState(false);
  // const [OptionNumber, setOptionNumber] = useState(null);

  function getOrCreateDeviceId() {
            let deviceId = localStorage.getItem("device_uuid");

            if (!deviceId) {
                deviceId = crypto.randomUUID(); // Browser-native UUID generator
                localStorage.setItem("device_uuid", deviceId);
            }
            return deviceId;
        }

  const handleVote = async (index) => {
    if(IsVoting)
      return;

    setIsVoting(true);
    // If already selected the same option, unselect it
    const newSelection = selectedOption === index ? null : index;

    setSelectedOption(newSelection);

    // Optional: simulate backend update
    setOptions((prevOptions) =>
      prevOptions.map((opt, i) => {
        if (i === selectedOption && selectedOption !== null) {
          // remove old vote
          return { ...opt, voteCount: Math.max(0, opt.voteCount - 1) };
        } else if (i === index && newSelection !== null) {
          // add new vote
          return { ...opt, voteCount: opt.voteCount + 1 };
        }
        return opt;
      })
    );

    const deviceId = getOrCreateDeviceId();

    const res = await fetch(`http://localhost:8080/public/answer-anonymous-poll/${poll.id}/${index}`, {
      method: "POST",
      headers: { "Content-Type": "application/json",
        "x-device-id": deviceId
       },
      body: JSON.stringify({ optionIndex: newSelection }),
    });

    if(!res.ok) {
      console.log(res)
      onStatus("An error occured while ansering the poll !!!", "error");
    }

    else {
      onStatus("Poll submitted successfully !!!", "success");
    }

    setIsVoting(false);

  };

  const totalVotes = options.reduce((sum, opt) => sum + opt.voteCount, 0);

  return (
    <div className="poll-card">
      <div className="poll-header">
        <img src={poll.user.pfpUrl} alt="pfp" className="poll-user-img" />
        <div className="poll-user-info">
          <span className="poll-username">{poll.user.username}</span>
          <span className="poll-date">
            {new Date(poll.createdAt).toLocaleString()}
          </span>
        </div>
      </div>

      <div className="poll-body">
        <h3 className="poll-title">{poll.name}</h3>
        <p className="poll-text">{poll.text}</p>

        <div className="poll-options">
          {options.map((opt, index) => (
            <button
              key={index}
              className={`poll-option ${
                selectedOption === index ? "selected" : ""
              }`}
              onClick={() => handleVote(index)}
            >
              <span>{opt.text}</span>
              {totalVotes > 0 && (
                <span className="poll-percentage">
                  {((opt.voteCount / totalVotes) * 100).toFixed(1)}%
                </span>
              )}
            </button>
          ))}
        </div>

        <p className="poll-total-votes">{totalVotes} votes</p>
      </div>
    </div>
  );
}
