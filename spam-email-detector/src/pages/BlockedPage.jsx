import React, { useContext, useState } from "react";
import { EmailContext } from "../components/EmailContext";
import { useNavigate } from "react-router-dom";
import "./InboxPage.css"; // reuse styles

export default function BlockedPage() {
  const { blockedIPs } = useContext(EmailContext);
  const navigate = useNavigate();

  // 🔹 Modal states
  const [selectedItem, setSelectedItem] = useState(null);
  const [city, setCity] = useState("");
  const [loadingCity, setLoadingCity] = useState(false);

  // 🌍 Fetch location for IP and show in modal
  const showDetails = async (item) => {
    setSelectedItem(item);
    setCity("");
    setLoadingCity(true);

    // Ignore private IPs
    if (
      item.ip.startsWith("192.168.") ||
      item.ip.startsWith("10.") ||
      item.ip.startsWith("172.")
    ) {
      setCity("Private IP (no location)");
      setLoadingCity(false);
      return;
    }

    try {
      const res = await fetch(`https://ipapi.co/${item.ip}/json/`);
      const data = await res.json();
      setCity(data.city || "Unknown");
    } catch (err) {
      console.error(err);
      setCity("Unknown");
    } finally {
      setLoadingCity(false);
    }
  };

  // 🌍 Open Google Maps
  const viewOnMap = async (ip) => {
    try {
      if (ip.startsWith("192.168.") || ip.startsWith("10.") || ip.startsWith("172.")) {
        alert("⚠️ Private IP addresses cannot be located on Google Maps.");
        return;
      }

      const response = await fetch(`http://ip-api.com/json/${ip}`);
      const data = await response.json();

      if (data.status === "success") {
        const { lat, lon } = data;
        window.open(`https://www.google.com/maps?q=${lat},${lon}`, "_blank");
      } else {
        alert("❌ Location not found for this IP.");
      }
    } catch (error) {
      console.error("Error fetching IP location:", error);
      alert("⚠️ Failed to retrieve location.");
    }
  };

  // ⬇️ Download CSV from blocked IPs
  const downloadCSV = () => {
    if (!blockedIPs.length) return;

    const header = ["Subject", "IP", "From", "Reason"];
    const rows = blockedIPs.map(({ subject, ip, from, reason }) => [
      subject || "N/A",
      ip,
      from || "N/A",
      reason || "N/A",
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [header, ...rows].map((e) => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "blocked_ips.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="inbox-container">
      <h1 className="title">🔒 Blocked IPs / Suspicious Senders</h1>

      <div className="email-grid">
        {blockedIPs.length === 0 ? (
          <p>No blocked IPs available.</p>
        ) : (
          blockedIPs.map((item, idx) => (
            <div key={idx} className="email-card blocked-card">
              <h3 className="email-subject">{item.subject || "Blocked Email"}</h3>
              <p><b>IP:</b> {item.ip}</p>
              <p><b>From:</b> {item.from || "N/A"}</p>
              <p><b>Reason:</b> {item.reason || "N/A"}</p>

              <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
                <button className="nav-btn" onClick={() => viewOnMap(item.ip)}>
                  🌍 View on Map
                </button>
                <button className="nav-btn" onClick={() => showDetails(item)}>
                  📄 View Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {blockedIPs.length > 0 && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button className="nav-btn" onClick={downloadCSV}>
            ⬇️ Download CSV
          </button>
        </div>
      )}

      <div
        className="nav-buttons"
        style={{ marginTop: "20px", display: "flex", gap: "10px", justifyContent: "center" }}
      >
        <button onClick={() => navigate("/inbox")} className="nav-btn">📩 Inbox</button>
        <button onClick={() => navigate("/spam")} className="nav-btn">🚫 Spam</button>
      </div>

      {/* 🔹 Modal Popup */}
      {selectedItem && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="modal-close" onClick={() => setSelectedItem(null)}>
              ✕
            </button>
            <h2><b>Subject:</b> {selectedItem.subject || "Blocked Email"}</h2>
            <p><b>IP:</b> {selectedItem.ip}</p>
            <p><b>City:</b> {loadingCity ? "Loading..." : city}</p>
          </div>
        </div>
      )}
    </div>
  );
}
