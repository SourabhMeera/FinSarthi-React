
import { useState } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (username === "admin" && password === "admin123") {
      setIsLoggedIn(true);
      setMessage("");
    } else {
      setMessage("Invalid username or password.");
    }
  }

  if (isLoggedIn) {
    return <Dashboard onLogout={() => setIsLoggedIn(false)} />;
  }

  return (
      <div className="login-page">
        <div className="login-card">
          <div className="brand-icon">₹</div>

          <h1>FinSarthi</h1>
          <p className="tagline">Smart Microfinance Management System</p>

          <div className="welcome-text">
            <h2>Welcome Back!</h2>
            <p>Login to access your dashboard</p>
          </div>

          <form onSubmit={handleLogin}>
            <label>Username</label>
            <input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
            />

            <label>Password</label>
            <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />

            <button type="submit">Login to FinSarthi</button>
          </form>

          {message && <p className="login-message">{message}</p>}

          <p className="demo-text">Demo Login: admin / admin123</p>
        </div>

        <footer>
          © 2026 FinSarthi | Smart Financial Solutions
        </footer>
      </div>
  );
}

export default App;
