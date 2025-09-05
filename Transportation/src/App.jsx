import React, { useState } from 'react';
import { FaUser } from "react-icons/fa";
import { CiLock } from "react-icons/ci";
import "./App.css"; 
import Home from './Home.jsx';

const App = () => {
  const [username, setUsername] = useState("");  
  const [password, setPassword] = useState("");  
  const [click, setClick] = useState("");  
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false); // Dark mode toggle
  
React.useEffect(() => {
  document.body.className = darkMode ? 'dark-mode' : 'light-mode';
}, [darkMode]);


  const handleLogin = () => {
    const correctUsername = "admin";
    const correctPassword = "123456";

    if (username === correctUsername && password === correctPassword) {
      setClick("Login");
      setError("");
    } else {
      alert("Invalid username or password!");
    }
  };

  const toggleTheme = () => setDarkMode(!darkMode);

  if (click === "Login") {  
    return <Home />;
  }

  return (
    <div className={`wrapper ${darkMode ? 'dark' : 'light'}`}>
      <form>
        <h2>Login</h2>

        <div className="input-box">
          <input 
            type="text" 
            placeholder="Username" 
            required 
            value={username} 
            onChange={e => setUsername(e.target.value)}
          /> 
          <FaUser className="icon" />
        </div> 

        <div className="input-box">
          <input 
            type="password" 
            placeholder="Password" 
            required 
            value={password} 
            onChange={e => setPassword(e.target.value)}
          /> 
          <CiLock className="icon" />
        </div> 

        {error && <p className="error">{error}</p>}

        <div className="remember-forgot">
          <label><input type="checkbox" /> Remember me</label>
          <a href="#">Forgot password?</a>
        </div>

        <button 
          type="button" 
          className="btn" 
          onClick={handleLogin}
        >
          Login
        </button>

        <div className="register-link">
          <p>Don't have an account? <a href="#">Register</a></p>
        </div>

        <div className="theme-toggle">
          <button type="button" onClick={toggleTheme}>
            Switch to {darkMode ? 'Light' : 'Dark'} Mode
          </button>
        </div>
      </form>
    </div>
  );
};

export default App;
