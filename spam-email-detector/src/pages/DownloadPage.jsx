import React, { useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { EmailContext } from "../components/EmailContext";

export default function DownloadPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { inboxEmails, spamEmails, blockedIPs } = useContext(EmailContext);

  // Read type from state or default to "blocked"
  const type = location.state?.type || "blocked";

  // Choose data & filename based on type
  const { data, filename } =
    type === "inbox"
      ? { data: inboxEmails, filename: "inbox_emails.csv" }
      : type === "spam"
      ? { data: spamEmails, filename: "spam_emails.csv" }
      : { data: blockedIPs, filename: "blocked_ips.csv" };

  useEffect(() => {
    if (!data || data.length === 0) return;

    // Convert to CSV
    const csvContent = [
      Object.keys(data[0]).join(","), // headers
      ...data.map((row) => Object.values(row).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();

    // Redirect after 2 seconds
    setTimeout(() => navigate("/inbox"), 2000);
  }, [data, filename, navigate]);

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h2>
        📥 Downloading{" "}
        {type === "inbox" ? "Inbox Emails" : type === "spam" ? "Spam Emails" : "Blocked IPs"}...
      </h2>
      <p>Your CSV should start downloading automatically.</p>
      <p>Redirecting you back to Dashboard...</p>
    </div>
  );
}
