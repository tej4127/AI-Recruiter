import React, { useState } from "react";
import { register } from "../services/auth";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Mono:wght@300;400;500&display=swap');

  .reg-root {
    min-height: 100vh;
    background-color: #0a0a0a;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Mono', monospace;
    position: relative;
    overflow: hidden;
  }

  .reg-root::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 50% at 80% 20%, rgba(255, 200, 100, 0.07) 0%, transparent 70%),
      radial-gradient(ellipse 50% 40% at 20% 80%, rgba(200, 160, 80, 0.05) 0%, transparent 70%);
    pointer-events: none;
  }

  .reg-grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }

  .reg-card {
    position: relative;
    width: 100%;
    max-width: 420px;
    padding: 52px 48px;
    background: rgba(16, 16, 16, 0.92);
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow:
      0 0 0 1px rgba(255,200,80,0.04),
      0 32px 80px rgba(0,0,0,0.6);
    animation: cardIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes cardIn {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .reg-eyebrow {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c8a84b;
    margin-bottom: 12px;
    animation: fadeUp 0.5s 0.1s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .reg-title {
    font-family: 'DM Serif Display', serif;
    font-size: 38px;
    font-weight: 400;
    color: #f0ece4;
    line-height: 1.05;
    margin: 0 0 40px;
    letter-spacing: -0.5px;
    animation: fadeUp 0.5s 0.15s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .reg-field {
    margin-bottom: 20px;
    animation: fadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .reg-field:nth-of-type(1) { animation-delay: 0.20s; }
  .reg-field:nth-of-type(2) { animation-delay: 0.25s; }
  .reg-field:nth-of-type(3) { animation-delay: 0.30s; }
  .reg-field:nth-of-type(4) { animation-delay: 0.35s; }

  .reg-label {
    display: block;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgba(240, 236, 228, 0.4);
    margin-bottom: 8px;
  }

  .reg-input,
  .reg-select {
    width: 100%;
    box-sizing: border-box;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: #f0ece4;
    font-family: 'DM Mono', monospace;
    font-size: 14px;
    padding: 14px 16px;
    outline: none;
    transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
    -webkit-appearance: none;
    appearance: none;
  }

  .reg-input::placeholder {
    color: rgba(240, 236, 228, 0.2);
  }

  .reg-input:focus,
  .reg-select:focus {
    border-color: rgba(200, 168, 75, 0.5);
    background: rgba(200, 168, 75, 0.04);
    box-shadow: 0 0 0 3px rgba(200, 168, 75, 0.08);
  }

  .reg-select-wrap {
    position: relative;
  }

  .reg-select-wrap::after {
    content: '▾';
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(200, 168, 75, 0.6);
    font-size: 12px;
    pointer-events: none;
  }

  .reg-select option {
    background: #111;
    color: #f0ece4;
  }

  .reg-btn {
    width: 100%;
    margin-top: 32px;
    padding: 15px 24px;
    background: #c8a84b;
    color: #0a0a0a;
    border: none;
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
    animation: fadeUp 0.5s 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .reg-btn:hover {
    background: #d9b85a;
    transform: translateY(-1px);
  }

  .reg-btn:active {
    transform: translateY(0);
  }

  .reg-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  .reg-divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 28px 0 0;
    animation: fadeUp 0.5s 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .reg-divider-line {
    flex: 1;
    height: 1px;
    background: rgba(255,255,255,0.06);
  }

  .reg-divider-text {
    font-size: 10px;
    letter-spacing: 0.1em;
    color: rgba(240, 236, 228, 0.2);
  }

  .reg-login {
    text-align: center;
    margin-top: 20px;
    font-size: 12px;
    color: rgba(240, 236, 228, 0.3);
    animation: fadeUp 0.5s 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .reg-login-link {
    color: #c8a84b;
    cursor: pointer;
    border-bottom: 1px solid rgba(200, 168, 75, 0.3);
    padding-bottom: 1px;
    transition: color 0.2s, border-color 0.2s;
  }

  .reg-login-link:hover {
    color: #d9b85a;
    border-color: rgba(200, 168, 75, 0.7);
  }

  .reg-corner {
    position: absolute;
    width: 12px;
    height: 12px;
    border-color: #c8a84b;
    border-style: solid;
    opacity: 0.5;
  }
  .reg-corner.tl { top: -1px; left: -1px; border-width: 1px 0 0 1px; }
  .reg-corner.tr { top: -1px; right: -1px; border-width: 1px 1px 0 0; }
  .reg-corner.bl { bottom: -1px; left: -1px; border-width: 0 0 1px 1px; }
  .reg-corner.br { bottom: -1px; right: -1px; border-width: 0 1px 1px 0; }
`;

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Candidate",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    setLoading(true);
    try {
      await register(form);
      alert("Registered successfully ✅");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Registration failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="reg-root">
        <div className="reg-grid-bg" />
        <div className="reg-card">
          <div className="reg-corner tl" />
          <div className="reg-corner tr" />
          <div className="reg-corner bl" />
          <div className="reg-corner br" />

          <p className="reg-eyebrow">Create account</p>
          <h2 className="reg-title">Register</h2>

          <div className="reg-field">
            <label className="reg-label">Full Name</label>
            <input
              className="reg-input"
              name="name"
              placeholder="John Doe"
              onChange={handleChange}
            />
          </div>

          <div className="reg-field">
            <label className="reg-label">Email</label>
            <input
              className="reg-input"
              name="email"
              placeholder="you@example.com"
              type="email"
              onChange={handleChange}
            />
          </div>

          <div className="reg-field">
            <label className="reg-label">Password</label>
            <input
              className="reg-input"
              name="password"
              placeholder="••••••••"
              type="password"
              onChange={handleChange}
            />
          </div>

          <div className="reg-field">
            <label className="reg-label">Role</label>
            <div className="reg-select-wrap">
              <select className="reg-select" name="role" onChange={handleChange}>
                <option value="Candidate">Candidate</option>
              </select>
            </div>
          </div>

          <button className="reg-btn" onClick={handleRegister} disabled={loading}>
            {loading ? "Creating account..." : "Create account →"}
          </button>

          <div className="reg-divider">
            <div className="reg-divider-line" />
            <span className="reg-divider-text">or</span>
            <div className="reg-divider-line" />
          </div>

          <p className="reg-login">
            Already have an account?{" "}
            <span className="reg-login-link" onClick={() => navigate("/login")}>
              Sign in
            </span>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;