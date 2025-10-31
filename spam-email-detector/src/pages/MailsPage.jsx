import React from "react";
import "./Dashboard.css"; // reuse your existing dashboard styles if needed
import MailCard from "../components/MailCard";

export default function MailsPage({ emails = [] }) {
  // Example Gmail-like tabs
  const categories = ["Primary", "Promotions", "Social", "Updates"];

  return (
    <div className="mails-container">
      {/* ---- Top Gmail-style Tabs ---- */}
      <div className="tabs">
        {categories.map((tab) => (
          <button key={tab} className="tab-btn">
            {tab}
          </button>
        ))}
      </div>

      {/* ---- Mail List ---- */}
      <div className="mail-list">
        {emails.length > 0 ? (
          emails.map((email, index) => (
            <MailCard key={index} email={email} />
          ))
        ) : (
          <div className="no-mails">No mails available.</div>
        )}
      </div>
    </div>
  );
}
