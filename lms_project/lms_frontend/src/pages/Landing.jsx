import { useState } from "react";
import { Link } from "react-router-dom";
import DemoModal from "./DemoModal";
import "./landing.css";

export default function Landing() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const openDemoModal = () => setIsDemoModalOpen(true);
  const closeDemoModal = () => setIsDemoModalOpen(false);

  return (
    <div className="landing-page">
      <header className="landing-header">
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
        <nav className="nav-links">
          <a href="#">Who we serve</a>
          <a href="#">Features</a>
          <a href="#">Resources</a>
          <a href="#">Pricing</a>
        </nav>
        <div className="auth-buttons">
          <Link to="/login" className="login-nav-btn">
            Login
          </Link>
          <button className="demo-btn" onClick={openDemoModal}>Get a demo</button>
        </div>
      </header>

      <main className="hero-section">
        <div className="hero-content">
          <p className="hero-badge">#1 childcare management software</p>
          <h1>
            More time with children. <br />
            <span className="underline-text">Less time on admin.</span>
          </h1>
          <p className="hero-subheading">First, tell us about yourself.</p>

          <div className="role-cards">
            <div className="role-card" onClick={openDemoModal}>
              <span className="role-icon">🏢</span>
              <p>
                I'm an <strong>admin</strong> or <strong>director</strong>
              </p>
              <span className="arrow">→</span>
            </div>
            <div className="role-card" onClick={openDemoModal}>
              <span className="role-icon">👥</span>
              <p>
                I'm a <strong>staff member</strong>
              </p>
              <span className="arrow">→</span>
            </div>
            <div className="role-card" onClick={openDemoModal}>
              <span className="role-icon">👨‍👩‍👧‍👦</span>
              <p>
                I'm a <strong>parent</strong> or <strong>guardian</strong>
              </p>
              <span className="arrow">→</span>
            </div>
          </div>

          <p className="already-use">
            Already use brightwheel? <a href="#">Join your school</a>
          </p>
        </div>
      </main>

      <section className="trust-bar">
        <div className="trust-left">
          <p>brightwheel is the #1 childcare software for ECE programs</p>
        </div>
        <div className="trust-right">
          <div className="rating">
            <span className="stars">★★★★★</span>
            <p>4.9 | 100,000+ reviews</p>
          </div>
          <div className="app-badges">
             {/* Placeholder icons for app stores */}
             <span className="app-icon">🍎</span>
             <span className="app-icon">🤖</span>
          </div>
        </div>
      </section>

      <DemoModal isOpen={isDemoModalOpen} onClose={closeDemoModal} />
    </div>
  );
}
