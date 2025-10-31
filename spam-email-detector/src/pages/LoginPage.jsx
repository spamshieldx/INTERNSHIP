import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username && password) {
      // ✅ Save user data before navigating
      const user = {
        name: username,
        email: `${username}@example.com`,
        avatar: `https://ui-avatars.com/api/?name=${username}`,
      };

      localStorage.setItem("user", JSON.stringify(user)); // store user
      navigate("/dashboard");
    } else {
      alert("Please enter username and password");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="welcome-text">
        <h2>Welcome</h2>
        <h3>Spam Email Detection</h3>
      </div>

      <div className="login-box">
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="extra-options">
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="google-btn">
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              // ✅ Store Google credential locally
              const user = {
                name: "Google User",
                email: "example@gmail.com",
                avatar:
                  "https://upload.wikimedia.org/wikipedia/commons/9/99/Google_Contacts_icon.svg",
                token: credentialResponse.credential,
              };
              localStorage.setItem("user", JSON.stringify(user));
              navigate("/dashboard");
            }}
            onError={() => console.log("Google login failed")}
          />
        </div>

        <p>
          Don’t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
