import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function SignUpPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [registered, setRegistered] = useState(false);
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Save user with verification = false
    localStorage.setItem(
      "user",
      JSON.stringify({ username, email, password, verified: false })
    );

    setRegistered(true);
  };

  const handleVerify = () => {
    let user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      user.verified = true; // mark as verified
      localStorage.setItem("user", JSON.stringify(user));
      alert("Email verified successfully! Please login.");
      navigate("/"); // back to login
    }
  };

  return (
    <div className="login-container">
      {!registered ? (
        <>
          <h2 className="login-title">Create Account</h2>
          <div className="login-box">
            <form onSubmit={handleSignup}>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <button type="submit" className="login-btn">Sign Up</button>
            </form>

            <p className="signup-text">
              Already have an account?{" "}
              <span className="signup-link" onClick={() => navigate("/")}>
                Login
              </span>
            </p>
          </div>
        </>
      ) : (
        <div className="login-box">
          <h3>Verify Your Email</h3>
          <p>We have sent a verification link to your email ({email}).</p>
          <p>Click below to simulate verifying your account 👇</p>
          <button className="login-btn" onClick={handleVerify}>
            Verify Now
          </button>
        </div>
      )}
    </div>
  );
}
