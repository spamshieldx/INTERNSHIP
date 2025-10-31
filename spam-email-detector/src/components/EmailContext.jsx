import React, { createContext, useState } from "react";

export const EmailContext = createContext();

export function EmailProvider({ children }) {
  // start empty
  const [inbox, setInbox] = useState([]);
  const [spam, setSpam] = useState([]);
  const [blocked, setBlocked] = useState([]);

  // your sample data
  const sampleInbox = [
    {
      subject: "University Exam Schedule",
      from: "admin@university.edu",
      body: "Final exams start next week",
      ip: "8.8.8.8",
      city: "Los Angeles",
    },
    {
      subject: "Meeting Reminder",
      from: "hr@company.com",
      body: "Don't forget about tomorrow's meeting at 10AM.",
      ip: "1.1.1.1",
      city: "Mountain View",
    },
    {
      subject: "Your Order Has Shipped",
      from: "store@shop.com",
      body: "Your package is on the way.",
      ip: "208.67.222.222",
      city: "Seattle",
    },
  ];

  const sampleSpam = [
    {
      subject: "Win a Free iPhone!",
      from: "spammy@scam.com",
      body: "Click here to win a free iPhone now!",
      ip: "45.33.22.11",
      city: "Las Vegas",
    },
    {
      subject: "Get Rich Quick",
      from: "spam2@scam.com",
      body: "Earn $10,000 a week working from home.",
      ip: "72.21.91.19",
      city: "Miami",
    },
    {
      subject: "Congratulations! You won",
      from: "spam3@scam.com",
      body: "Claim your prize now.",
      ip: "103.21.244.0",
      city: "Dallas",
    },
  ];

  const sampleBlocked = [
    {
      subject: "Suspicious Login Attempt",
      from: "security@bank.com",
      body: "We detected a suspicious login attempt.",
      ip: "185.60.216.35",
      city: "New York",
      reason: "Phishing attempt",
    },
    {
      subject: "Blocked Sender Notification",
      from: "blocked@badguy.com",
      body: "This email has been blocked.",
      ip: "66.249.66.1",
      city: "Chicago",
      reason: "Blocked domain",
    },
    {
      subject: "Malware Alert",
      from: "alert@virus.com",
      body: "Malware detected in this email.",
      ip: "31.13.71.36",
      city: "Boston",
      reason: "Malware",
    },
  ];

  // when user clicks analyze button
  const analyzeEmails = () => {
    console.log("Analyzing emails...");
    // load sample data now
    setInbox(sampleInbox);
    setSpam(sampleSpam);
    setBlocked(sampleBlocked);
  };

  return (
    <EmailContext.Provider
      value={{
        inbox,
        spam,
        blocked,
        analyzeEmails,
        setInbox,
        setSpam,
        setBlocked,
      }}
    >
      {children}
    </EmailContext.Provider>
  );
}
