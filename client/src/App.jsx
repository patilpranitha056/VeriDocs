
import { useState } from "react";
import "./App.css";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div className="app">
      <nav className="navbar">
        <h2>VeriDocs</h2>

        <div>
          <button onClick={() => {
            setShowLogin(true);
            setShowRegister(false);
          }}>Login</button>

          <button onClick={() => {
            setShowRegister(true);
            setShowLogin(false);
          }}>Register</button>
        </div>
      </nav>

      <main className="hero">
        <h1>Document Verification Management System</h1>
        <p>Securely upload, manage and verify your important documents.</p>

        <button onClick={() => {
          setShowLogin(true);
          setShowRegister(false);
        }}>Get Started</button>
      </main>

      {showLogin && (
        <div className="form-box">
          <h2>User Login</h2>
          <input type="email" placeholder="Enter Email" />
          <input type="password" placeholder="Enter Password" />
          <button onClick={() => {
  alert("Login page is ready! Backend authentication will be connected next.");
}}>
  Login
</button>
          <button onClick={() => setShowLogin(false)}>Close</button>
        </div>
      )}

      {showRegister && (
        <div className="form-box">
          <h2>Create Account</h2>
          <input type="text" placeholder="Enter Full Name" />
          <input type="email" placeholder="Enter Email" />
          <input type="password" placeholder="Create Password" />
          <button>Register</button>
          <button onClick={() => setShowRegister(false)}>Close</button>
        </div>
      )}
    </div>
  );
}

export default App;
