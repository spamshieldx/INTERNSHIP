import React, { useState } from "react";
import { toast } from "react-toastify";

export default function ComposePage({ onClose }) {
  const [to, setTo] = useState("");
  const [ccBcc, setCcBcc] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const handleSend = () => {
    // Validate required fields
    if (!to.trim() || !subject.trim() || !body.trim()) {
      toast.error("Please fill in all required fields: To, Subject, and Message.");
      return;
    }

    // Optional: Validate email format (basic check)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const toAddresses = to.split(",").map((addr) => addr.trim());
    const invalidEmails = toAddresses.filter((addr) => !emailRegex.test(addr));

    if (invalidEmails.length > 0) {
      toast.error(`Invalid email address: ${invalidEmails.join(", ")}`);
      return;
    }

    // Simulate sending email
    toast.success("Email sent successfully!");
    onClose(); // Close compose popup
  };

  return (
    <div className="compose-popup">
      <div className="compose-header">
        <span>New Message</span>
        <span className="close-icon" onClick={onClose}>✖️</span>
      </div>

      <div className="compose-body">
        <input
          className="compose-input"
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />
        <input
          className="compose-input"
          placeholder="Cc / Bcc (optional)"
          value={ccBcc}
          onChange={(e) => setCcBcc(e.target.value)}
        />
        <input
          className="compose-input"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <textarea
          className="compose-textarea"
          placeholder="Message"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
      </div>

      <div className="compose-footer">
        <button className="send-btn" onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
}
