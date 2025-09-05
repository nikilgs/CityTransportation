import React, { useState } from "react";

function Feedback() {
  const [feedback, setFeedback] = useState([]);
  const [feedbackType, setFeedbackType] = useState("Traffic Condition");
  const [feedbackText, setFeedbackText] = useState("");

  const handleFeedbackSubmit = () => {
    if (!feedbackText) return;
    setFeedback([{ type: feedbackType, text: feedbackText }, ...feedback]);
    setFeedbackText("");
  };

  return (
    <div className="feedback">
      <h2>Submit Feedback</h2>
      <div className="feedback-form">
        <select value={feedbackType} onChange={e => setFeedbackType(e.target.value)}>
          <option>Traffic Condition</option>
          <option>Unusual Jam</option>
          <option>Road Safety</option>
          <option>Suggestion</option>
        </select>
        <textarea
          placeholder="Describe the issue or suggestion..."
          value={feedbackText}
          onChange={e => setFeedbackText(e.target.value)}
        />
        <button onClick={handleFeedbackSubmit}>Submit</button>
      </div>

      {feedback.length > 0 && (
        <div className="feedback-list">
          <h3>Recent Feedback</h3>
          <ul>
            {feedback.map((f, i) => (
              <li key={i}>
                <strong>{f.type}:</strong> {f.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Feedback;
