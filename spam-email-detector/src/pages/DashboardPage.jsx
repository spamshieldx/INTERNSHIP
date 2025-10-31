// Full updated DashboardPage.jsx (with improvements)
import React, { useState, useEffect } from "react";
import {
  FaSearch, FaCog, FaBell, FaUserCircle, FaInbox, FaStar, FaClock, FaPaperPlane,
  FaFileAlt, FaChevronDown, FaChevronUp, FaTrash, FaExclamationCircle, FaTag,
  FaPlus, FaCalendarAlt, FaStickyNote, FaTasks, FaAddressBook, FaPaperclip,
  FaSmile, FaImage, FaLink, FaDownload, FaMapMarkedAlt, FaBan, FaBars, FaChartPie
} from "react-icons/fa";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, CartesianGrid, XAxis, YAxis, Bar
} from "recharts";
import L from "leaflet";
import "./Dashboard.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Fix Leaflet icon bug
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function DashboardPage() {
  const [selectedTab, setSelectedTab] = useState("Primary");
  const [selectedFolder, setSelectedFolder] = useState("Inbox");
  const [showCompose, setShowCompose] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMailLocation, setSelectedMailLocation] = useState(null);
  const [to, setTo] = useState("");
  const [cc, setCc] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isAnalyzed, setIsAnalyzed] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const emails = [
    { id: 1, from: "Angel One", subject: "Your Equity Portfolio Performance", snippet: "Equity Portfolio Summary Unrealised Gain/Loss", label: "📎 xlsx", date: "12:34 PM", folder: "Inbox", category: "Primary", location: [19.076, 72.8777], ip: "192.168.1.22", city: "Mumbai" },
    { id: 2, from: "Google Cloud", subject: "Your free tier usage report", snippet: "Here’s your monthly summary for cloud usage", label: "📊 Report", date: "Oct 15", folder: "Inbox", category: "Primary", location: [37.4221, -122.0841], ip: "142.250.183.78", city: "California" },
    { id: 3, from: "GitHub", subject: "New login from Chrome on Windows", snippet: "Was this you? Please verify for account security", label: "🔒 Security", date: "Oct 14", folder: "Inbox", category: "Primary", location: [40.7128, -74.0060], ip: "185.199.108.153", city: "New York" },
    { id: 4, from: "Stack Overflow", subject: "Weekly Developer Digest", snippet: "Top questions this week from the developer community", label: "📰 Update", date: "Oct 12", folder: "Inbox", category: "Primary", location: [51.5074, -0.1278], ip: "104.18.30.39", city: "London" },
    { id: 5, from: "Coursera", subject: "Top courses for developers", snippet: "Advance your career with these trending courses", label: "🎓 Courses", date: "Oct 10", folder: "Inbox", category: "Primary", location: [37.7749, -122.4194], ip: "172.16.44.9", city: "San Francisco" },
    { id: 6, from: "Canara Bank", subject: "Unlock Your Free Coursera Certificate Course", snippet: "A Special Offer from Canara Bank", label: "", date: "7:12 AM", folder: "Inbox", category: "Primary", location: [12.9716, 77.5946], ip: "103.24.56.12", city: "Bangalore" },
    { id: 7, from: "Netflix Subscription", subject: "Your account will be suspended soon!", snippet: "Update your payment information to continue watching.", label: "⚠️ Fraud Alert", date: "Oct 3", folder: "Spam", category: "Updates", location: [40.7128, -74.006], ip: "68.124.91.10", city: "New York" },
    { id: 8, from: "PrizeWinner Lottery", subject: "You won $1,000,000!", snippet: "Click here to claim your prize immediately!", label: "⚠️ Scam", date: "Oct 4", folder: "Spam", category: "Promotions", location: [25.276987, 55.296249], ip: "185.42.78.11", city: "Dubai" },
  ];

  const folderCounts = {
    Inbox: emails.filter(m => m.folder === "Inbox").length,
    Spam: emails.filter(m => m.folder === "Spam").length,
    Blocked: emails.filter(m => m.folder === "Blocked Mails").length,
  };

  const filteredEmails = emails.filter(
    mail =>
      (selectedFolder === "All Mail" || mail.folder === selectedFolder) &&
      (["Spam", "Blocked Mails"].includes(selectedFolder) ? true : mail.category === selectedTab) &&
      (mail.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mail.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mail.snippet.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const emailsPerPage = 4;
  const indexOfLastEmail = currentPage * emailsPerPage;
  const indexOfFirstEmail = indexOfLastEmail - emailsPerPage;
  const currentEmails = filteredEmails.slice(indexOfFirstEmail, indexOfLastEmail);
  const totalPages = Math.ceil(filteredEmails.length / emailsPerPage);

  useEffect(() => setCurrentPage(1), [selectedFolder, searchQuery, selectedTab]);

  const handleDownloadCSV = (mail) => {
    const csvData = [
      ["From", "Subject", "Snippet", "Date", "Folder", "Category", "IP", "City"],
      [mail.from, mail.subject, mail.snippet, mail.date, mail.folder, mail.category, mail.ip, mail.city],
    ].map(row => row.map(cell => `"${cell}"`).join(",")).join("\n");
    const blob = new Blob([csvData], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${mail.from.replace(/\s+/g, "_")}_email.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSend = () => {
    if (!to || !subject || !message) return toast.error("Please fill To, Subject, and Message!");
    toast.success("Email sent successfully!");
    setTo(""); setCc(""); setSubject(""); setMessage(""); setShowCompose(false);
  };

  const handleFolderClick = (folder) => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedFolder(folder);
      setIsLoading(false);
      if (!emails.filter(mail => mail.folder === folder).length && folder !== "Email Summary") {
        toast.error(`No emails found in ${folder}`);
      }
    }, 600);
  };

  const handleAnalyze = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsAnalyzed(true);
      setIsLoading(false);
      toast.success("Analysis complete!");
    }, 1000);
  };

  const pieData = [
    { name: "Inbox", value: folderCounts.Inbox },
    { name: "Spam", value: folderCounts.Spam },
    { name: "Blocked", value: folderCounts.Blocked },
  ];
  const pieColors = ["#4CAF50", "#FF9800", "#F44336"];
  const barData = [
    { country: "India", spam: 5 },
    { country: "USA", spam: 3 },
    { country: "UK", spam: 2 },
    { country: "Dubai", spam: 1 },
  ];

  return (
    <div className="dashboard">
      <ToastContainer position="top-right" autoClose={3000} />
      {isLoading && <div className="loading-overlay"><div className="spinner"></div></div>}

      {/* HEADER */}
      <header className="header">
        <div className="header-left">
          <FaBars className="hamburger" onClick={() => setIsSidebarOpen(s => !s)} />
          <div className="logo">📧 Gmail Clone</div>
        </div>
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search mail" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        </div>
        <div className="header-icons"><FaCog /><FaBell /><FaUserCircle /></div>
      </header>

      {/* BODY */}
      <div className="body">
        {/* SIDEBAR */}
        <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
          <button className="compose-btn" onClick={() => setShowCompose(true)}>✏️ Compose</button>
          <ul className="sidebar-list">
            {[{ name: "Inbox", icon: <FaInbox />, count: folderCounts.Inbox },
              { name: "Starred", icon: <FaStar /> },
              { name: "Snoozed", icon: <FaClock /> },
              { name: "Sent", icon: <FaPaperPlane /> },
              { name: "Drafts", icon: <FaFileAlt /> }]
              .map(item => (
                <li key={item.name} className={`sidebar-item ${selectedFolder === item.name ? "active" : ""}`} onClick={() => handleFolderClick(item.name)}>
                  {item.icon} {item.name} {item.count !== undefined && <span className="count-badge">{item.count}</span>}
                </li>
              ))}
            <li className={`sidebar-item ${selectedFolder === "Email Summary" ? "active" : ""}`} onClick={() => handleFolderClick("Email Summary")}><FaChartPie /> Email Summary</li>
            <li className="sidebar-item" onClick={() => setShowMore(s => !s)}>{showMore ? <FaChevronUp /> : <FaChevronDown />} {showMore ? "Less" : "More"}</li>
            {showMore && [{ name: "Important", icon: <FaStar /> }, { name: "All Mail", icon: <FaInbox /> }]
              .map(item => (
                <li key={item.name} className={`sidebar-item ${selectedFolder === item.name ? "active" : ""}`} onClick={() => handleFolderClick(item.name)}>
                  {item.icon} {item.name}
                </li>
              ))}
            {[{ name: "Spam", icon: <FaExclamationCircle />, count: folderCounts.Spam },
              { name: "Blocked Mails", icon: <FaBan />, count: folderCounts.Blocked },
              { name: "Trash", icon: <FaTrash /> }]
              .map(item => (
                <li key={item.name} className={`sidebar-item ${selectedFolder === item.name ? "active" : ""}`} onClick={() => handleFolderClick(item.name)}>
                  {item.icon} {item.name} {item.count !== undefined && <span className="count-badge">{item.count}</span>}
                </li>
              ))}
          </ul>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main-content">
          {/* ANALYZE */}
          <div className="analyze-section">
            {!isAnalyzed ? <button className="analyze-btn" onClick={handleAnalyze}>🔍 Analyze</button> : <div className="analyze-status">✅ Analysis complete!</div>}
          </div>

          {/* EMAIL SUMMARY CHARTS */}
          {selectedFolder === "Email Summary" && (
            <div className="charts-grid">
              <div className="chart-card">
                <h3>Inbox / Spam / Blocked</h3>
                <PieChart width={350} height={300}>
                  <Pie data={pieData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label>
                    {pieData.map((entry, index) => (<Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />))}
                  </Pie>
                  <Tooltip /><Legend />
                </PieChart>
              </div>
              <div className="chart-card">
                <h3>Country vs Spam Count</h3>
                <BarChart width={400} height={300} data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="country" /><YAxis /><Tooltip /><Legend />
                  <Bar dataKey="spam" fill="#FF9800" />
                </BarChart>
              </div>
            </div>
          )}

          {/* EMAIL LIST */}
          {selectedFolder !== "Email Summary" && (
            <>
              {(selectedFolder === "Inbox" || selectedFolder === "All Mail") && (
                <div className="category-tabs">
                  {[{ name: "Primary", icon: <FaInbox /> },
                    { name: "Promotions", icon: <FaTag /> },
                    { name: "Social", icon: <FaUserCircle /> },
                    { name: "Updates", icon: <FaBell /> }]
                    .map(tab => (
                      <div key={tab.name} className={`category-tab ${selectedTab === tab.name ? "active" : ""}`} onClick={() => setSelectedTab(tab.name)}>
                        {tab.icon}<span>{tab.name}</span>
                      </div>
                    ))}
                </div>
              )}

              <div className="email-list">
                {!isAnalyzed ? (
                  <div className="no-mails">🧠 Click <strong>Analyze</strong> to view mails.</div>
                ) : currentEmails.length > 0 ? currentEmails.map(mail => (
                  <div key={mail.id} className="email-row">
                    <input type="checkbox" />
                    <FaStar className="star" />
                    <span className="from">{mail.from}</span>
                    <span className="subject">{mail.subject} - <span className="snippet">{mail.snippet}</span></span>
                    {mail.label && <span className="label">{mail.label}</span>}
                    <button className="csv-btn" onClick={() => handleDownloadCSV(mail)}><FaDownload /> CSV</button>
                    <FaMapMarkedAlt className="icon" title="View Location" onClick={() => setSelectedMailLocation(mail)} style={{ cursor: "pointer", marginLeft: 10 }} />
                    <span className="date">{mail.date}</span>
                  </div>
                )) : <div className="no-mails">No mails found in <strong>{selectedFolder}</strong></div>}
              </div>

              {filteredEmails.length > emailsPerPage && (
                <div className="pagination">
                  <button onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} disabled={currentPage === 1}>Previous</button>
                  <span>Page {currentPage} of {totalPages}</span>
                  <button onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}>Next</button>
                </div>
              )}
            </>
          )}
        </main>

        <aside className="right-bar">
          <FaCalendarAlt className="app-icon" /><FaStickyNote className="app-icon" /><FaTasks className="app-icon" /><FaAddressBook className="app-icon" /><FaPlus className="app-icon" />
        </aside>
      </div>

      {/* COMPOSE POPUP */}
      {showCompose && (
        <div className="compose-popup">
          <div className="compose-header"><span>New Message</span><span className="close-icon" onClick={() => setShowCompose(false)}>✖</span></div>
          <div className="compose-body">
            <input type="text" className="compose-input" placeholder="To" value={to} onChange={e => setTo(e.target.value)} />
            <input type="text" className="compose-input" placeholder="Cc / Bcc" value={cc} onChange={e => setCc(e.target.value)} />
            <input type="text" className="compose-input" placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} />
            <textarea className="compose-textarea" placeholder="Message..." value={message} onChange={e => setMessage(e.target.value)} />
          </div>
          <div className="compose-footer">
            <button className="send-btn" onClick={handleSend}>Send</button>
            <FaPaperclip className="compose-icon" /><FaSmile className="compose-icon" /><FaImage className="compose-icon" /><FaLink className="compose-icon" />
          </div>
        </div>
      )}

      {/* MAP POPUP */}
      {selectedMailLocation && (
        <div className="map-popup">
          <div className="map-header"><span>📍 Location of {selectedMailLocation.from}</span><span className="close-icon" onClick={() => setSelectedMailLocation(null)}>✖</span></div>
          <MapContainer center={selectedMailLocation.location} zoom={5} style={{ height: "60vh", width: "100%" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={selectedMailLocation.location}>
              <Popup><b>{selectedMailLocation.from}</b><br />IP: {selectedMailLocation.ip}<br />City: {selectedMailLocation.city}</Popup>
            </Marker>
          </MapContainer>
        </div>
      )}
    </div>
  );
}
