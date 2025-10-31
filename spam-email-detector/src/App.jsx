import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify"; // ✅ import ToastContainer
import "react-toastify/dist/ReactToastify.css"; // ✅ import Toastify styles

import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import SignUpPage from "./pages/SignUpPage";
import InboxPage from "./pages/InboxPage";
import BlockedPage from "./pages/BlockedPage";
import DownloadPage from "./pages/DownloadPage";
import MapViewPage from "./pages/MapViewPage";
import Composepage from "./pages/Composepage";

function App() {
  return (
    <>
      <Routes>
        {/* Redirect root ("/") to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Auth routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/SignUp" element={<SignUpPage />} />
        <Route path="/Inbox" element={<InboxPage />} />
        <Route path="/Blocked" element={<BlockedPage />} />
        <Route path="/Download" element={<DownloadPage />} />
        <Route path="/Map" element={<MapViewPage />} />
        <Route path="/Compose" element={<Composepage />} />
      </Routes>

      {/* ✅ Toast container must be placed outside <Routes> */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
      />
    </>
  );
}

export default App;
