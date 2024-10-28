import React, { useState } from "react";
import axios from "axios";
import './login.css';

function Login(props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "username") setUsername(value);
    if (name === "password") setPassword(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log(username);
      console.log(password);
      const response = await axios.post("http://localhost:8000/api/token", {
        username,
        password,
      });
      localStorage.setItem("access_token", response.data.access);
      localStorage.setItem("refresh_token", response.data.refresh);
      console.log("Access Token:", localStorage.getItem("access_token")); // Log token to confirm
      console.log("Refresh Token:", localStorage.getItem("refresh_token")); // Log token to confirm
      props.history.push("/Home");
      // Redirect or update UI after successful login
    } catch (err) {
      setError(err.response ? err.response.data : "Login failed");
    }
  };

  return (
    <div class="login-container">
      <div class="login-form">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          {error && <p>{error}</p>}
          <div class="form-group">
            <label for="username">Username</label>
            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleChange}
              required
            />
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
