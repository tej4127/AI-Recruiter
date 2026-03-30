import React, { useState } from "react";
import { login } from "../services/auth";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Mono:wght@300;400;500&display=swap');

  .login-root {
    min-height: 100vh;
    background-color: #0a0a0a;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Mono', monospace;
    position: relative;
    overflow: hidden;
  }

  .login-root::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 50% at 20% 80%, rgba(255, 200, 100, 0.07) 0%, transparent 70%),
      radial-gradient(ellipse 50% 40% at 80% 20%, rgba(200, 160, 80, 0.05) 0%, transparent 70%);
    pointer-events: none;
  }

  .login-grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }

  .login-card {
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

  .login-eyebrow {
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c8a84b;
    margin-bottom: 12px;
    animation: fadeUp 0.5s 0.1s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .login-title {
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

  .login-field {
    margin-bottom: 20px;
    animation: fadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .login-field:nth-child(1) { animation-delay: 0.2s; }
  .login-field:nth-child(2) { animation-delay: 0.25s; }

  .login-label {
    display: block;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgba(240, 236, 228, 0.4);
    margin-bottom: 8px;
  }

  .login-input {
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
  }

  .login-input::placeholder {
    color: rgba(240, 236, 228, 0.2);
  }

  .login-input:focus {
    border-color: rgba(200, 168, 75, 0.5);
    background: rgba(200, 168, 75, 0.04);
    box-shadow: 0 0 0 3px rgba(200, 168, 75, 0.08);
  }

  .login-btn {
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
    position: relative;
    overflow: hidden;
    transition: background 0.2s, transform 0.15s;
    animation: fadeUp 0.5s 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .login-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0);
    transition: background 0.2s;
  }

  .login-btn:hover {
    background: #d9b85a;
    transform: translateY(-1px);
  }

  .login-btn:active {
    transform: translateY(0);
  }

  .login-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  .login-btn-inner {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .login-divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 28px 0 0;
    animation: fadeUp 0.5s 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .login-divider-line {
    flex: 1;
    height: 1px;
    background: rgba(255,255,255,0.06);
  }

  .login-divider-text {
    font-size: 10px;
    letter-spacing: 0.1em;
    color: rgba(240, 236, 228, 0.2);
  }

  .login-register {
    text-align: center;
    margin-top: 20px;
    font-size: 12px;
    color: rgba(240, 236, 228, 0.3);
    animation: fadeUp 0.5s 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .login-register-link {
    color: #c8a84b;
    cursor: pointer;
    text-decoration: none;
    border-bottom: 1px solid rgba(200, 168, 75, 0.3);
    padding-bottom: 1px;
    transition: color 0.2s, border-color 0.2s;
  }

  .login-register-link:hover {
    color: #d9b85a;
    border-color: rgba(200, 168, 75, 0.7);
  }

  .login-corner {
    position: absolute;
    width: 12px;
    height: 12px;
    border-color: #c8a84b;
    border-style: solid;
    opacity: 0.5;
  }
  .login-corner.tl { top: -1px; left: -1px; border-width: 1px 0 0 1px; }
  .login-corner.tr { top: -1px; right: -1px; border-width: 1px 1px 0 0; }
  .login-corner.bl { bottom: -1px; left: -1px; border-width: 0 0 1px 1px; }
  .login-corner.br { bottom: -1px; right: -1px; border-width: 0 1px 1px 0; }
`;

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await login({ email, password });
      localStorage.setItem("token", res.token);
      localStorage.setItem("role", res.role);
      if (res.role === "HR") navigate("/hr");
      else navigate("/");
    } catch (err) {
      console.error(err);
      if (err.response?.data?.message) {
        alert(err.response.data.message);
      } else {
        alert("Login failed ❌");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="login-root">
        <div className="login-grid-bg" />
        <div className="login-card">
          <div className="login-corner tl" />
          <div className="login-corner tr" />
          <div className="login-corner bl" />
          <div className="login-corner br" />

          <p className="login-eyebrow">Welcome back</p>
          <h2 className="login-title">Sign in</h2>

          <div className="login-field">
            <label className="login-label">Email</label>
            <input
              className="login-input"
              placeholder="you@example.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="login-field">
            <label className="login-label">Password</label>
            <input
              className="login-input"
              placeholder="••••••••"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            className="login-btn"
            onClick={handleLogin}
            disabled={loading}
          >
            <span className="login-btn-inner">
              {loading ? "Signing in..." : "Sign in →"}
            </span>
          </button>

          <div className="login-divider">
            <div className="login-divider-line" />
            <span className="login-divider-text">or</span>
            <div className="login-divider-line" />
          </div>

          <p className="login-register">
            No account?{" "}
            <span className="login-register-link" onClick={() => navigate("/register")}>
              Register
            </span>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;