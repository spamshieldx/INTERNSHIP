import React, { useState } from "react";
import {
  FaSearch,
  FaCog,
  FaBell,
  FaUserCircle,
  FaRedo,
  FaEllipsisV,
  FaInbox,
  FaStar,
  FaClock,
  FaPaperPlane,
  FaFileAlt,
  FaChevronDown,
  FaChevronUp,
  FaTrash,
  FaExclamationCircle,
  FaPlus,
  FaCalendarAlt,
  FaStickyNote,
  FaTasks,
  FaAddressBook,
  FaPaperclip,
  FaSmile,
  FaImage,
  FaLink,
  FaDownload,
  FaBan,
} from "react-icons/fa";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import "./Dashboard.css";
import MapViewPage from "./MapViewPage"; // import your separate map page

export default function DashboardPage() {
  const [selectedTab, setSelectedTab] = useState("Primary");
  const [selectedFolder, setSelectedFolder] = useState("Inbox");
  const [showCompose, setShowCompose] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [to, setTo] = useState("");
  const [cc, setCc] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isAnalyzed, setIsAnalyzed] = useState(false);
  const [viewMode, setViewMode] = useState("analytics"); // toggle between analytics/map

  // ---------- EMAIL DATA ----------
  const emails = [
    { id: 1, from: "Angel One", subject: "Your Equity Portfolio Performance", snippet: "Equity Portfolio Summary Unrealised Gain/Loss", label: "📎 xlsx", date: "12:34 PM", folder: "Inbox", category: "Primary", ip: "192.168.1.22", city: "Mumbai" },
    { id: 2, from: "Canara Bank", subject: "Unlock Your Free Coursera Certificate Course", snippet: "A Special Offer from Canara Bank", label: "", date: "7:12 AM", folder: "Inbox", category: "Promotions", ip: "103.24.56.12", city: "Bangalore" },
    { id: 3, from: "LinkedIn", subject: "You have 3 new connection requests", snippet: "See who's interested in connecting with you", label: "", date: "Yesterday", folder: "Inbox", category: "Social", ip: "172.16.44.9", city: "San Francisco" },
    { id: 4, from: "PrizeWinner Lottery", subject: "You won $1,000,000!", snippet: "Click here to claim your prize immediately!", label: "⚠️ Scam", date: "Oct 4", folder: "Spam", category: "Promotions", ip: "185.42.78.11", city: "Dubai" },
    { id: 5, from: "Netflix Subscription", subject: "Your account will be suspended soon!", snippet: "Update your payment information to continue watching.", label: "⚠️ Fraud Alert", date: "Oct 3", folder: "Spam", category: "Updates", ip: "68.124.91.10", city: "New York" },
    { id: 6, from: "Scam Giveaway", subject: "Win a brand new iPhone 16!", snippet: "Limited offer — verify your details to claim now.", label: "🚫 Blocked", date: "Oct 5", folder: "Blocked Mails", category: "Promotions", ip: "203.12.44.77", city: "Los Angeles" },
    { id: 7, from: "Unknown Sender", subject: "Urgent: Confirm your password", snippet: "Please verify your Gmail password immediately.", label: "🚫 Phishing", date: "Oct 2", folder: "Blocked Mails", category: "Updates", ip: "145.34.199.22", city: "Paris" },
  ];

  // ---------- FILTER EMAILS ----------
  const filteredEmails = emails.filter(
    (mail) =>
      (selectedFolder === "All Mail" || mail.folder === selectedFolder) &&
      (selectedFolder === "Spam" || selectedFolder === "Blocked Mails"
        ? true
        : mail.category === selectedTab) &&
      (mail.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mail.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mail.snippet.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // ---------- PIE CHART DATA ----------
  const mailStats = [
    { name: "Inbox", value: emails.filter((m) => m.folder === "Inbox").length },
    { name: "Spam", value: emails.filter((m) => m.folder === "Spam").length },
    { name: "Blocked", value: emails.filter((m) => m.folder === "Blocked Mails").length },
  ];
  const COLORS = ["#4285F4", "#FBBC05", "#EA4335"];

  // ---------- BAR CHART DATA (Spam by City) ----------
  const spamByCountry = Object.values(
    emails
      .filter((m) => m.folder === "Spam")
      .reduce((acc, mail) => {
        const country = mail.city; // using city as placeholder for country
        if (!acc[country]) acc[country] = { country, count: 0 };
        acc[country].count += 1;
        return acc;
      }, {})
  );

  // ---------- DOWNLOAD CSV ----------
  const handleDownloadCSV = (mail) => {
    const csvData = [
      ["From", "Subject", "Snippet", "Date", "Folder", "Category", "IP", "City"],
      [mail.from, mail.subject, mail.snippet, mail.date, mail.folder, mail.category, mail.ip, mail.city],
    ].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");

    const blob = new Blob([csvData], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${mail.from.replace(/\s+/g, "_")}_email.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSend = () => {
    if (!to || !subject || !message) {
      alert("Please fill To, Subject, and Message before sending!");
      return;
    }
    alert("✅ Email sent (simulated)!");
    setTo("");
    setCc("");
    setSubject("");
    setMessage("");
    setShowCompose(false);
  };

  return (
    <div className="dashboard">
      {/* HEADER */}
      <header className="header">
        <div className="logo">📧 Gmail Clone</div>
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search mail" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <div className="header-icons">
          <FaCog />
          <FaBell />
          <FaUserCircle />
        </div>
      </header>

      <div className="body">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <button className="compose-btn" onClick={() => setShowCompose(true)}>✏️ Compose</button>
          <ul className="sidebar-list">
            {[{ name: "Inbox", icon: <FaInbox /> }, { name: "Starred", icon: <FaStar /> }, { name: "Snoozed", icon: <FaClock /> }, { name: "Sent", icon: <FaPaperPlane /> }, { name: "Drafts", icon: <FaFileAlt /> }].map((item) => (
              <li key={item.name} className={`sidebar-item ${selectedFolder === item.name ? "active" : ""}`} onClick={() => setSelectedFolder(item.name)}>
                {item.icon} {item.name}
              </li>
            ))}

            {/* EMAIL SUMMARY */}
            <li className={`sidebar-item ${selectedFolder === "Email Summary" ? "active" : ""}`} onClick={() => setSelectedFolder("Email Summary")}>
              <FaTasks /> Email Summary
            </li>

            <li className="sidebar-item" onClick={() => setShowMore(!showMore)}>
              {showMore ? <FaChevronUp /> : <FaChevronDown />} {showMore ? "Less" : "More"}
            </li>
            {showMore && [{ name: "Important", icon: <FaStar /> }, { name: "All Mail", icon: <FaInbox /> }].map((item) => (
              <li key={item.name} className={`sidebar-item ${selectedFolder === item.name ? "active" : ""}`} onClick={() => setSelectedFolder(item.name)}>
                {item.icon} {item.name}
              </li>
            ))}
            {[{ name: "Spam", icon: <FaExclamationCircle /> }, { name: "Blocked Mails", icon: <FaBan /> }, { name: "Trash", icon: <FaTrash /> }].map((item) => (
              <li key={item.name} className={`sidebar-item ${selectedFolder === item.name ? "active" : ""}`} onClick={() => setSelectedFolder(item.name)}>
                {item.icon} {item.name}
              </li>
            ))}
          </ul>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main-content">
          <div className="analyze-section">
            {!isAnalyzed ? (
              <button className="analyze-btn" onClick={() => setIsAnalyzed(true)}>🔍 Analyze</button>
            ) : (
              <div className="analyze-status">✅ Analysis complete!</div>
            )}
          </div>

          {/* TOOLBAR (hide in Email Summary) */}
          {selectedFolder !== "Email Summary" && (
            <div className="toolbar">
              <input type="checkbox" />
              <FaRedo className="icon" />
              <FaEllipsisV className="icon" />
            </div>
          )}

          {/* CATEGORY TABS */}
          {selectedFolder !== "Spam" && selectedFolder !== "Blocked Mails" && selectedFolder !== "Email Summary" && (
            <div className="tabs">
              {["Primary", "Promotions", "Social", "Updates"].map((tab) => (
                <div key={tab} className={`tab ${selectedTab === tab ? "active" : ""}`} onClick={() => setSelectedTab(tab)}>{tab}</div>
              ))}
            </div>
          )}

          {/* CONDITIONAL CONTENT */}
          {selectedFolder === "Email Summary" ? (
            !isAnalyzed ? (
              <div className="no-mails">🧠 Please click <strong>Analyze</strong> to view summary.</div>
            ) : (
              <div>
                {/* VIEW MODE TOGGLE */}
                <div className="view-toggle">
                  <button className={viewMode === "analytics" ? "active" : ""} onClick={() => setViewMode("analytics")}>Analytics</button>
                  <button className={viewMode === "map" ? "active" : ""} onClick={() => setViewMode("map")}>Map</button>
                </div>

                {/* RENDER ANALYTICS OR MAP */}
                {viewMode === "analytics" ? (
                  <div className="summary-charts">
                    {/* Pie Chart */}
                    <div className="summary-chart">
                      <h2>📊 Email Summary</h2>
                      <ResponsiveContainer width="100%" height={350}>
                        <PieChart>
                          <Pie data={mailStats} dataKey="value" nameKey="name" outerRadius={120} fill="#8884d8" label>
                            {mailStats.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Bar Chart */}
                    <div className="summary-chart">
                      <h2>📊 Spam by Country</h2>
                      <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={spamByCountry}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="country" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="count" fill="#FF7300" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                ) : (
                  <MapViewPage />
                )}
              </div>
            )
          ) : (
            <div className="email-list">
              {!isAnalyzed ? (
                <div className="no-mails">🧠 Please click <strong>Analyze</strong> to view your mails.</div>
              ) : filteredEmails.length > 0 ? (
                filteredEmails.map((mail) => (
                  <div key={mail.id} className="email-row">
                    <input type="checkbox" />
                    <FaStar className="star" />
                    <span className="from">{mail.from}</span>
                    <span className="subject">{mail.subject} - <span className="snippet">{mail.snippet}</span></span>
                    {mail.label && <span className="label">{mail.label}</span>}
                    <button className="csv-btn" onClick={() => handleDownloadCSV(mail)}><FaDownload /> CSV</button>
                    <span className="date">{mail.date}</span>
                  </div>
                ))
              ) : (
                <div className="no-mails">No mails found in <strong>{selectedFolder}</strong></div>
              )}
            </div>
          )}
        </main>

        {/* RIGHT BAR */}
        <aside className="right-bar">
          <FaCalendarAlt className="app-icon" />
          <FaStickyNote className="app-icon" />
          <FaTasks className="app-icon" />
          <FaAddressBook className="app-icon" />
          <FaPlus className="app-icon" />
        </aside>
      </div>

      {/* COMPOSE POPUP */}
      {showCompose && (
        <div className="compose-popup">
          <div className="compose-header">
            <span>New Message</span>
            <span className="close-icon" onClick={() => setShowCompose(false)}>✖</span>
          </div>
          <div className="compose-body">
            <input type="text" className="compose-input" placeholder="To" value={to} onChange={(e) => setTo(e.target.value)} />
            <input type="text" className="compose-input" placeholder="Cc / Bcc" value={cc} onChange={(e) => setCc(e.target.value)} />
            <input type="text" className="compose-input" placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
            <textarea className="compose-textarea" placeholder="Message..." value={message} onChange={(e) => setMessage(e.target.value)} />
          </div>
          <div className="compose-footer">
            <button className="send-btn" onClick={handleSend}>Send</button>
            <FaPaperclip className="footer-icon" />
            <FaLink className="footer-icon" />
            <FaImage className="footer-icon" />
            <FaSmile className="footer-icon" />
          </div>
        </div>
      )}
    </div>
  );
}
