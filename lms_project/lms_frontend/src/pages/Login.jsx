import { useState } from "react";
import api from "../services/api";
import "./login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await api.post("/token/", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.access);
      window.location.href = "/dashboard";
    } catch (err) {
      alert("Login failed");
      console.error(err);
    }
  };

  return (
    <div className="login-page">
      <header className="login-header">
        <div className="logo-container">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0ZM16 28C9.37258 28 4 22.6274 4 16C4 9.37258 9.37258 4 16 4C22.6274 4 28 9.37258 28 16C28 22.6274 22.6274 28 16 28Z"
              fill="#5f6dfb"
            />
          </svg>
          <span className="logo-text">brightwheel</span>
        </div>
      </header>

      <div className="login-container">
        <div className="login-card">
          <h1>Sign in</h1>

          <div className="input-group">
            <label>
              Username (Email or Phone Number) <span className="required">*</span>
            </label>
            <input
              type="text"
              onChange={(e) => setEmail(e.target.value)}
              className="underlined-input"
            />
          </div>

          <div className="input-group">
            <label>
              Password <span className="required">*</span>
            </label>
            <input
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              className="underlined-input"
            />
          </div>

          <p className="tos-text">
            By logging in, I agree to the <a href="#">Terms of Service</a>
          </p>

          <button className="signin-button" onClick={handleLogin}>
            Sign in
          </button>

          <div className="footer-links">
            <a href="#" className="footer-link">Don't have an account?</a>
            <a href="#" className="footer-link">Forgot password</a>
            <span className="phone-only">US/Canadian phone # only</span>
          </div>
        </div>
      </div>
    </div>
  );
}