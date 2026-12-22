
import { useState } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";
import CustomerAuth from "./components/CustomerAuth";
import CustomerDashboard from "./components/CustomerDashboard";

function App() {
  const [loginType, setLoginType] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");
  const [loggedInCustomer, setLoggedInCustomer] = useState(null);

  function handleLogin(e) {
    e.preventDefault();

    if (username === "admin" && password === "admin123") {
      setIsLoggedIn(true);
      setMessage("");
    } else {
      setMessage("Invalid username or password.");
    }
  }

  function handleCustomerLogin(customer) {
    setLoggedInCustomer(customer);
  }

  if (isLoggedIn) {
    return (
        <Dashboard
            onLogout={() => {
              setIsLoggedIn(false);
              setLoginType("");
              setUsername("");
              setPassword("");
            }}
        />
    );
  }

  if (loggedInCustomer) {
    return (
        <CustomerDashboard
            customer={loggedInCustomer}
            onLogout={() => setLoggedInCustomer(null)}
        />
    );
  }


  return (
      <div className="login-page">
        <div className="login-card">

          <div className="brand-icon">₹</div>

          <h1>FinSarthi</h1>
          <p className="tagline">
            Smart Microfinance Management System
          </p>

          {loginType === "customer" ? (
              <CustomerAuth
                  onCustomerLogin={handleCustomerLogin}
                  onBack={() => {
                    setLoginType("");
                    setMessage("");
                  }}
              />
          ) : !loginType ? (
              <>
                <div className="welcome-text">
                  <h2>Welcome to FinSarthi!</h2>
                  <p>Select your login type to continue</p>
                </div>

                <div className="login-options">
                  <button
                      type="button"
                      onClick={() => {
                        setLoginType("admin");
                        setMessage("");
                      }}
                  >
                    Admin Login
                  </button>

                  <button
                      type="button"
                      onClick={() => {
                        setLoginType("customer");
                        setMessage("");
                      }}
                  >
                    Customer Login
                  </button>
                </div>
              </>
          ) : (
              <>
                <div className="welcome-text">
                  <h2>Admin Login</h2>
                  <p>Enter your login details to continue</p>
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

                  <button type="submit">
                    Login to FinSarthi
                  </button>
                </form>

                {message && (
                    <p className="login-message">{message}</p>
                )}

                <p className="demo-text">
                  Demo Login: admin / admin123
                </p>

                <button
                    type="button"
                    className="back-button"
                    onClick={() => {
                      setLoginType("");
                      setUsername("");
                      setPassword("");
                      setMessage("");
                    }}
                >
                  ← Back to Login Options
                </button>
              </>
          )}

        </div>

        <footer>
          © 2026 FinSarthi | Smart Financial Solutions
        </footer>
      </div>
  );
}

export default App;
