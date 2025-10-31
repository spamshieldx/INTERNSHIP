import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import App from "./App";
import { EmailProvider } from "./components/EmailContext.jsx"; // 👈 import
import 'leaflet/dist/leaflet.css';

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId="851364730809-9dept1p3q3gt0v54deetjjh2lqkcuono.apps.googleusercontent.com">
      <BrowserRouter>
        <EmailProvider>
           <App />
        </EmailProvider>
      </BrowserRouter>
    </GoogleOAuthProvider>
  </React.StrictMode>
);

