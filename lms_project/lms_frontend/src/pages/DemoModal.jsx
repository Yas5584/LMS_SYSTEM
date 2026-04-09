import { useState } from "react";
import api from "../services/api";
import "./demoModal.css";

const STEPS = [
  "tell-us-about-yourself",
  "what-brings-you-here",
  "maximum-enrollment",
  "whats-your-email",
  "contact-information",
  "success",
];

export default function DemoModal({ isOpen, onClose }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [formData, setFormData] = useState({
    role: "",
    interest: "",
    enrollment_capacity: "",
    email: "",
    first_name: "",
    last_name: "",
    organization_name: "",
    phone: "",
    state_region: "Other",
  });

  if (!isOpen) return null;

  const currentStep = STEPS[currentStepIndex];

  const handleNextStep = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleSelect = (field, value) => {
    setFormData({ ...formData, [field]: value });
    handleNextStep();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/common/demo-request/", formData);
      setCurrentStepIndex(STEPS.indexOf("success"));
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case "tell-us-about-yourself":
        return (
          <div className="step-content">
            <h2>First, tell us about yourself.</h2>
            <div className="progress-bar-container">
               <div className="progress-bars">
                   {[1,2,3,4,5,6].map(i => <div key={i} className={`progress-segment ${i === 1 ? 'active' : ''}`}></div>)}
               </div>
               <p className="step-counter">1 of 7</p>
            </div>
            <div className="role-options">
              <button className="role-option" onClick={() => handleSelect("role", "admin-director")}>
                <span className="role-icon">🏢</span>
                <span className="role-text">I'm an <strong>admin</strong> or <strong>director</strong></span>
                <span className="arrow">→</span>
              </button>
              <button className="role-option" onClick={() => handleSelect("role", "staff")}>
                <span className="role-icon">👥</span>
                <span className="role-text">I'm a <strong>staff member</strong></span>
                <span className="arrow">→</span>
              </button>
              <button className="role-option" onClick={() => handleSelect("role", "parent")}>
                <span className="role-icon">👨‍👩‍👧‍👦</span>
                <span className="role-text">I'm a <strong>parent</strong> or <strong>guardian</strong></span>
                <span className="arrow">→</span>
              </button>
            </div>
          </div>
        );

      case "what-brings-you-here":
        return (
          <div className="step-content">
            <h2>What brings you here today?</h2>
            <div className="progress-bar-container">
               <div className="progress-bars">
                   {[1,2,3,4,5,6].map(i => <div key={i} className={`progress-segment ${i <= 2 ? 'active' : ''}`}></div>)}
               </div>
               <p className="step-counter">2 of 7</p>
            </div>
            <div className="role-options">
              <button className="role-option" onClick={() => handleSelect("interest", "interested")}>
                <span className="role-text">I'm <strong>interested in brightwheel</strong></span>
                <span className="arrow">→</span>
              </button>
              <button className="role-option" onClick={() => handleSelect("interest", "login")}>
                <span className="role-text">I want to <strong>log in</strong> to my account</span>
                <span className="arrow">→</span>
              </button>
            </div>
            <button className="back-btn" onClick={handlePrevStep}>‹ Back</button>
          </div>
        );

      case "maximum-enrollment":
        return (
          <div className="step-content">
            <h2>What is your program's maximum enrollment capacity?</h2>
            <div className="progress-bar-container">
               <div className="progress-bars">
                   {[1,2,3,4,5,6].map(i => <div key={i} className={`progress-segment ${i <= 3 ? 'active' : ''}`}></div>)}
               </div>
               <p className="step-counter">3 of 7</p>
            </div>
            <div className="enrollment-options">
              {["1-9 students", "10-19 students", "20-59 students", "60-99 students", "100+ students", "Other"].map(opt => (
                <button key={opt} className="enrollment-option" onClick={() => handleSelect("enrollment_capacity", opt)}>
                  <span>{opt}</span>
                  <span className="arrow">→</span>
                </button>
              ))}
            </div>
            <button className="back-btn" onClick={handlePrevStep}>‹ Back</button>
          </div>
        );

      case "whats-your-email":
        return (
          <div className="step-content">
            <h2>What's your email?</h2>
            <div className="progress-bar-container">
               <div className="progress-bars">
                   {[1,2,3,4,5,6].map(i => <div key={i} className={`progress-segment ${i <= 4 ? 'active' : ''}`}></div>)}
               </div>
               <p className="step-counter">6 of 7</p>
            </div>
            <div className="input-field-container">
               <label>Email <span className="required">*</span></label>
               <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
            </div>
            <button className="continue-btn" onClick={handleNextStep}>Continue</button>
            <button className="back-btn" onClick={handlePrevStep}>‹ Back</button>
          </div>
        );

      case "contact-information":
        return (
          <form className="step-content" onSubmit={handleSubmit}>
            <h2>Lastly, what's your contact information?</h2>
            <div className="progress-bar-container">
               <div className="progress-bars">
                   {[1,2,3,4,5,6].map(i => <div key={i} className={`progress-segment ${i <= 5 ? 'active' : ''}`}></div>)}
               </div>
               <p className="step-counter">7 of 7</p>
            </div>
            <div className="contact-grid">
               <div className="input-field-container">
                  <label>First name <span className="required">*</span></label>
                  <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} required />
               </div>
               <div className="input-field-container">
                  <label>Last name <span className="required">*</span></label>
                  <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} required />
               </div>
               <div className="input-field-container full-width">
                  <label>Organization Name <span className="required">*</span></label>
                  <input type="text" name="organization_name" value={formData.organization_name} onChange={handleChange} required />
               </div>
               <div className="input-field-container full-width">
                  <label>Phone <span className="required">*</span></label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
               </div>
               <div className="input-field-container full-width">
                  <label>State / Region <span className="required">*</span></label>
                  <select name="state_region" value={formData.state_region} onChange={handleChange}>
                      <option value="Other">Other</option>
                  </select>
               </div>
            </div>
            <div className="tos-checkbox">
               <input type="checkbox" required />
               <p>By checking this box, you agree that brightwheel may contact you by phone call, SMS, or email...</p>
            </div>
            <button type="submit" className="continue-btn">Request your demo</button>
            <button type="button" className="back-btn" onClick={handlePrevStep}>‹ Back</button>
          </form>
        );

      case "success":
        return (
          <div className="step-content success-step">
            <div className="success-logo">
                 <svg width="48" height="48" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0ZM16 28C9.37258 28 4 22.6274 4 16C4 9.37258 9.37258 4 16 4C22.6274 4 28 9.37258 28 16C28 22.6274 22.6274 28 16 28Z" fill="#5f6dfb"/>
                 </svg>
                 <span className="logo-text-modal">brightwheel</span>
            </div>
            <p>Thanks for your interest in brightwheel. We'll give you a call shortly to schedule your demo!</p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <button className="close-btn" onClick={onClose}>&times;</button>
        {renderStep()}
      </div>
    </div>
  );
}
